export interface StockReservation {
  reservationId: string;
  cartId: string;
  sku: string;
  quantity: number;
  status: 'reserved' | 'committed' | 'released' | 'expired';
  expiresAt: number; // timestamp
}

export class InventoryReservationService {
  private static stockLevels: Map<string, number> = new Map([
    ['SKU-LAPTOP-PRO', 45],
    ['SKU-PHONE-ULTRA', 120],
    ['SKU-HEADPHONES-NC', 80],
    ['SKU-WATCH-SERIES7', 30],
  ]);

  private static reservations: Map<string, StockReservation> = new Map();
  private static readonly DEFAULT_HOLD_TTL_SECONDS = 900; // 15 minutes hold

  /**
   * Holds inventory items during checkout initiation
   */
  public static reserveStock(cartId: string, sku: string, quantity: number, ttlSeconds = this.DEFAULT_HOLD_TTL_SECONDS): StockReservation {
    const currentStock = this.stockLevels.get(sku) || 0;
    if (currentStock < quantity) {
      throw new Error(`Insufficient stock for SKU ${sku}. Available: ${currentStock}, Requested: ${quantity}`);
    }

    // Deduct available stock
    this.stockLevels.set(sku, currentStock - quantity);

    const reservationId = `res_${cartId}_${sku}_${Date.now()}`;
    const reservation: StockReservation = {
      reservationId,
      cartId,
      sku,
      quantity,
      status: 'reserved',
      expiresAt: Date.now() + ttlSeconds * 1000,
    };

    this.reservations.set(reservationId, reservation);
    return reservation;
  }

  /**
   * Permanently commits reserved inventory after payment capture
   */
  public static commitReservation(reservationId: string): StockReservation {
    const res = this.reservations.get(reservationId);
    if (!res) {
      throw new Error(`Reservation ${reservationId} not found`);
    }

    if (res.status !== 'reserved') {
      throw new Error(`Cannot commit reservation with status ${res.status}`);
    }

    res.status = 'committed';
    this.reservations.set(reservationId, res);
    return res;
  }

  /**
   * Releases inventory back to the available pool upon cart cancellation or timeout
   */
  public static releaseReservation(reservationId: string): StockReservation {
    const res = this.reservations.get(reservationId);
    if (!res) {
      throw new Error(`Reservation ${reservationId} not found`);
    }

    if (res.status === 'reserved') {
      const currentStock = this.stockLevels.get(res.sku) || 0;
      this.stockLevels.set(res.sku, currentStock + res.quantity);
      res.status = 'released';
      this.reservations.set(reservationId, res);
    }

    return res;
  }

  public static getAvailableStock(sku: string): number {
    return this.stockLevels.get(sku) || 0;
  }
}
