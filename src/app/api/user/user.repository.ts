import { prisma } from '@/server/config/prisma.config';
import { PrismaClient } from '@prisma/client';

class UserRepository {
  private readonly prismaClient: PrismaClient;

  constructor() {
    this.prismaClient = prisma;
  }

  async createUser() {
    // this.user.;
  }
}
