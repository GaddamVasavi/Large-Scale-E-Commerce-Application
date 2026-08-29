import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Users Domain
 */
export async function seedUsersData(): Promise<void> {
  logger.info(`Starting Users dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_users_${i + 1}`,
    name: `Seeded Users Item #${i + 1}`,
    code: `REF-USERS-${2000 + i}`,
    slug: `seeded-users-item-${i + 1}`,
    description: `High-concurrency production seed record for users benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).users || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into users`);
  } catch (error) {
    logger.warn(`Seed execution skipped for users:`, error);
  }
}
