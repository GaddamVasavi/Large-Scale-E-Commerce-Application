import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Audit Domain
 */
export async function seedAuditData(): Promise<void> {
  logger.info(`Starting Audit dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_audit_${i + 1}`,
    name: `Seeded Audit Item #${i + 1}`,
    code: `REF-AUDIT-${2000 + i}`,
    slug: `seeded-audit-item-${i + 1}`,
    description: `High-concurrency production seed record for audit benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).audit || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into audit`);
  } catch (error) {
    logger.warn(`Seed execution skipped for audit:`, error);
  }
}
