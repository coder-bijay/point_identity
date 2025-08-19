import { prisma } from '@/server/config';
import { excludePassword } from '@/server/shared/utils';
import { User } from '@prisma/client';

class AuthRepository {
  private readonly prismaClient = prisma;

  async createUser(data: User): Promise<Partial<User>> {
    const result = await this.prismaClient.user.create({
      data,
    });

    return excludePassword(result, ['password']);
  }

  async findUserByEmail(email: string): Promise<User | null> {
    return this.prismaClient.user.findUnique({
      where: { email },
    });
  }

  async findUserById(id: string): Promise<User | null> {
    return this.prismaClient.user.findUnique({
      where: { id },
    });
  }

  async updateUserPassword(id: string, newPassword: string): Promise<Partial<User>> {
    const result = await this.prismaClient.user.update({
      where: { id },
      data: { password: newPassword },
    });
    return excludePassword(result, ['password']);
  }
}

export const authRepository = new AuthRepository();
