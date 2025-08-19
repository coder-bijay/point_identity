const { PrismaClient, OfferType } = require('@prisma/client');

const prisma = new PrismaClient({ errorFormat: 'minimal' });

const offers = [
  {
    name: 'EarlyUser',
    offerType: OfferType.PRE_SALES,
    minAmount: 2500.0,
    currency: 'EUR',
  },
  {
    name: 'StrategicPartner',
    offerType: OfferType.PRE_SALES,
    minAmount: 20000.0,
    currency: 'EUR',
  },
  {
    name: 'ProfessionalInvestor',
    offerType: OfferType.PRE_SALES,
    minAmount: 20000.0,
    currency: 'EUR',
  },
  {
    name: 'IndividualInvestor',
    offerType: OfferType.PRE_SALES,
    minAmount: 1000.0,
    currency: 'EUR',
  },
];

async function seedOffers() {
  try {
    console.log('Seeding offers...');

    // Insert offers into the database
    for (const offer of offers) {
      await prisma.offer.create({
        data: offer,
      });
    }

    console.log('Offers seeded successfully!');
  } catch (error) {
    console.error('Error seeding offers:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Run the seed function
seedOffers();
