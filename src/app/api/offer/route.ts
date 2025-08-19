import { NextRequest } from 'next/server';
import { IPaginationOptions } from '@/server/interfaces/pagination';
import { errorHandler } from '@/server/middlewares/globalErrorHandler';
import sendResponse from '@/server/shared/sendResponse';
import { HttpStatusCode } from 'axios';

import { IOfferFilters } from './offer.interface';
import { offerService } from './offer.service';

export async function GET(request: NextRequest) {
  try {
    // Extract query parameters from the request URL
    const { searchParams } = new URL(request.url);

    // Define filters based on query parameters
    const filters: IOfferFilters = {
      query: searchParams.get('query') || undefined,
      name: searchParams.get('name') || undefined,
      offerType: searchParams.get('offerType') || undefined,
    };

    // Define pagination options based on query parameters
    const paginationOptions: IPaginationOptions = {
      page: Number(searchParams.get('page')) || 1,
      limit: Number(searchParams.get('limit')) || 10,
      sortBy: searchParams.get('sortBy') || undefined,
      sortOrder: (searchParams.get('sortOrder') as 'asc' | 'desc') || undefined,
    };

    // Call the offerService to get the list of offers
    const result = await offerService.getOffers(filters, paginationOptions);

    // Return the response with the list of offers and pagination metadata
    return sendResponse({
      statusCode: HttpStatusCode.Ok,
      success: true,
      message: 'Offers fetched successfully!',
      data: result.data,
      meta: result.meta,
    });
  } catch (error) {
    console.log(error);
    return errorHandler(error);
  }
}
