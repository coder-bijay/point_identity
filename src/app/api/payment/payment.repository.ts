import { prisma } from '@/server/config/prisma.config';
import { Payment, Prisma } from '@prisma/client';

class PaymentRepository {
  private readonly prismaClient: typeof prisma;

  constructor() {
    this.prismaClient = prisma;
  }

  /**
   * Create a new payment.
   */
  async createPayment(data: Prisma.PaymentUncheckedCreateInput): Promise<Payment> {
    return this.prismaClient.payment.create({
      data,
    });
  }

  async getSinglePayment(where: Prisma.PaymentWhereInput): Promise<Payment | null> {
    return this.prismaClient.payment.findFirst({
      where,
    });
  }

  async updatePayment(id: string, data: Prisma.PaymentUncheckedUpdateInput) {
    return this.prismaClient.payment.update({
      where: {
        id,
      },
      data,
      include: {
        order: {
          select: {
            offerName: true,
            email: true,
            isEmailSent: true,
          },
        },
      },
    });
  }

  /**
   * Get multiple payments with optional filtering, pagination, and sorting.
   */
  async getPayments(
    where: Prisma.PaymentWhereInput,
    skip?: number,
    take?: number,
    orderBy?: Prisma.PaymentOrderByWithRelationInput
  ): Promise<Payment[]> {
    return this.prismaClient.payment.findMany({
      where,
      skip,
      take,
      orderBy,
    });
  }

  /**
   * Count the number of payments based on a filter.
   */
  async countPayments(where: Prisma.PaymentWhereInput): Promise<number> {
    return this.prismaClient.payment.count({ where });
  }

  /**
   * Get payments by user ID.
   */
  async getPaymentsByUser(userId: string): Promise<Payment[]> {
    return this.prismaClient.payment.findMany({ where: { userId } });
  }

  /**
   * Get payments by order ID.
   */
  async getPaymentsByOrder(orderId: string): Promise<Payment[]> {
    return this.prismaClient.payment.findMany({ where: { orderId } });
  }
}

export const paymentRepository = new PaymentRepository();
