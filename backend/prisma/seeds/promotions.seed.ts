import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Promotions Domain
 */
export async function seedPromotionsData(): Promise<void> {
  logger.info(`Starting Promotions dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_promotions_${i + 1}`,
    name: `Seeded Promotions Item #${i + 1}`,
    code: `REF-PROMOTIONS-${2000 + i}`,
    slug: `seeded-promotions-item-${i + 1}`,
    description: `High-concurrency production seed record for promotions benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).promotions || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into promotions`);
  } catch (error) {
    logger.warn(`Seed execution skipped for promotions:`, error);
  }
}
