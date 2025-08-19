export const paths = {
  pointIdentity: {
    order: '/order',
    paymentFailed: '/payment-failed',
    paymentSuccess: {
      CreditCard: '/payment-confirm/credit-card',
      wireTransfer: '/payment-confirm/wire-transfer',
    },
    paymentIntent: '/payment-intent',
  },

  auth: {
    signIn: `${process.env.NEXT_PUBLIC_ADMIN_PANEL_URL}/auth/signin`,
    signUp: `${process.env.NEXT_PUBLIC_ADMIN_PANEL_URL}/auth/signup`,
    organizationSignup: `${process.env.NEXT_PUBLIC_ADMIN_PANEL_URL}/auth/organization/signup`,
  },
  ifenderWeb: {
    home: '/home',
    pricing: '/pricing',
    demo: '/demo',
    about: '/about',
    partners: '/partners',
    individual: '/individual',
    contact: '/contact-us',
    expert: '/expert',
    plan: '/ifender-plan',
    product: {
      ids: '/product/internet-defense-suite',
      ads: '/product/active-defense-suite',
    },
    comingSoon: '/coming-soon',
  },
  toc: '/term-of-service',
  privacyPolicy: '/privacy-policy',
  errors: { notFound: '/errors/not-found' },
} as const;
