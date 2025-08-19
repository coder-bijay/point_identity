import { Order, Prisma } from '@prisma/client';

import { orderRepository } from './order.repository';

class OrderService {
  private readonly repository = orderRepository;

  async createOrder(data: Prisma.OrderCreateInput): Promise<Order | null> {
    return this.repository.createOrder(data);
  }

  async updateOrder(orderId: string, data: Prisma.OrderUncheckedUpdateInput): Promise<Order | null> {
    return this.repository.updateOrder(orderId, data);
  }

  async getSingleOrder(orderId: string): Promise<Order | null> {
    return this.repository.getSingleOrder(orderId);
  }
}

export const orderService = new OrderService();
