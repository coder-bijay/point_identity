import { cookies } from 'next/headers';
import { type NextRequest } from 'next/server';
import { serverConfig } from '@/server/config';
import { errorHandler } from '@/server/middlewares/globalErrorHandler';
import sendResponse from '@/server/shared/sendResponse';
// eslint-disable-next-line import/named -- good reason
import { HttpStatusCode } from 'axios';

import { ILoginUser } from '../auth.interface';
import { authService } from '../auth.service';
import { AuthValidation } from '../auth.validation';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ILoginUser;
    const validatedData = await AuthValidation.loginZodSchema.parseAsync({
      body,
    });

    const { accessToken, refreshToken, id, role } = await authService.login(validatedData.body);

    const cookieStore = cookies();

    cookieStore.set('access_token', accessToken, { maxAge: 60 * 60 * parseInt(serverConfig.jwt.expires_in!) });
    cookieStore.set('role', role);
    cookieStore.set('id', id);

    if (refreshToken) {
      cookieStore.set('refresh_token', refreshToken, {
        maxAge: 60 * 60 * 24 * parseInt(serverConfig.jwt.refresh_expires_in!),
      });
    }

    return sendResponse({
      statusCode: HttpStatusCode.Ok,
      success: true,
      message: 'User logged in successfully',
      data: { accessToken, refreshToken },
    });
  } catch (error) {
    console.log(error);
    return errorHandler(error);
  }
}
