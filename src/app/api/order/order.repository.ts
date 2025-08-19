import { prisma } from '@/server/config/prisma.config';
import { Order, OrderStatus, OrderType, PaymentMethod, Prisma } from '@prisma/client';

class OrderRepository {
  private readonly prismaClient: typeof prisma;

  constructor() {
    this.prismaClient = prisma;
  }

  async createOrder(data: Prisma.OrderCreateInput): Promise<Order> {
    return this.prismaClient.order.create({
      data,
    });
  }

  async getOrders(
    where: Prisma.OrderWhereInput,
    skip?: number,
    take?: number,
    orderBy?: Prisma.OrderOrderByWithRelationInput
  ): Promise<Order[]> {
    return this.prismaClient.order.findMany({
      where,
      skip,
      take,
      orderBy,
    });
  }

  async countOrders(where: Prisma.OrderWhereInput): Promise<number> {
    return this.prismaClient.order.count({ where });
  }

  async getSingleOrder(orderId: string): Promise<Order | null> {
    return this.prismaClient.order.findUnique({ where: { orderId } });
  }

  async updateOrder(orderId: string, data: Prisma.OrderUncheckedUpdateInput): Promise<Order | null> {
    return this.prismaClient.order.update({
      where: { orderId },
      data,
    });
  }

  async deleteOrder(orderId: string): Promise<Order | null> {
    return this.prismaClient.order.delete({ where: { orderId } });
  }

  /**
   * Get orders by their type (e.g., EARLY_INVESTMENT).
   */
  async getOrdersByType(orderType: OrderType): Promise<Order[]> {
    return this.prismaClient.order.findMany({ where: { orderType } });
  }

  /**
   * Get orders by their status (e.g., PENDING, COMPLETED).
   */
  async getOrdersByStatus(status: OrderStatus): Promise<Order[]> {
    return this.prismaClient.order.findMany({ where: { status } });
  }

  /**
   * Get orders by payment method (e.g., CREDIT_CARD, BANK_TRANSFER).
   */
  async getOrdersByPaymentMethod(paymentMethod: PaymentMethod): Promise<Order[]> {
    return this.prismaClient.order.findMany({ where: { paymentMethod } });
  }

  /**
   * Get orders by user ID.
   */
  async getOrdersByUser(userId: string): Promise<Order[]> {
    return this.prismaClient.order.findMany({ where: { userId } });
  }
}

export const orderRepository = new OrderRepository();
