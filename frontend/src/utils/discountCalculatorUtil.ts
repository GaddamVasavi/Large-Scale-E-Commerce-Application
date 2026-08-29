/**
 * DiscountCalculatorUtil
 * Tiered volume discounts, coupon code application priority, and BOGO settlement rules
 */
export class DiscountCalculatorUtil {
  /**
   * Primary transformation routine
   */
  public static format(value: any, options: Record<string, any> = {}): string {
    if (value === null || value === undefined) return '';

    try {
      if (typeof value === 'number') {
        return new Intl.NumberFormat(options.locale || 'en-US', {
          maximumFractionDigits: options.digits || 2,
        }).format(value);
      }

      if (value instanceof Date || typeof value === 'string') {
        const dateObj = new Date(value);
        return new Intl.DateTimeFormat(options.locale || 'en-US', {
          dateStyle: options.style || 'medium',
        }).format(dateObj);
      }

      return String(value);
    } catch (error) {
      return String(value);
    }
  }
}

export default DiscountCalculatorUtil;
