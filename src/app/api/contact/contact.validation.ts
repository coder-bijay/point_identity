import { ContactType } from '@prisma/client';
import { isCompanyEmail } from 'company-email-validator';
import { z } from 'zod';

const createContactZodSchema = z.object({
  body: z.object({
    firstName: z.string({
      required_error: 'First name is required',
    }),
    lastName: z.string({
      required_error: 'Last name is required',
    }),
    email: z
      .string({
        required_error: 'email is required',
      })
      .email('Invalid email address')
      .refine((email) => isCompanyEmail(email), {
        message: 'Email must belong to business email category',
      }),
    comment: z.string({
      required_error: 'comment is required',
    }),
    contactType: z
      .nativeEnum(ContactType, {
        required_error: 'ContactType is required',
      })
      .default(ContactType.OFFER),
    companyName: z.string({}).optional(),
    jobTitle: z.string().optional(),
    phoneNumber: z.string().optional(),
    industry: z.string().optional(),
  }),
});

const updateContactZodSchema = z.object({
  body: z.object({
    firstName: z.string({}).optional(),
    lastName: z.string({}).optional(),
    email: z.string({}).optional(),
    contactType: z.enum([...Object.values(ContactType)] as [string, ...string[]], {}).optional(),
  }),
});

export const ContactValidation = {
  createContactZodSchema,
  updateContactZodSchema,
};
