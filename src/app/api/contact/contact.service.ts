import { serverConfig } from '@/server/config';
import { sendEmail } from '@/server/helpers/email.helper';
import { generateRandomPassword } from '@/server/helpers/password-gen.helper';
import { Contact, ContactType, Order, Prisma } from '@prisma/client';
import bcrypt from 'bcrypt';

import { offerService } from '../offer/offer.service';
import { orderService } from '../order/order.service';
import { contactRepository } from './contact.repository';

class ContactService {
  private readonly repository: typeof contactRepository;
  private readonly orderService: typeof orderService;
  private readonly offerService: typeof offerService;

  constructor() {
    this.repository = contactRepository;
    this.offerService = offerService;
    this.orderService = orderService;
  }

  async createContact(data: Prisma.ContactCreateInput): Promise<Contact> {
    const password = generateRandomPassword();
    const hashedPassword = await bcrypt.hash(password, Number(serverConfig.bycrypt_salt_rounds));

    const { contact, user } = await this.repository.createContactAndPartnerAndUser(data, hashedPassword);

    const offer = await this.offerService.getSingleOffer('EarlyUser');
    let order: Order | null = null;

    if (offer) {
      // create the orders
      order = await this.orderService.createOrder({
        currency: offer.currency,
        totalAmount: offer.minAmount,
        email: contact.email,
        user: {
          connect: { id: user.id },
        },
        offer: {
          connect: {
            name: offer.name,
          },
        },
        ownerName: user.name!,
      });
    }

    if (order?.email) {
      sendEmail(
        'amarmandal2073@gmail.com', // Recipient email order.email
        'Login Credential', // Email subject
        `<h1>Login Details!</h1>
         <p><strong>Username:</strong> ${contact.email} <strong>Password:</strong> ${password}</p>
         <p><strong>Order Authentication Link:</strong> <a href="${serverConfig.client_url}:${serverConfig.port}/signin?orderId=${order.orderId}">
         ${serverConfig.client_url}:${serverConfig.port}/signin?orderId=${order.orderId}
         </a></p>
        `
      );
    }

    return contact;
  }

  async getSingleContact(id: string): Promise<Contact | null> {
    return this.repository.getSingleContact(id);
  }

  async updateContact(id: string, data: Contact): Promise<Contact | null> {
    return this.repository.updateContact(id, data);
  }

  async deleteContact(id: string): Promise<Contact | null> {
    return this.repository.deleteContact(id);
  }

  async getContactsByType(contactType: ContactType): Promise<Contact[]> {
    return this.repository.getContactsByType(contactType);
  }
}

export const contactService = new ContactService();
