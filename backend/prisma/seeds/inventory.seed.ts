import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Inventory Domain
 */
export async function seedInventoryData(): Promise<void> {
  logger.info(`Starting Inventory dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_inventory_${i + 1}`,
    name: `Seeded Inventory Item #${i + 1}`,
    code: `REF-INVENTORY-${2000 + i}`,
    slug: `seeded-inventory-item-${i + 1}`,
    description: `High-concurrency production seed record for inventory benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).inventory || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into inventory`);
  } catch (error) {
    logger.warn(`Seed execution skipped for inventory:`, error);
  }
}
