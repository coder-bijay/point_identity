import React from 'react';
import { Typography } from '@mui/material';
import { Stack } from '@mui/system';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- resolve later
function SepaPaymentMethod() {
  const iban = 'DE12345678901234567890';
  const bic = 'ABCDEFGH';

  return (
    <Stack spacing={2} mt={5}>
      <Typography variant="h5">SEPA Transfer information: </Typography>
      <Typography>
        To confirm your subscription, please make the transfer to the order of <strong>Point Identity</strong> using the
        Order ID as the reference.{' '}
        <strong>
          Kindly ensure that you note the bank details provided below before submitting the order to finalize the
          transaction.
        </strong>
      </Typography>
      <Stack spacing={2}>
        <Typography variant="body1">
          <strong>IBAN:</strong> {iban}
        </Typography>
        <Typography variant="body1">
          <strong>BIC:</strong> {bic}
        </Typography>
      </Stack>
    </Stack>
  );
}

export default SepaPaymentMethod;
