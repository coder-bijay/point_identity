'use client';

// Mark this as a Client Component
import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiRoutes } from '@/app/api/api.routes';
import { IApiReponse } from '@/server/shared/sendResponse';
import { LoadingButton } from '@mui/lab'; // Import LoadingButton from MUI Lab

// MUI Components
import { Alert, Box, Container, Typography } from '@mui/material';
import { Payment, PaymentMethod } from '@prisma/client';
import { PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';

import { paths } from '@/paths';
import { protectedAxiosInstance } from '@/lib/axios';

import { StripeCheckType } from './StripeCheckout';

export default function CheckoutForm(props: StripeCheckType) {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false); // Loading state

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true); // Start loading
    setErrorMessage(null); // Clear any previous errors

    try {
      // Trigger form validation and wallet collection
      const { error: submitError } = await elements.submit();

      if (submitError && submitError instanceof Error) {
        setErrorMessage(submitError.message);
        return;
      }

      // Create a payment intent on the server
      const { data } = await protectedAxiosInstance.post<IApiReponse<Payment & { clientSecret: string | null }>>(
        apiRoutes.payment,
        {
          amount: +props.amount,
          currency: props.currency,
          orderId: props.orderId,
          paymentMethod: PaymentMethod.CREDIT_CARD,
          offerName: props.offerName,
        }
      );

      if (data.data?.clientSecret) {
        const { error } = await stripe.confirmPayment({
          elements,
          clientSecret: data.data.clientSecret,
          confirmParams: {
            return_url: `http://localhost:3000${paths.pointIdentity.paymentSuccess.CreditCard}`,
          },
        });

        if (error && error instanceof Error) {
          console.log(error);
          return router.push(paths.pointIdentity.paymentFailed);
        }
      }
    } catch (error) {
      return router.push(paths.pointIdentity.paymentFailed);
    } finally {
      setIsLoading(false); // Stop loading
    }
  };

  return (
    <Container
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '60vh',
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          width: '400px',
          padding: 3,
          boxShadow: 3,
          borderRadius: 2,
          backgroundColor: 'background.paper',
        }}
      >
        <Typography variant="h5" textAlign={'center'} mb={4}>
          Proceed to Pay
        </Typography>

        <PaymentElement
          options={{
            fields: {
              billingDetails: {
                address: 'auto',
                email: 'auto',
                name: 'auto',
              },
            },
          }}
        />

        <LoadingButton
          type="submit"
          loading={isLoading} // Enable loading state
          disabled={!stripe || isLoading} // Disable button when loading
          fullWidth
          variant="contained"
          sx={{ mt: 3, py: 1.5 }}
          loadingIndicator={'Processing...'}
        >
          Pay
        </LoadingButton>
        {errorMessage && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {errorMessage}
          </Alert>
        )}
      </Box>
    </Container>
  );
}
