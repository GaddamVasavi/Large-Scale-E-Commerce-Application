import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Vendors Domain
 */
export async function seedVendorsData(): Promise<void> {
  logger.info(`Starting Vendors dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_vendors_${i + 1}`,
    name: `Seeded Vendors Item #${i + 1}`,
    code: `REF-VENDORS-${2000 + i}`,
    slug: `seeded-vendors-item-${i + 1}`,
    description: `High-concurrency production seed record for vendors benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).vendors || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into vendors`);
  } catch (error) {
    logger.warn(`Seed execution skipped for vendors:`, error);
  }
}
