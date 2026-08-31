import { PaymentOrchestrator, PaymentIntentRequest } from '../services/paymentOrchestrator';
import { InventoryReservationService } from '../services/inventoryReservationService';
import { SearchIndexingService } from '../services/searchIndexingService';
import { PromotionEngineService } from '../services/promotionEngineService';

describe('Enterprise E-Commerce Checkout & Core Pipelines', () => {
  describe('PaymentOrchestrator', () => {
    it('should process payment and maintain idempotency', async () => {
      const request: PaymentIntentRequest = {
        idempotencyKey: 'idemp-checkout-991',
        orderId: 'order-101',
        customerId: 'cust-55',
        amount: 4999,
        currency: 'USD',
        gateway: 'stripe',
      };

      const res1 = await PaymentOrchestrator.processPayment(request);
      expect(res1.status).toBe('captured');
      expect(res1.transactionId).toBeDefined();

      // Second call with same idempotency key must return exact same transaction
      const res2 = await PaymentOrchestrator.processPayment(request);
      expect(res2.transactionId).toBe(res1.transactionId);
    });
  });

  describe('InventoryReservationService', () => {
    it('should reserve and commit stock correctly', () => {
      const initialStock = InventoryReservationService.getAvailableStock('SKU-LAPTOP-PRO');
      const reservation = InventoryReservationService.reserveStock('cart-1', 'SKU-LAPTOP-PRO', 2);
      expect(reservation.status).toBe('reserved');
      expect(InventoryReservationService.getAvailableStock('SKU-LAPTOP-PRO')).toBe(initialStock - 2);

      const committed = InventoryReservationService.commitReservation(reservation.reservationId);
      expect(committed.status).toBe('committed');
    });
  });

  describe('SearchIndexingService', () => {
    it('should filter items by category and compute facets', () => {
      const result = SearchIndexingService.search({ category: 'Electronics' });
      expect(result.items.length).toBeGreaterThan(0);
      expect(result.facets.categories['Electronics']).toBeDefined();
    });
  });

  describe('PromotionEngineService', () => {
    it('should compute coupon discounts and loyalty tier savings', () => {
      const items = [
        { sku: 'SKU-PHONE-ULTRA', price: 100000, quantity: 1, category: 'Electronics' },
      ];
      const result = PromotionEngineService.calculateDiscounts(items, ['WELCOME10'], 'gold');
      expect(result.loyaltyDiscountApplied).toBe(10000); // 10% gold loyalty
      expect(result.appliedCoupons).toContain('WELCOME10');
      expect(result.finalTotal).toBeLessThan(result.originalSubtotal);
    });
  });
});
