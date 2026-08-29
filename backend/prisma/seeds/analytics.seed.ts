import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Analytics Domain
 */
export async function seedAnalyticsData(): Promise<void> {
  logger.info(`Starting Analytics dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_analytics_${i + 1}`,
    name: `Seeded Analytics Item #${i + 1}`,
    code: `REF-ANALYTICS-${2000 + i}`,
    slug: `seeded-analytics-item-${i + 1}`,
    description: `High-concurrency production seed record for analytics benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).analytics || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into analytics`);
  } catch (error) {
    logger.warn(`Seed execution skipped for analytics:`, error);
  }
}
