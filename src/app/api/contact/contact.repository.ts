import { prisma } from '@/server/config/prisma.config';
import { Contact, ContactType, Partner, Prisma, User, UserRole } from '@prisma/client';

class ContactRepository {
  private readonly prismaClient: typeof prisma;

  constructor() {
    this.prismaClient = prisma;
  }

  async createContactAndPartnerAndUser(
    contactData: Prisma.ContactCreateInput,
    password: string
  ): Promise<{ contact: Contact; partner: Partner; user: User }> {
    return this.prismaClient.$transaction(async (tx) => {
      // Step 1: Create Contact
      const contact = await tx.contact.create({
        data: contactData,
      });

      const { firstName, lastName, email, comment } = contact;

      // Step 2: Create Partner
      const partner = await tx.partner.create({
        data: {
          firstName,
          lastName,
          email,
          comment,
        },
      });

      // Step 3: Create User
      const user = await tx.user.create({
        data: {
          firstName,
          lastName,
          email,
          password,
          name: `${firstName} ${lastName}`,
          role: UserRole.CLIENT_OWNER,
          partnerId: partner.partnerId,
        },
      });

      return { contact, partner, user };
    });
  }

  async getContacts(
    where: Prisma.ContactWhereInput,
    skip?: number,
    take?: number,
    orderBy?: Prisma.ContactOrderByWithRelationInput
  ): Promise<Contact[]> {
    return this.prismaClient.contact.findMany({
      where,
      skip,
      take,
      orderBy,
    });
  }

  async countContacts(where: Prisma.ContactWhereInput): Promise<number> {
    return this.prismaClient.contact.count({ where });
  }

  async getSingleContact(id: string): Promise<Contact | null> {
    return this.prismaClient.contact.findUnique({ where: { contactId: id } });
  }

  async updateContact(id: string, data: Prisma.ContactUpdateInput): Promise<Contact | null> {
    return this.prismaClient.contact.update({ where: { contactId: id }, data });
  }

  async deleteContact(id: string): Promise<Contact | null> {
    return this.prismaClient.contact.delete({ where: { contactId: id } });
  }

  async getContactsByType(contactType: ContactType): Promise<Contact[]> {
    return this.prismaClient.contact.findMany({ where: { contactType } });
  }
}

export const contactRepository = new ContactRepository();
