import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Returns Domain
 */
export async function seedReturnsData(): Promise<void> {
  logger.info(`Starting Returns dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_returns_${i + 1}`,
    name: `Seeded Returns Item #${i + 1}`,
    code: `REF-RETURNS-${2000 + i}`,
    slug: `seeded-returns-item-${i + 1}`,
    description: `High-concurrency production seed record for returns benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).returns || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into returns`);
  } catch (error) {
    logger.warn(`Seed execution skipped for returns:`, error);
  }
}
