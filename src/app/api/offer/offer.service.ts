import { IGenericResponse } from '@/server/interfaces/common';
import { IPaginationOptions } from '@/server/interfaces/pagination';
import { Offer, OfferType } from '@prisma/client';

import { IOfferFilters } from './offer.interface';
import { offerRepository } from './offer.repository';

class OfferService {
  private readonly repository = offerRepository;

  async createOffer(data: Offer): Promise<Offer> {
    return this.repository.createOffer(data);
  }

  async getOffers(filters: IOfferFilters, paginationOptions: IPaginationOptions): Promise<IGenericResponse<Offer[]>> {
    const { data, total } = await this.repository.getOffers(filters, paginationOptions);

    const { page, limit } = paginationOptions;

    return {
      meta: {
        total,
        page: page!,
        limit: limit!,
      },
      data,
    };
  }

  async getSingleOffer(name: string): Promise<Offer | null> {
    return this.repository.getSingleOffer(name);
  }

  async updateOffer(name: string, data: Partial<Offer>): Promise<Offer | null> {
    return this.repository.updateOffer(name, data);
  }

  async deleteOffer(name: string): Promise<Offer | null> {
    return this.repository.deleteOffer(name);
  }

  async getOffersByType(offerType: OfferType): Promise<Offer[] | null> {
    return this.repository.getOffersByType(offerType);
  }
}

export const offerService = new OfferService();
