import { JWTPayload, jwtVerify, SignJWT } from 'jose';

const createToken = async (payload: Record<string, unknown>, secret: string, expireTime: string): Promise<string> => {
  const secretKey = new TextEncoder().encode(secret);
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' }) // Algorithm
    .setIssuedAt()
    .setExpirationTime(expireTime) // Expiration time
    .sign(secretKey);

  return token;
};

const verifyToken = async (token: string, secret: string): Promise<JWTPayload> => {
  const secretKey = new TextEncoder().encode(secret);
  const { payload } = await jwtVerify(token, secretKey);
  return payload;
};

export const jwtHelpers = {
  createToken,
  verifyToken,
};
