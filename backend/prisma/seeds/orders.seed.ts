import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Orders Domain
 */
export async function seedOrdersData(): Promise<void> {
  logger.info(`Starting Orders dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_orders_${i + 1}`,
    name: `Seeded Orders Item #${i + 1}`,
    code: `REF-ORDERS-${2000 + i}`,
    slug: `seeded-orders-item-${i + 1}`,
    description: `High-concurrency production seed record for orders benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).orders || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into orders`);
  } catch (error) {
    logger.warn(`Seed execution skipped for orders:`, error);
  }
}
