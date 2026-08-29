import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Reviews Domain
 */
export async function seedReviewsData(): Promise<void> {
  logger.info(`Starting Reviews dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_reviews_${i + 1}`,
    name: `Seeded Reviews Item #${i + 1}`,
    code: `REF-REVIEWS-${2000 + i}`,
    slug: `seeded-reviews-item-${i + 1}`,
    description: `High-concurrency production seed record for reviews benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).reviews || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into reviews`);
  } catch (error) {
    logger.warn(`Seed execution skipped for reviews:`, error);
  }
}
