import React, { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';
import { orderService } from '@/app/api/order/order.service';
import { paymentService } from '@/app/api/payment/payment.service';
import { sendEmail } from '@/server/helpers/email.helper';
import { Container } from '@mui/material';
import { OrderStatus, PaymentMethod, PaymentStatus } from '@prisma/client';

import { logger } from '@/lib/default-logger';
import { Loader } from '@/components/core/Loader';
import StripeConfirm from '@/components/point-identity/PaymentStatus/StripeConfirm';

async function StripeConfirms({ paymentIntent }: { paymentIntent: string }) {
  try {
    const response = await paymentService.updatePayment(paymentIntent, {
      status: PaymentStatus.COMPLETED,
      order: {
        update: {
          status: OrderStatus.COMPLETED,
        },
      },
    });

    if (!response) {
      return redirect('/payment-failed');
    }

    const emailBody = `
    <div class="container">
        <div class="header">
            Order Confirmation
        </div>
        <div class="details">
            <p>Thank you for your purchase! Below are the details of your order:</p>
            <p><strong>Order ID:</strong> ${response.orderId}</p>
            <p><strong>User ID:</strong> ${response.userId}</p>
            <p><strong>Offer Name:</strong> ${response.order.offerName}</p>
            <p><strong>Amount Paid:</strong> ${response.amount.toString()}</p>
            <p><strong>Payment Method:</strong> ${PaymentMethod.CREDIT_CARD}</p>
        </div>
        <div class="footer">
            If you have any questions or need further assistance, please contact our support team.
        </div>
    </div>
    `;

    if (!response.order.isEmailSent) {
      sendEmail(
        response.order.email, //change this to receipient email ()
        'Payment Success', // Email subject
        emailBody
      );

      await orderService.updateOrder(response.orderId, { isEmailSent: true });
    }

    return (
      <StripeConfirm
        paymentType={PaymentMethod.CREDIT_CARD}
        amount={response.amount.toString()}
        offerName={response.order.offerName!}
        orderId={response.orderId}
        userId={response.userId}
      />
    );
  } catch (error) {
    logger.error(error);
    return redirect('/payment-failed');
  }
}

async function Page({ searchParams }: { searchParams: Record<string, string> }) {
  const { payment_intent, payment_intent_client_secret, redirect_status } = searchParams;

  // Validate required parameters
  if (!payment_intent || !payment_intent_client_secret || !redirect_status) {
    return notFound();
  }

  return (
    <Container maxWidth="lg" disableGutters>
      <Suspense fallback={<Loader />}>
        <StripeConfirms paymentIntent={payment_intent} />
      </Suspense>
    </Container>
  );
}

export default Page;
