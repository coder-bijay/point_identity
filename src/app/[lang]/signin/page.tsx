import * as React from 'react';
import type { Metadata } from 'next';
import { Box } from '@mui/material';
import { Container } from '@mui/system';

import { config } from '@/config';
import { SignInForm } from '@/components/auth/sign-in-form';

export const metadata: Metadata = { title: `Sign in | Auth | ${config.site.name}` };

export default function Page({ searchParams }: { searchParams: Record<string, string> }): React.JSX.Element {
  // Access query parameters in the Server Component
  const orderId = searchParams.orderId;

  return (
    <Container maxWidth="lg" disableGutters sx={{ height: '100vh', display: 'flex', justifyContent: 'center' }}>
      <Box minWidth="700px" mt={2}>
        {/* Pass query parameters to the SignInForm component */}
        <SignInForm orderId={orderId} />
      </Box>
    </Container>
  );
}
