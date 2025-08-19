import React, { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { orderService } from '@/app/api/order/order.service';
import { sendEmail } from '@/server/helpers/email.helper';
import { Container } from '@mui/material';
import { PaymentMethod } from '@prisma/client';

import { logger } from '@/lib/default-logger';
import { Loader } from '@/components/core/Loader';
import PaymentConfirm from '@/components/point-identity/PaymentStatus/Confirm';

async function WireTransferConfirms({ orderId }: { orderId: string }) {
  try {
    // Fetch order and payment details using the orderId
    const order = await orderService.getSingleOrder(orderId);

    if (!order) {
      return notFound();
    }

    // Send confirmation email for wire transfer
    const emailBody = `
    <div class="container">
        <div class="header">
            Order Confirmation
        </div>
        <div class="details">
            <p>Thank you for your purchase! Below are the details of your order:</p>
            <p><strong>Order ID:</strong> ${order.orderId}</p>
            <p><strong>User ID:</strong> ${order.userId}</p>
            <p><strong>Offer Name:</strong> ${order.offerName}</p>
            <p><strong>Amount Paid:</strong> ${order.totalAmount.toString()}</p>
            <p><strong>Payment Method:</strong> ${PaymentMethod.WIRE_TRANSFER}</p>
        </div>
        <div class="footer">
            If you have any questions or need further assistance, please contact our support team.
        </div>
    </div>
    `;

    if (!order.isEmailSent) {
      sendEmail(
        'amarmandal2073@gmail.com',
        // order.email, // Change this to the recipient's email
        'Payment Success - Wire Transfer', // Email subject
        emailBody
      );

      await orderService.updateOrder(order.orderId, { isEmailSent: !order.isEmailSent });
    }

    return (
      <PaymentConfirm
        amount={order.totalAmount.toString()}
        orderId={order.orderId}
        offerName={order.offerName!}
        userId={order.userId}
      />
    );
  } catch (error) {
    logger.error(error);
    return notFound();
  }
}

async function Page({ searchParams }: { searchParams: Record<string, string> }) {
  const { orderId } = searchParams;

  // Validate required parameter
  if (!orderId) {
    return notFound();
  }

  return (
    <Container maxWidth="lg" disableGutters>
      <Suspense fallback={<Loader />}>
        <WireTransferConfirms orderId={orderId} />
      </Suspense>
    </Container>
  );
}

export default Page;
