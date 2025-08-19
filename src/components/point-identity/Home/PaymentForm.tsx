'use client';

import * as React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { apiRoutes } from '@/app/api/api.routes';
import { IApiReponse } from '@/server/shared/sendResponse';
import { LoadingButton } from '@mui/lab';
import {
  Alert,
  Box,
  Card,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { Payment, PaymentMethod } from '@prisma/client';
import { HttpStatusCode } from 'axios';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';

import { paths } from '@/paths';
import { protectedAxiosInstance } from '@/lib/axios';
import { logger } from '@/lib/default-logger';
import { setPayment } from '@/lib/stores/features/payment/payment.slice';
// import { handleSignOut } from '@/lib/utils/logout.util';
import { useAppDispatch } from '@/hooks/use-store';

import SepaPaymentMethod from './PaymentMethod';

const paymentSchema = z.object({
  participation: z.string().min(1, { message: 'Participation level is required' }),
  minimumAmount: z.string().min(0, { message: 'Minimum amount is required' }),
  customAmount: z.string().min(0, { message: 'Minimum amount is required' }),
  offerName: z.string(),
});

type PaymentFormValues = z.infer<typeof paymentSchema>;

interface Offer {
  name: string;
  offerType: string;
  minAmount: number;
  currency: string;
  created: Date;
  updated: Date;
}

export function PaymentForm({ offers }: { offers: Offer[] }): React.JSX.Element {
  const router = useRouter();

  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  const [isPending, setIsPending] = React.useState<boolean>(false);
  const [selectedPaymentType, setSelectedPaymentType] = React.useState<PaymentMethod>(PaymentMethod.CREDIT_CARD);

  const dispatch = useAppDispatch();

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    getValues,
    setError,
    formState: { errors },
  } = useForm({
    defaultValues: {
      participation: '',
      minimumAmount: '',
      customAmount: '',
      offerName: '',
    },
  });

  const participationValue = watch('participation');

  // Update the minimumAmount field whenever participationValue changes
  React.useEffect(() => {
    if (participationValue) {
      const selectedOffer = offers.find((offer) => offer.minAmount === +participationValue);
      if (selectedOffer) {
        setValue('minimumAmount', selectedOffer.minAmount.toString());
        setValue('offerName', selectedOffer.name);
      }
    }
  }, [participationValue, offers, setValue]);

  const onSubmit = React.useCallback(
    async (values: PaymentFormValues): Promise<void> => {
      try {
        setIsPending(true);

        if (!orderId) {
          return setError('root', {
            type: '400', // Custom error type
            message: 'Invalid Order Id', // Default error message
          });
        }

        const body = {
          amount: +values.customAmount || +values.minimumAmount,
          currency: 'EUR',
          orderId,
          paymentMethod: selectedPaymentType,
          offerName: values.offerName,
        };

        if (selectedPaymentType === PaymentMethod.CREDIT_CARD) {
          return router.push(
            `${paths.pointIdentity.paymentIntent}?amount=${body.amount}&currency=${body.currency}&orderId=${body.orderId}&offerName=${body.offerName}`
          );
        }

        // Make the POST request using protectedAxiosInstance
        const { data } = await protectedAxiosInstance.post<IApiReponse<Payment>>(apiRoutes.payment, body);

        if (data.statusCode === HttpStatusCode.Ok && data.data) {
          dispatch(
            setPayment({
              id: data.data.id,
              amount: body.amount,
              currency: body.currency,
              orderId: body.orderId,
              paymentMethod: body.paymentMethod,
              paymentId: data.data.orderId, // Add the missing paymentId
              userId: data.data.userId, // Add the missing userId,
              offerName: values.offerName,
            })
          );

          router.push(`${paths.pointIdentity.paymentSuccess.wireTransfer}?orderId=${orderId}`);
        }
      } catch (error) {
        router.push(`${paths.pointIdentity.paymentFailed}`);
      } finally {
        setIsPending(false);
      }
    },
    [orderId, selectedPaymentType]
  );

  return (
    <Card sx={{ p: 4, maxWidth: 600, margin: 'auto', mt: 10 }}>
      <Typography variant="h5">Choose your Participation Level</Typography>
      {offers && (
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={1}>
            <Grid item xs={6}>
              <FormControl margin="normal" fullWidth>
                <InputLabel id="participation-label">Participation Level</InputLabel>
                <Controller
                  name="participation"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      labelId="participation-label"
                      id="participation"
                      label="Participation Level"
                      fullWidth
                    >
                      {offers.map((offer) => (
                        <MenuItem key={offer.name} value={offer.minAmount.toString()}>
                          {offer.name} - Min {offer.minAmount} {offer.currency}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
              </FormControl>
            </Grid>
            <Grid container direction="row" spacing={3}>
              <Grid item xs={6}>
                <Stack width="100%">
                  <InputLabel id="minimumAmount" sx={{ color: '#000', mb: 1 }}>
                    Minimum Investment Amount ({offers[0]?.currency || 'EUR'})
                  </InputLabel>
                  <Controller
                    name="minimumAmount"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        placeholder="Minimum Investment Amount"
                        variant="outlined"
                        fullWidth
                        InputProps={{
                          readOnly: true,
                        }}
                        sx={{
                          '& .MuiInputBase-root': {
                            backgroundColor: field.value ? 'action.disabledBackground' : 'background.paper',
                            color: field.value ? 'text.disabled' : 'text.primary',
                          },
                        }}
                        error={Boolean(errors.minimumAmount?.message)}
                      />
                    )}
                  />
                </Stack>
              </Grid>
              <Grid item xs={6}>
                <Stack width="100%">
                  <InputLabel id="customAmount" sx={{ color: '#000', mb: 1 }}>
                    Custom Investment Amount ({offers[0]?.currency || 'EUR'})
                  </InputLabel>
                  <Controller
                    name="customAmount"
                    control={control}
                    rules={{
                      validate: (value) =>
                        +value >= +getValues('minimumAmount') ||
                        `Minimum investment amount is ${getValues('minimumAmount')} ${offers[0]?.currency || 'EUR'}`,
                    }}
                    render={({ field, fieldState: { error } }) => (
                      <TextField
                        {...field}
                        placeholder="Custom Investment Amount"
                        variant="outlined"
                        fullWidth
                        type="number"
                        inputProps={{
                          min: +getValues('minimumAmount'),
                        }}
                        onBlur={(e) => {
                          const value = parseFloat(e.target.value);
                          if (value < +getValues('minimumAmount')) {
                            field.onChange(+getValues('minimumAmount'));
                          }
                          field.onBlur();
                        }}
                        onChange={(e) => {
                          const value = parseFloat(e.target.value);
                          field.onChange(value);
                        }}
                        error={Boolean(error)} // Show error if validation fails
                        helperText={error ? error.message : ''} // Display error message
                      />
                    )}
                  />
                </Stack>
              </Grid>
            </Grid>
            <Box my={2}>
              <Typography variant="h6" component="h2">
                Payment Method
              </Typography>
              <Stack direction="row" spacing={3} mt={2}>
                <Button
                  variant="outlined"
                  onClick={() => setSelectedPaymentType(PaymentMethod.CREDIT_CARD)}
                  sx={{
                    px: 4,
                    borderRadius: 0.5,
                    borderColor: 'background.level2',
                    bgcolor:
                      selectedPaymentType === PaymentMethod.CREDIT_CARD ? 'background.level2' : 'background.paper',
                    color: 'text.primary',
                    fontSize: '.8rem',
                    '&:hover': {
                      borderColor: 'background.level2',
                      backgroundColor: '#e8eaf6',
                    },
                  }}
                >
                  CREDIT CARD
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => setSelectedPaymentType(PaymentMethod.WIRE_TRANSFER)}
                  sx={{
                    px: 4,
                    borderRadius: 0.5,
                    borderColor: 'background.level2',
                    bgcolor:
                      selectedPaymentType === PaymentMethod.WIRE_TRANSFER ? 'background.level2' : 'background.paper',
                    color: 'text.primary',
                    fontSize: '.8rem',
                    '&:hover': {
                      borderColor: 'background.level2',
                      backgroundColor: '#e8eaf6',
                    },
                  }}
                >
                  SEPA TRANSFER
                </Button>
              </Stack>
            </Box>
            {errors.root ? <Alert color="error">{errors.root.message}</Alert> : null}

            {selectedPaymentType === PaymentMethod.WIRE_TRANSFER && <SepaPaymentMethod />}

            <LoadingButton
              sx={{ mt: 3 }}
              fullWidth
              type="submit"
              variant="contained"
              color="primary"
              disabled={isPending} // Disable the button when `isPending` is true
              loading={isPending} // Show loading spinner when `isPending` is true
            >
              Submit
            </LoadingButton>
          </Stack>
        </form>
      )}
    </Card>
  );
}
