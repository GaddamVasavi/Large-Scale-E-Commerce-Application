export interface CartItem {
  sku: string;
  price: number;
  quantity: number;
  category: string;
}

export interface PromotionRule {
  code: string;
  discountType: 'percentage' | 'fixed' | 'free_shipping';
  value: number;
  minOrderAmount?: number;
  applicableCategories?: string[];
  stackable: boolean;
}

export interface CustomerLoyaltyTier {
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  discountPercentage: number;
}

export interface PromotionCalculationResult {
  originalSubtotal: number;
  discountAmount: number;
  finalTotal: number;
  appliedCoupons: string[];
  loyaltyDiscountApplied: number;
}

export class PromotionEngineService {
  private static activeCoupons: Map<string, PromotionRule> = new Map([
    ['WELCOME10', { code: 'WELCOME10', discountType: 'percentage', value: 10, minOrderAmount: 5000, stackable: true }],
    ['SUPERDEAL50', { code: 'SUPERDEAL50', discountType: 'fixed', value: 5000, minOrderAmount: 20000, stackable: false }],
    ['ELECTRONICS15', { code: 'ELECTRONICS15', discountType: 'percentage', value: 15, applicableCategories: ['Electronics'], stackable: true }],
  ]);

  private static loyaltyTiers: Record<string, number> = {
    bronze: 0,
    silver: 5,
    gold: 10,
    platinum: 15,
  };

  public static calculateDiscounts(
    items: CartItem[],
    couponCodes: string[],
    loyaltyTier: 'bronze' | 'silver' | 'gold' | 'platinum' = 'bronze'
  ): PromotionCalculationResult {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    let totalDiscount = 0;
    const appliedCoupons: string[] = [];

    // 1. Apply loyalty tier discount
    const loyaltyRate = this.loyaltyTiers[loyaltyTier] || 0;
    const loyaltyDiscount = Math.round((subtotal * loyaltyRate) / 100);
    totalDiscount += loyaltyDiscount;

    // 2. Evaluate coupons
    for (const code of couponCodes) {
      const rule = this.activeCoupons.get(code.toUpperCase());
      if (!rule) continue;

      if (rule.minOrderAmount && subtotal < rule.minOrderAmount) {
        continue;
      }

      let couponDiscount = 0;
      if (rule.discountType === 'percentage') {
        let eligibleAmount = subtotal;
        if (rule.applicableCategories && rule.applicableCategories.length > 0) {
          eligibleAmount = items
            .filter(i => rule.applicableCategories!.includes(i.category))
            .reduce((sum, i) => sum + i.price * i.quantity, 0);
        }
        couponDiscount = Math.round((eligibleAmount * rule.value) / 100);
      } else if (rule.discountType === 'fixed') {
        couponDiscount = rule.value;
      }

      totalDiscount += couponDiscount;
      appliedCoupons.push(rule.code);

      if (!rule.stackable) {
        // Non-stackable rule limits further coupons
        break;
      }
    }

    const finalDiscount = Math.min(subtotal, totalDiscount);
    return {
      originalSubtotal: subtotal,
      discountAmount: finalDiscount,
      finalTotal: subtotal - finalDiscount,
      appliedCoupons,
      loyaltyDiscountApplied: loyaltyDiscount,
    };
  }
}
