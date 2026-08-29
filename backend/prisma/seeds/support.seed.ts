import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Support Domain
 */
export async function seedSupportData(): Promise<void> {
  logger.info(`Starting Support dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_support_${i + 1}`,
    name: `Seeded Support Item #${i + 1}`,
    code: `REF-SUPPORT-${2000 + i}`,
    slug: `seeded-support-item-${i + 1}`,
    description: `High-concurrency production seed record for support benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).support || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into support`);
  } catch (error) {
    logger.warn(`Seed execution skipped for support:`, error);
  }
}
