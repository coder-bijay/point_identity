'use client';

import React from 'react';
import { Box, Card, CardContent, Typography } from '@mui/material';
import { Stack } from '@mui/system';
import * as _ from 'lodash';

const wireTransferConfirmation = {
  paymentStatus:
    'To finalize your Co-Visionary submission, please complete the wire transfer to Point Identity, using your Order ID as the reference, along with the account details provided in the submission form.',
  confirmationEmail:
    "You will receive a confirmation email, along with your 'Co-Visionary' identifier, once the funds have been received.",
};

type PaymentConfirmType = {
  amount: string;
  orderId: string;
  offerName: string;
  userId: string;
};

function PaymentConfirm({ amount, orderId, offerName, userId }: PaymentConfirmType) {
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
        {wireTransferConfirmation.paymentStatus}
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
              <strong>Membership ID:</strong> {userId}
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
          <Typography mt={2}>{wireTransferConfirmation.confirmationEmail}</Typography>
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

export default PaymentConfirm;
