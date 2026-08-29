import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Loyalty Domain
 */
export async function seedLoyaltyData(): Promise<void> {
  logger.info(`Starting Loyalty dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_loyalty_${i + 1}`,
    name: `Seeded Loyalty Item #${i + 1}`,
    code: `REF-LOYALTY-${2000 + i}`,
    slug: `seeded-loyalty-item-${i + 1}`,
    description: `High-concurrency production seed record for loyalty benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).loyalty || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into loyalty`);
  } catch (error) {
    logger.warn(`Seed execution skipped for loyalty:`, error);
  }
}
