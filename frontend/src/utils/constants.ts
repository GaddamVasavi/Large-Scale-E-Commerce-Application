export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const ORDER_STATUSES = [
  { label: 'Pending', value: 'PENDING', color: 'bg-warning-100 text-warning-800' },
  { label: 'Processing', value: 'PROCESSING', color: 'bg-primary-100 text-primary-800' },
  { label: 'Shipped', value: 'SHIPPED', color: 'bg-secondary-100 text-secondary-800' },
  { label: 'Delivered', value: 'DELIVERED', color: 'bg-success-100 text-success-800' },
  { label: 'Cancelled', value: 'CANCELLED', color: 'bg-danger-100 text-danger-800' },
  { label: 'Returned', value: 'RETURNED', color: 'bg-neutral-100 text-neutral-800' },
];

export const PAYMENT_STATUSES = [
  { label: 'Pending', value: 'PENDING' },
  { label: 'Completed', value: 'COMPLETED' },
  { label: 'Failed', value: 'FAILED' },
  { label: 'Refunded', value: 'REFUNDED' },
];

export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
};

export const ITEMS_PER_PAGE = 12;

export const PRODUCT_SORT_OPTIONS = [
  { label: 'Newest', value: 'createdAt:desc' },
  { label: 'Price: Low to High', value: 'price:asc' },
  { label: 'Price: High to Low', value: 'price:desc' },
  { label: 'Top Rated', value: 'avgRating:desc' },
];

export const ADDRESS_LABELS = ['home', 'work', 'other'];

export const ADMIN_NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: 'LayoutDashboard' },
  { label: 'Products', href: '/admin/products', icon: 'Package' },
  { label: 'Orders', href: '/admin/orders', icon: 'ShoppingCart' },
  { label: 'Users', href: '/admin/users', icon: 'Users' },
  { label: 'Settings', href: '/admin/settings', icon: 'Settings' },
];

export const CUSTOMER_NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Categories', href: '/categories' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
