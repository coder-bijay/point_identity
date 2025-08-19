import { PaymentMethod } from '@prisma/client'; // Import the enum from Prisma client
import { z } from 'zod';

// Define the payment schema
const createPaymentZodSchema = z.object({
  body: z.object({
    amount: z.number({
      required_error: 'Amount is required', // Error message if amount is missing
    }),
    currency: z.string({
      required_error: 'Currency is required', // Error message if currency is missing
      invalid_type_error: 'Currency must be a string', // Error message if currency is not a string
    }),
    orderId: z.string({
      required_error: 'Order Id is required',
      invalid_type_error: 'Order Id must be a string',
    }),
    paymentMethod: z.nativeEnum(PaymentMethod, {
      required_error: 'Payment method is required', // Error message if payment method is missing
      invalid_type_error: 'Payment method must be a valid enum value', // Error message if payment method is not a valid enum value
    }),
    offerName: z.string({
      required_error: 'Offer Name is required',
    }),
  }),
});

export type createPaymentType = z.infer<typeof createPaymentZodSchema>;

// Export the validation schema
export const PaymentValidation = {
  createPaymentZodSchema,
};
