export const SEED_CATEGORIES = [
  { id: 'cat_electronics', name: 'Electronics & Gadgets', slug: 'electronics', description: 'Smartphones, laptops, smart accessories, and gaming hardware' },
  { id: 'cat_fashion', name: 'Fashion & Apparel', slug: 'fashion', description: 'Menswear, womenswear, activewear, footwear, and luxury watches' },
  { id: 'cat_home', name: 'Home & Kitchen', slug: 'home-kitchen', description: 'Furniture, kitchen appliances, smart home automation, and decor' },
  { id: 'cat_beauty', name: 'Beauty & Personal Care', slug: 'beauty-personal-care', description: 'Skincare, organic cosmetics, fragrances, and wellness products' },
  { id: 'cat_sports', name: 'Sports & Outdoors', slug: 'sports-outdoors', description: 'Fitness equipment, camping gear, bicycles, and athletic shoes' },
  { id: 'cat_books', name: 'Books & Media', slug: 'books-media', description: 'Bestsellers, audiobooks, educational textbooks, and collectibles' }
];

export const SEED_PRODUCTS = Array.from({ length: 50 }, (_, i) => ({
  id: `prod_${i + 1}`,
  name: `Enterprise Product Premium Series ${i + 1}`,
  slug: `enterprise-product-premium-series-${i + 1}`,
  sku: `SKU-PRM-${1000 + i}`,
  shortDescription: `High quality enterprise grade product #${i + 1} with industry-leading warranty and performance.`,
  description: `Experience uncompromising quality with our Premium Series product. Built from sustainable aerospace-grade materials, precision-engineered for maximum reliability, and backed by our lifetime support commitment. Features intelligent connectivity, seamless multi-device sync, and energy-efficient architecture.`,
  basePrice: Number((49.99 + (i * 15.5)).toFixed(2)),
  comparePrice: Number((79.99 + (i * 15.5)).toFixed(2)),
  costPrice: Number((25.00 + (i * 8.0)).toFixed(2)),
  ratingAverage: Number((4.2 + ((i % 8) * 0.1)).toFixed(1)),
  ratingCount: 15 + (i * 7),
  salesCount: 120 + (i * 34),
  viewCount: 1500 + (i * 120),
}));

export const SEED_ROLES = ['CUSTOMER', 'SELLER', 'ADMIN', 'SUPER_ADMIN'];
