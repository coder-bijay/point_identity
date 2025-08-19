import { OrderStatus, OrderType, PaymentMethod } from '@prisma/client';
import { z } from 'zod';

const createOrderZodSchema = z.object({
  body: z.object({
    offerName: z.string().optional(), // Optional because it's nullable in the schema
    orderType: z
      .nativeEnum(OrderType, {
        required_error: 'OrderType is required',
      })
      .default(OrderType.EARLY_INVESTMENT), // Default value
    paymentMethod: z
      .nativeEnum(PaymentMethod, {
        required_error: 'PaymentMethod is required',
      })
      .default(PaymentMethod.CREDIT_CARD), // Default value
    totalAmount: z.number({
      required_error: 'Total amount is required',
      invalid_type_error: 'Total amount must be a number',
    }),
    currency: z.string({
      required_error: 'Currency is required',
    }),
    email: z
      .string({
        required_error: 'Email is required',
      })
      .email('Invalid email address'),
    userId: z.string({
      required_error: 'User ID is required',
    }),
    ownerName: z.string({
      required_error: 'Owner name is required',
    }),
    status: z
      .nativeEnum(OrderStatus, {
        required_error: 'OrderStatus is required',
      })
      .default(OrderStatus.PENDING), // Default value
  }),
});

const updateOrderZodSchema = z.object({
  body: z.object({
    offerName: z.string().optional(),
    orderType: z.nativeEnum(OrderType).optional(),
    paymentMethod: z.nativeEnum(PaymentMethod).optional(),
    totalAmount: z.number().optional(),
    currency: z.string().optional(),
    email: z.string().email('Invalid email address').optional(),
    userId: z.string().optional(),
    ownerName: z.string().optional(),
    status: z.nativeEnum(OrderStatus).optional(),
  }),
});

export const OrderValidation = {
  createOrderZodSchema,
  updateOrderZodSchema,
};
