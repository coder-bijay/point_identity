'use client';

import { Elements } from '@stripe/react-stripe-js';
import { loadStripe, Stripe } from '@stripe/stripe-js';

import CheckoutForm from './CheckoutForm';

// Load your Stripe publishable key
const stripePromise: Promise<Stripe | null> = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string);

export type StripeCheckType = {
  amount: string;
  currency: string;
  orderId: string;
  offerName: string;
};

export default function StripeCheckout(props: StripeCheckType) {
  return (
    <Elements
      stripe={stripePromise}
      options={{
        mode: 'payment',
        paymentMethodTypes: ['card'],
        amount: +props.amount * 100,
        currency: props.currency.toLowerCase(),
      }}
    >
      <CheckoutForm {...props} />
    </Elements>
  );
}
