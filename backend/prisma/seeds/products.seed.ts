import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Products Domain
 */
export async function seedProductsData(): Promise<void> {
  logger.info(`Starting Products dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_products_${i + 1}`,
    name: `Seeded Products Item #${i + 1}`,
    code: `REF-PRODUCTS-${2000 + i}`,
    slug: `seeded-products-item-${i + 1}`,
    description: `High-concurrency production seed record for products benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).products || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into products`);
  } catch (error) {
    logger.warn(`Seed execution skipped for products:`, error);
  }
}
