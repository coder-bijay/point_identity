import { NextResponse } from 'next/server';
import { UserRole } from '@prisma/client';
import { HttpStatusCode } from 'axios';

import { serverConfig } from '../config';
import ApiError from '../errors/ApiError';
import { jwtHelpers } from '../helpers';

const getAllRoles = () => {
  return [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.USER, UserRole.CLIENT_OWNER];
};

const getUserWithOtherRoles = () => {
  return [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.USER];
};

const getAdminWithOtherRole = () => {
  return [UserRole.ADMIN, UserRole.SUPER_ADMIN];
};

const getSuperAdminRole = () => {
  return [UserRole.SUPER_ADMIN];
};

const routePermissions: {
  [key: string]: UserRole[];
} = {
  '/api/offer': getAllRoles(),
  '/api/payment': getAllRoles(),
  '/api/settings': getUserWithOtherRoles(),
  '/api/reports': getAdminWithOtherRole(),
};

async function handleAuth(pathname: string, token?: string) {
  try {
    if (!token) {
      throw new ApiError(HttpStatusCode.Unauthorized, 'You are not authorized');
    }

    // Verify token
    const verifiedUser = await jwtHelpers.verifyToken(token, serverConfig.jwt.secret as string);

    const allowedRoles = routePermissions[pathname];

    if (allowedRoles.length && !allowedRoles.includes(verifiedUser.role as UserRole)) {
      throw new ApiError(HttpStatusCode.Forbidden, 'Forbidden');
    }

    // If authenticated and authorized, allow the request to proceed
    return NextResponse.next();
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json(
        {
          statusCode: error.statusCode,
          success: false,
          message: error.message,
        }, // JSON response body
        { status: error.statusCode } // Status code
      );
    } else {
      return NextResponse.json(
        {
          statusCode: HttpStatusCode.Unauthorized,
          success: false,
          message: 'You are not authorized',
        }, // JSON response body
        { status: HttpStatusCode.Unauthorized } // Status code
      );
    }
  }
}

export default handleAuth;
