import { NextRequest } from 'next/server';
import { errorHandler } from '@/server/middlewares/globalErrorHandler';
import sendResponse from '@/server/shared/sendResponse';
import { Payment } from '@prisma/client';
import { HttpStatusCode } from 'axios';

import { paymentService } from './payment.service';
import { PaymentValidation } from './payment.validation';

export async function POST(request: NextRequest) {
  try {
    // Parse the request body
    const body = await request.json();
    const authorizedUserId = request.cookies.get('id')?.value;

    // Validate the request body using Zod
    const validatedData = await PaymentValidation.createPaymentZodSchema.parseAsync({
      body,
    });

    // Create the payment using the payment service
    const result = await paymentService.createPayment(validatedData.body, authorizedUserId!);

    // Return a success response
    return sendResponse<Payment>({
      statusCode: HttpStatusCode.Ok,
      success: true,
      message: 'Payment created successfully!',
      data: result,
    });
  } catch (error) {
    console.error('Something went wrong while processing the payments', error);
    return errorHandler(error); // Handle errors using the global error handler
  }
}
