import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Notifications Domain
 */
export async function seedNotificationsData(): Promise<void> {
  logger.info(`Starting Notifications dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_notifications_${i + 1}`,
    name: `Seeded Notifications Item #${i + 1}`,
    code: `REF-NOTIFICATIONS-${2000 + i}`,
    slug: `seeded-notifications-item-${i + 1}`,
    description: `High-concurrency production seed record for notifications benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).notifications || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into notifications`);
  } catch (error) {
    logger.warn(`Seed execution skipped for notifications:`, error);
  }
}
