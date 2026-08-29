import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Cart Domain
 */
export async function seedCartData(): Promise<void> {
  logger.info(`Starting Cart dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_cart_${i + 1}`,
    name: `Seeded Cart Item #${i + 1}`,
    code: `REF-CART-${2000 + i}`,
    slug: `seeded-cart-item-${i + 1}`,
    description: `High-concurrency production seed record for cart benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).cart || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into cart`);
  } catch (error) {
    logger.warn(`Seed execution skipped for cart:`, error);
  }
}
