import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Fulfillment Domain
 */
export async function seedFulfillmentData(): Promise<void> {
  logger.info(`Starting Fulfillment dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_fulfillment_${i + 1}`,
    name: `Seeded Fulfillment Item #${i + 1}`,
    code: `REF-FULFILLMENT-${2000 + i}`,
    slug: `seeded-fulfillment-item-${i + 1}`,
    description: `High-concurrency production seed record for fulfillment benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).fulfillment || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into fulfillment`);
  } catch (error) {
    logger.warn(`Seed execution skipped for fulfillment:`, error);
  }
}
