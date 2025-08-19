'use client';

// Mark this as a Client Component
import { useRouter } from 'next/navigation';
import { Button } from '@mui/material';

export default function RetryPaymentButton() {
  const router = useRouter();

  return (
    <Button variant="contained" color="primary" onClick={() => router.back()}>
      Retry Payment
    </Button>
  );
}
