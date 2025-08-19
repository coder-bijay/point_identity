import React, { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { IOfferFilters } from '@/app/api/offer/offer.interface';
import { offerService } from '@/app/api/offer/offer.service';
import { IOrderFilters } from '@/app/api/order/order.interface';
import { IPaginationOptions } from '@/server/interfaces/pagination';
import { Box } from '@mui/material';

import { Loader } from '@/components/core/Loader';
import HeroSection from '@/components/point-identity/Home/HeroSection';
import { PaymentForm } from '@/components/point-identity/Home/PaymentForm';

async function AsyncPaymentForm(searchParams: IOrderFilters & IPaginationOptions) {
  const filters: IOfferFilters = {
    query: searchParams?.query || undefined,
    name: searchParams?.name || undefined,
    offerType: searchParams?.offerType || undefined,
  };

  // Define pagination options based on query parameters
  const paginationOptions: IPaginationOptions = {
    page: Number(searchParams?.page) || 1,
    limit: Number(searchParams?.limit) || 10,
    sortBy: searchParams?.sortBy || undefined,
    sortOrder: (searchParams?.sortOrder as 'asc' | 'desc') || undefined,
  };

  const offers = await offerService.getOffers(filters, paginationOptions);

  // Call the offerService to get the list of offers
  return <PaymentForm offers={offers.data} />;
}

interface OrderPageProps {
  orderId: string;
}

function Order({ searchParams }: { searchParams: IOrderFilters & IPaginationOptions & OrderPageProps }) {
  const orderId = searchParams.orderId;

  if (!orderId) {
    notFound();
  }

  return (
    <Box minHeight="100vh" bgcolor="background.paper">
      <HeroSection />
      <Suspense fallback={<Loader text="Fetching available offers" />}>
        <AsyncPaymentForm {...searchParams} />
      </Suspense>
    </Box>
  );
}

export default Order;
