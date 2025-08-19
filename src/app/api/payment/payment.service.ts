import { serverConfig } from '@/server/config';
import ApiError from '@/server/errors/ApiError';
import { OrderStatus, Payment, PaymentMethod, PaymentStatus, Prisma } from '@prisma/client';
import { HttpStatusCode } from 'axios';
import Stripe from 'stripe';

import { offerService } from '../offer/offer.service';
import { orderService } from '../order/order.service';
import { paymentRepository } from './payment.repository';
import { createPaymentType } from './payment.validation';

class PaymentService {
  private stripe: Stripe;
  private readonly repository = paymentRepository;

  constructor(privateKey: string) {
    this.stripe = new Stripe(privateKey);
  }

  /**
   * Check if the order has exceeded 24 hours since creation.
   */
  private isOrderExpired(createdAt: Date): boolean {
    const now = new Date();
    const timeDifference = now.getTime() - createdAt.getTime();
    const hoursDifference = timeDifference / (1000 * 60 * 60); // Convert milliseconds to hours
    return hoursDifference > +serverConfig.order_expiry_time!;
  }

  /**
   * Create a payment with additional logic for WIRE_TRANSFER and CREDIT_CARD.
   */
  async createPayment(
    data: createPaymentType['body'],
    currentUserId: string
  ): Promise<(Payment & { clientSecret: string | null }) | null> {
    const { orderId, paymentMethod, offerName, amount, currency } = data;
    const paymentAmt = +amount;

    try {
      // Fetch the order using the order service
      const order = await orderService.getSingleOrder(orderId);

      // Check if the order exists and is within 24 hours of creation
      if (!order || this.isOrderExpired(order.created)) {
        await orderService.updateOrder(orderId, { status: OrderStatus.EXPIRED });
        throw new ApiError(HttpStatusCode.BadRequest, 'Invalid order: Order does not exist or has expired.');
      }

      if (order.status === OrderStatus.SUBMITTED || order.status === OrderStatus.COMPLETED) {
        throw new ApiError(HttpStatusCode.BadRequest, 'Invalid order: Order already submitted or completed.');
      }

      if (order.userId !== currentUserId) {
        throw new ApiError(HttpStatusCode.Forbidden, 'You are not authorized to process this order.');
      }

      const offer = await offerService.getSingleOffer(offerName);

      if (!offer) {
        throw new ApiError(HttpStatusCode.BadRequest, 'Invalid offer: offer does not exist');
      }

      if (paymentAmt < offer.minAmount) {
        throw new ApiError(HttpStatusCode.BadRequest, 'Amount cannot be lesser than offer min amount');
      }

      let paymentId: string | null = null;
      let clientSecret: string | null = null;

      if (paymentMethod === PaymentMethod.CREDIT_CARD) {
        const paymentIntent = await this.stripe.paymentIntents.create({
          amount: paymentAmt * 100,
          currency: currency.toLowerCase(),
          payment_method_types: ['card'],
          receipt_email: order.email,
        });

        paymentId = paymentIntent.id;
        clientSecret = paymentIntent.client_secret;
      }

      await orderService.updateOrder(orderId, {
        status: OrderStatus.SUBMITTED,
        offerName: offer.name,
        paymentMethod,
        totalAmount: paymentAmt,
      });

      // Create the payment
      const payment = await this.repository.createPayment({
        orderId: order.orderId,
        userId: order.userId,
        paymentId: paymentId ?? order.orderId,
        amount: paymentAmt,
        currency,
        paymentMethod,
      });

      return { ...payment, clientSecret };
    } catch (error) {
      const order = await orderService.getSingleOrder(orderId);

      if (order?.status === OrderStatus.PENDING) {
        await orderService.updateOrder(orderId, {
          status: OrderStatus.FAILED,
          offerName: data.offerName,
          paymentMethod,
          totalAmount: paymentAmt,
        });
      }

      throw error;
    }
  }

  /**
   * Update a payment by its ID.
   */
  async updatePayment(paymentId: string, data: Prisma.PaymentUpdateInput) {
    const payment = await this.repository.getSinglePayment({
      paymentId,
      status: PaymentStatus.PENDING,
    });

    if (!payment) {
      throw new Error('Payment with the given id does not exits');
    }

    return this.repository.updatePayment(payment.id, data);
  }
}

export const paymentService = new PaymentService(serverConfig.stripe.test_secret_key as string);
