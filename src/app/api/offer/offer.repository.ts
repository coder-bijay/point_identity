import { prisma } from '@/server/config';
import { paginationHelpers } from '@/server/helpers';
import { IPaginationOptions } from '@/server/interfaces/pagination';
import { Offer, OfferType, Prisma } from '@prisma/client';

import { offerSearchableFields } from './offer.constant';
import { IOfferFilters } from './offer.interface';

class OfferRepository {
  private readonly prismaClient = prisma;

  async createOffer(data: Offer): Promise<Offer> {
    const result = await this.prismaClient.offer.create({
      data,
    });
    return result;
  }

  async getOffers(
    filters: IOfferFilters,
    paginationOptions: IPaginationOptions
  ): Promise<{ data: Offer[]; total: number }> {
    const { query, ...filtersData } = filters;

    const andConditions = [];

    if (query) {
      andConditions.push({
        OR: offerSearchableFields.map((field) => ({
          [field]: {
            contains: query,
            mode: 'insensitive',
          },
        })),
      });
    }

    if (Object.keys(filtersData).length) {
      andConditions.push({
        AND: Object.keys(filtersData).map((key) => {
          return {
            [key]: {
              equals: (filtersData as any)[key],
            },
          };
        }),
      });
    }

    const { limit, skip, sortBy, sortOrder } = paginationHelpers.calculatePagination(paginationOptions);

    const whereConditions: Prisma.OfferWhereInput = andConditions.length > 0 ? { AND: andConditions } : {};

    const result = await this.prismaClient.offer.findMany({
      where: whereConditions,
      skip,
      take: limit,
      orderBy:
        sortBy && sortOrder
          ? {
              [sortBy]: sortOrder,
            }
          : {
              created: 'desc',
            },
    });
    const total = await this.prismaClient.offer.count({
      where: whereConditions,
    });

    return {
      data: result,
      total,
    };
  }

  async getSingleOffer(name: string): Promise<Offer | null> {
    const result = await this.prismaClient.offer.findUnique({
      where: {
        name,
      },
    });
    return result;
  }

  async updateOffer(name: string, data: Partial<Offer>): Promise<Offer | null> {
    const result = await this.prismaClient.offer.update({
      where: {
        name,
      },
      data,
    });
    return result;
  }

  async deleteOffer(name: string): Promise<Offer | null> {
    const result = await this.prismaClient.offer.delete({
      where: {
        name,
      },
    });
    return result;
  }

  async getOffersByType(offerType: OfferType): Promise<Offer[] | null> {
    const result = await this.prismaClient.offer.findMany({
      where: {
        offerType,
      },
    });
    return result;
  }
}

export const offerRepository = new OfferRepository();
