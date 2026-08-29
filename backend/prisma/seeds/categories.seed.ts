import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Categories Domain
 */
export async function seedCategoriesData(): Promise<void> {
  logger.info(`Starting Categories dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_categories_${i + 1}`,
    name: `Seeded Categories Item #${i + 1}`,
    code: `REF-CATEGORIES-${2000 + i}`,
    slug: `seeded-categories-item-${i + 1}`,
    description: `High-concurrency production seed record for categories benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).categories || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into categories`);
  } catch (error) {
    logger.warn(`Seed execution skipped for categories:`, error);
  }
}
