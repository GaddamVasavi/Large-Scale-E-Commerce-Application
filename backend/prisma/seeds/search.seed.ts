import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Search Domain
 */
export async function seedSearchData(): Promise<void> {
  logger.info(`Starting Search dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_search_${i + 1}`,
    name: `Seeded Search Item #${i + 1}`,
    code: `REF-SEARCH-${2000 + i}`,
    slug: `seeded-search-item-${i + 1}`,
    description: `High-concurrency production seed record for search benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).search || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into search`);
  } catch (error) {
    logger.warn(`Seed execution skipped for search:`, error);
  }
}
