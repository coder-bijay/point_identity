'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { apiRoutes } from '@/app/api/api.routes';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoadingButton } from '@mui/lab';
import { Card, FormLabel, Typography } from '@mui/material';
import Alert from '@mui/material/Alert';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import { Eye as EyeIcon } from '@phosphor-icons/react/dist/ssr/Eye';
import { EyeSlash as EyeSlashIcon } from '@phosphor-icons/react/dist/ssr/EyeSlash';
import { Controller, useForm } from 'react-hook-form';
import { z as zod } from 'zod';

import { apiErrorHandler } from '@/lib/api-error-handler';
import { publicAxiosInstance } from '@/lib/axios';
import { logger } from '@/lib/default-logger';

const schema = zod.object({
  email: zod.string().min(1, { message: 'Email is required' }).email(),
  password: zod.string().min(1, { message: 'Password is required' }),
});

type Values = zod.infer<typeof schema>;

const defaultValues = { email: '', password: '' } satisfies Values;

interface SignInFormProps {
  orderId?: string;
}

export function SignInForm({ orderId = '' }: SignInFormProps): React.JSX.Element {
  const router = useRouter();
  const [showPassword, setShowPassword] = React.useState<boolean>();

  const [isPending, setIsPending] = React.useState<boolean>(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
  } = useForm<Values>({ defaultValues, resolver: zodResolver(schema) });

  const onSubmit = React.useCallback(
    async (values: Values): Promise<void> => {
      try {
        setIsPending(true);
        logger.debug(values);
        await publicAxiosInstance.post(apiRoutes.auth.signin, values);
        router.push(`/order?orderId=${orderId}`);
        router.refresh();
      } catch (error) {
        apiErrorHandler(error, setError);
      } finally {
        setIsPending(false);
      }
    },
    [router]
  );

  return (
    <Card raised sx={{ p: 4, maxWidth: 600, margin: 'auto', mt: 10 }}>
      <Stack spacing={4}>
        <Typography variant="h2" fontWeight="700" textAlign="center">
          Order Authentication
        </Typography>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={5} pb={3}>
            <Controller
              control={control}
              name="email"
              render={({ field }) => (
                <FormControl error={Boolean(errors.email)}>
                  <FormLabel sx={{ color: '#000', fontWeight: 600, fontSize: '20px', mb: '3px' }}>
                    Email Address
                  </FormLabel>
                  <OutlinedInput
                    {...field}
                    placeholder="you@example.com"
                    onFocus={() => {
                      clearErrors('root');
                    }}
                  />
                  {errors.email ? <FormHelperText>{errors.email.message}</FormHelperText> : null}
                </FormControl>
              )}
            />
            <Controller
              control={control}
              name="password"
              render={({ field }) => (
                <FormControl error={Boolean(errors.password)}>
                  <FormLabel sx={{ color: '#000', fontWeight: 600, fontSize: '20px', mb: '3px' }}>Password</FormLabel>
                  <OutlinedInput
                    {...field}
                    placeholder="**********"
                    onFocus={() => {
                      clearErrors('root');
                    }}
                    endAdornment={
                      showPassword ? (
                        <EyeIcon
                          cursor="pointer"
                          fontSize="var(--icon-fontSize-md)"
                          onClick={(): void => {
                            setShowPassword(false);
                          }}
                        />
                      ) : (
                        <EyeSlashIcon
                          cursor="pointer"
                          fontSize="var(--icon-fontSize-md)"
                          onClick={(): void => {
                            setShowPassword(true);
                          }}
                        />
                      )
                    }
                    type={showPassword ? 'text' : 'password'}
                  />
                  {errors.password ? <FormHelperText>{errors.password.message}</FormHelperText> : null}
                </FormControl>
              )}
            />
            {errors.root ? <Alert color="error">{errors.root.message}</Alert> : null}

            <LoadingButton disabled={isPending} loading={isPending} type="submit" variant="contained" color="primary">
              Sign in
            </LoadingButton>

            {/* <div>
            <CustomLink href={paths.auth.signIn}>Forgot your password?</CustomLink>
          </div> */}
            {/* <div>
            Need an account?
            <CustomLink href={paths.auth.signUp}> Sign up.</CustomLink>
          </div> */}
          </Stack>
        </form>
      </Stack>
    </Card>
  );
}
