import React from 'react';
import { Box, Card, CardContent, Typography } from '@mui/material';
import { Stack } from '@mui/system';
import { PaymentMethod } from '@prisma/client';
import * as _ from 'lodash';

const confirmationFormat = () => {
  return (
    <Typography fontSize="1.25rem" width="100%">
      Your payment was successfully processed, and you are now an esteemed <strong>Co-Visionary member</strong> of{' '}
      <strong>Point Identity</strong>.
    </Typography>
  );
};

const creditCardConfirmation = {
  paymentStatus: confirmationFormat(),
  confirmationEmail:
    'An email confirmation has been sent to your registered address, including your membership credentials. Please keep it for your records.',
};

type StripeConfirmType = {
  userId: string;
  offerName: string;
  amount: string;
  orderId: string;
  paymentType: PaymentMethod;
};

function StripeConfirm({ amount, offerName, orderId, userId }: StripeConfirmType) {
  return (
    <Stack spacing={3} height="100vh" alignItems="center" m={7}>
      <Box>
        <Typography fontSize="4.5rem" fontWeight="800" color="#000" textAlign="center">
          Welcome to the Point Identity
        </Typography>
        <Typography fontSize="4.5rem" fontWeight="800" color="#000" textAlign="center">
          Co-Visionary Circle!
        </Typography>
      </Box>
      <Typography fontSize="1.25rem">
        Thank you for subscribing to the <strong>Point Identity Co-Visionary </strong>Offer. Your contribution helps us
        redefine the future of digital security and trust.
      </Typography>
      <Typography fontSize="1.25rem" width="100%">
        {creditCardConfirmation.paymentStatus}
      </Typography>

      <Card
        sx={{
          maxWidth: 632,
          bgcolor: '#224AD6',
          margin: '1rem',
        }}
        raised
      >
        <CardContent sx={{ px: 2, minHeight: 250, color: '#fff' }}>
          <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
            Your Co-Visionary Details
          </Typography>
          <Stack spacing={2} m={3}>
            <Typography>
              <strong>Membership ID: {userId}</strong>
            </Typography>
            <Typography>
              <strong>Participation Level:</strong> {_.startCase(offerName)}
            </Typography>
            <Typography>
              <strong>Investment Amount:</strong> {amount}
            </Typography>
            <Typography>
              <strong>Order ID:</strong> #{orderId}
            </Typography>
          </Stack>
          <Typography mt={2}>{creditCardConfirmation.confirmationEmail}</Typography>
        </CardContent>
      </Card>
      <Typography fontSize="1.25rem">
        As a Co-Visionary, you're now part of an impactful journey to revolutionize trust in the digital age. Together,
        we’re shaping a safer and more secure future.
      </Typography>
      <Typography fontSize="1.25rem" width="100%">
        Need help? Please contact our support team at{' '}
        <Typography fontSize="1.25rem" component="span" color="primary.main">
          support@pointidentity.com
        </Typography>
      </Typography>
    </Stack>
  );
}

export default StripeConfirm;
