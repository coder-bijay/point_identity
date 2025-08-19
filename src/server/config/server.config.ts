/* eslint-disable no-undef */
export const serverConfig = {
  env: process.env.NODE_ENV,
  port: process.env.PORT,
  database_url: process.env.DATABASE_URL,
  bycrypt_salt_rounds: process.env.BCRYPT_SALT_ROUNDS,
  order_expiry_time: process.env.ORDER_EXPIRY_TIME,
  client_url: process.env.CLIENT_URL,
  jwt: {
    secret: process.env.JWT_SECRET,
    expires_in: process.env.JWT_EXPIRATION,
    refresh_secret: process.env.JWT_REFRESH_SECRET,
    refresh_expires_in: process.env.JWT_REFRESH_EXPIRATION,
  },
  email: {
    username: process.env.SES_SMTP_USERNAME,
    password: process.env.SES_SMTP_PASSWORD,
    region: process.env.SES_REGION,
    from_email: process.env.EMAIL_FROM,
  },
  stripe: {
    secret_key: process.env.STRIPE_SECRET_KEY,
    public_key: process.env.STRIPE_PUBLISHABLE_KEY,
    test_secret_key: process.env.STRIPE_PRIVATE_KEY,
    test_public_key: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
  },
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
};
