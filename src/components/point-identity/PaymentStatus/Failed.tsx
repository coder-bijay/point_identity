import React from 'react';
import { Stack, Typography } from '@mui/material';

import RetryPaymentButton from './RetryPaymentButton'; // Import the Client Component

export default function PaymentFailed() {
  return (
    <Stack spacing={3} height="100vh" alignItems="center" m={7}>
      <Typography fontSize="70px" fontWeight="900" color="#000" textAlign="center">
        Payment Failed!
      </Typography>
      <img src="/assets/payment_failed.png" alt="Payment Failed" width="200" height="auto" />
      <Typography fontSize="24px" textAlign="center">
        Unfortunately, your payment for the Point Identity Co-Visionary Subscription Offer was not successful.
      </Typography>
      <Typography fontSize="24px" textAlign="center">
        Please check your payment details or try again using a different method.
      </Typography>
      <RetryPaymentButton />
      <Typography fontSize="24px" textAlign="center">
        If the issue persists, please contact our support team at{' '}
        <Typography component="span" color="primary.main" fontSize="24px" textAlign="center">
          support@pointidentity.com
        </Typography>
        .
      </Typography>
    </Stack>
  );
}
