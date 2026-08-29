export const generateSKU = (category: string, brand: string, id: number): string => {
  const catCode = category.substring(0, 3).toUpperCase();
  const brandCode = brand.substring(0, 3).toUpperCase();
  const paddedId = id.toString().padStart(5, '0');
  return `${catCode}-${brandCode}-${paddedId}`;
};

export const generateOrderNumber = (): string => {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.floor(1000 + Math.random() * 9000);
  return `ORD-${date}-${random}`;
};

export const generateInvoiceNumber = (): string => {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.floor(1000 + Math.random() * 9000);
  return `INV-${date}-${random}`;
};

export const slugify = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')        // Replace spaces with -
    .replace(/[^\w-]+/g, '')     // Remove all non-word chars
    .replace(/--+/g, '-');       // Replace multiple - with single -
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const calculateTax = (amount: number, taxRate: number): number => {
  return Number(((amount * taxRate) / 100).toFixed(2));
};

export const calculateDiscount = (price: number, discountPrice: number): number => {
  if (price <= 0 || discountPrice >= price) return 0;
  const discount = ((price - discountPrice) / price) * 100;
  return Number(discount.toFixed(2));
};

export const isValidEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const sanitizeOutput = (user: any): any => {
  if (!user) return user;
  const sanitized = { ...user };
  delete sanitized.password;
  delete sanitized.refreshToken;
  return sanitized;
};
