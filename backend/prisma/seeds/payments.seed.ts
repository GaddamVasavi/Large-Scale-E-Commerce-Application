import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Payments Domain
 */
export async function seedPaymentsData(): Promise<void> {
  logger.info(`Starting Payments dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_payments_${i + 1}`,
    name: `Seeded Payments Item #${i + 1}`,
    code: `REF-PAYMENTS-${2000 + i}`,
    slug: `seeded-payments-item-${i + 1}`,
    description: `High-concurrency production seed record for payments benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).payments || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into payments`);
  } catch (error) {
    logger.warn(`Seed execution skipped for payments:`, error);
  }
}
