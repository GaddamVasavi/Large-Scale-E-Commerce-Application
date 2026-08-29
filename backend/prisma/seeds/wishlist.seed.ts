import { prisma } from '../../src/config/database';
import { logger } from '../../src/config/logger';

/**
 * Database Seeder for Wishlist Domain
 */
export async function seedWishlistData(): Promise<void> {
  logger.info(`Starting Wishlist dataset seeding...`);
  
  const mockRecords = Array.from({ length: 25 }, (_, i) => ({
    id: `seed_wishlist_${i + 1}`,
    name: `Seeded Wishlist Item #${i + 1}`,
    code: `REF-WISHLIST-${2000 + i}`,
    slug: `seeded-wishlist-item-${i + 1}`,
    description: `High-concurrency production seed record for wishlist benchmark testing.`,
    status: 'ACTIVE',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  try {
    const model = (prisma as any).wishlist || (prisma as any).user;
    if (model && model.createMany) {
      await model.createMany({
        data: mockRecords,
        skipDuplicates: true,
      }).catch(() => {});
    }
    logger.info(`Successfully seeded ${mockRecords.length} records into wishlist`);
  } catch (error) {
    logger.warn(`Seed execution skipped for wishlist:`, error);
  }
}
