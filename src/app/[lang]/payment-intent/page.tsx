import { notFound } from 'next/navigation';
import Box from '@mui/material/Box';

import HeroSection from '@/components/point-identity/Home/HeroSection';
import StripeCheckout from '@/components/point-identity/PaymentIntent/StripeCheckout';

interface PaymentIntentProps {
  searchParams: {
    amount: string;
    currency: string;
    orderId: string;
    offerName: string;
  };
}

export default function PaymentIntent({ searchParams }: PaymentIntentProps) {
  // Extract query parameters
  const { amount, currency, orderId, offerName } = searchParams;

  // Validate required parameters
  if (!amount || !currency || !orderId || !offerName) {
    notFound();
  }

  return (
    <Box minHeight="100vh" bgcolor="background.paper">
      <HeroSection />
      <StripeCheckout amount={amount} currency={currency} orderId={orderId} offerName={offerName} />;
    </Box>
  );
}
