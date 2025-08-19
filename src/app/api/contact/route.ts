import { NextRequest } from 'next/server';
import { errorHandler } from '@/server/middlewares/globalErrorHandler';
import sendResponse from '@/server/shared/sendResponse';
import { Contact } from '@prisma/client';
// eslint-disable-next-line import/named -- good reason
import { HttpStatusCode } from 'axios';

import { contactService } from './contact.service';
import { ContactValidation } from './contact.validation';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = await ContactValidation.createContactZodSchema.parseAsync({
      body,
    });

    const result = await contactService.createContact(validatedData.body);

    return sendResponse<Contact>({
      statusCode: HttpStatusCode.Ok,
      success: true,
      message: 'Contact created successfully!',
      data: result,
    });
  } catch (error) {
    console.log(error);
    return errorHandler(error);
  }
}
