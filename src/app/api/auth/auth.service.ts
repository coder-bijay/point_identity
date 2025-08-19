import { serverConfig } from '@/server/config';
import ApiError from '@/server/errors/ApiError';
import { jwtHelpers } from '@/server/helpers';
import { isPasswordMatch } from '@/server/shared/utils';
import { User } from '@prisma/client';
// eslint-disable-next-line import/named -- good reason
import { HttpStatusCode } from 'axios';
import bcrypt from 'bcrypt';
import { JwtPayload, Secret } from 'jsonwebtoken';

import { IChangePassword, ILoginUser, ILoginUserResponse, IRefreshTokenResponse } from './auth.interface';
import { authRepository } from './auth.repository';

class AuthService {
  async signup(data: User): Promise<Partial<User>> {
    const hashedPassword = await bcrypt.hash(data.password, Number(serverConfig.bycrypt_salt_rounds));
    data.password = hashedPassword;

    return authRepository.createUser(data);
  }

  async login(data: ILoginUser) {
    const { email, password } = data;

    // Check if user exists
    const isUserExist = await authRepository.findUserByEmail(email);

    if (!isUserExist) {
      throw new ApiError(HttpStatusCode.NotFound, 'User not found!');
    }

    // Check password
    if (isUserExist.password && !(await isPasswordMatch(password, isUserExist.password))) {
      throw new ApiError(HttpStatusCode.Unauthorized, 'Password does not match');
    }

    const { id, role } = isUserExist;

    // Generate tokens
    const accessToken = await jwtHelpers.createToken(
      { id, role },
      serverConfig.jwt.secret as string,
      serverConfig.jwt.expires_in as string
    );

    const refreshToken = await jwtHelpers.createToken(
      { id, role },
      serverConfig.jwt.refresh_secret as string,
      serverConfig.jwt.refresh_expires_in as string
    );

    return {
      id,
      role,
      accessToken,
      refreshToken,
    };
  }

  async refreshToken(token: string): Promise<IRefreshTokenResponse> {
    // Verify token
    let verifiedToken = null;
    try {
      verifiedToken = await jwtHelpers.verifyToken(token, serverConfig.jwt.refresh_secret as string);
    } catch (error) {
      throw new ApiError(HttpStatusCode.Forbidden, 'Invalid refresh token');
    }

    const { id } = verifiedToken;

    // Check if user exists
    const isUserExist = await authRepository.findUserById(id as string);

    if (!isUserExist) {
      throw new ApiError(HttpStatusCode.NotFound, 'User not found!');
    }

    // Generate new access token
    const newAccessToken = await jwtHelpers.createToken(
      { id: isUserExist.id, role: isUserExist.role },
      serverConfig.jwt.secret as string,
      serverConfig.jwt.expires_in as string
    );

    return {
      accessToken: newAccessToken,
    };
  }

  async changePassword(user: JwtPayload | null, payload: IChangePassword): Promise<Partial<User>> {
    const { currentPassword, newPassword } = payload;

    // Check if user exists
    const isUserExist = await authRepository.findUserById(user?.id as string);

    if (!isUserExist) {
      throw new ApiError(HttpStatusCode.NotFound, 'User not found!');
    }

    // Check current password
    if (isUserExist.password && !(await isPasswordMatch(currentPassword, isUserExist.password))) {
      throw new ApiError(HttpStatusCode.Unauthorized, 'Current Password is incorrect');
    }

    // Check if new password is the same as the current password
    if (isUserExist.password && (await isPasswordMatch(newPassword, isUserExist.password))) {
      throw new ApiError(HttpStatusCode.Unauthorized, 'Current password cannot be the same as the new password!');
    }

    const hashedPassword = await bcrypt.hash(newPassword, Number(serverConfig.bycrypt_salt_rounds));

    // Update password
    return authRepository.updateUserPassword(user?.id as string, hashedPassword);
  }
}

export const authService = new AuthService();
