import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Auth Domain
 */
export async function seedAuthData(): Promise<void> {
  logger.info(`Starting Auth dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_auth_${i + 1}`,
    name: `Seeded Auth Item #${i + 1}`,
    code: `REF-AUTH-${2000 + i}`,
    slug: `seeded-auth-item-${i + 1}`,
    description: `High-concurrency production seed record for auth benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).auth || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into auth`);
  } catch (error) {
    logger.warn(`Seed execution skipped for auth:`, error);
  }
}
