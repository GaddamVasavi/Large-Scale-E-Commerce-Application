'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, Package, Grid, Tag, Archive, 
  ShoppingCart, CreditCard, RefreshCw, Undo,
  Ticket, Star, Users, Shield, BarChart, Settings, LogOut
} from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { logout } from '@/store/slices/authSlice';
import { useRouter } from 'next/navigation';

export default function AdminSidebar() {
  const pathname = usePathname();
  const dispatch = useDispatch();
  const router = useRouter();
  const { user } = useSelector((state: RootState) => state.auth);

  const sections = [
    {
      title: 'Main',
      items: [
        { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
      ]
    },
    {
      title: 'Catalog',
      items: [
        { name: 'Products', href: '/admin/products', icon: Package },
        { name: 'Categories', href: '/admin/categories', icon: Grid },
        { name: 'Brands', href: '/admin/brands', icon: Tag },
        { name: 'Inventory', href: '/admin/inventory', icon: Archive },
      ]
    },
    {
      title: 'Sales',
      items: [
        { name: 'Orders', href: '/admin/orders', icon: ShoppingCart },
        { name: 'Payments', href: '/admin/payments', icon: CreditCard },
        { name: 'Returns', href: '/admin/returns', icon: Undo },
        { name: 'Refunds', href: '/admin/refunds', icon: RefreshCw },
      ]
    },
    {
      title: 'Marketing',
      items: [
        { name: 'Coupons', href: '/admin/coupons', icon: Ticket },
        { name: 'Reviews', href: '/admin/reviews', icon: Star },
      ]
    },
    {
      title: 'Users',
      items: [
        { name: 'Customers', href: '/admin/customers', icon: Users },
        { name: 'Admins', href: '/admin/admins', icon: Shield },
      ]
    },
    {
      title: 'Reports',
      items: [
        { name: 'Analytics', href: '/admin/analytics', icon: BarChart },
      ]
    },
  ];

  const handleLogout = () => {
    dispatch(logout());
    router.push('/login');
  };

  return (
    <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white flex flex-col hidden md:flex h-screen">
      <div className="flex items-center justify-center h-16 border-b border-gray-800">
        <Link href="/admin/dashboard" className="text-2xl font-bold text-white">
          ECOMM Admin
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-4 scrollbar-thin scrollbar-thumb-gray-700">
        {sections.map((section, idx) => (
          <div key={idx} className="mb-6">
            <h3 className="px-6 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              {section.title}
            </h3>
            <ul className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 px-6 py-2.5 text-sm transition-colors ${
                        isActive 
                          ? 'bg-gray-800 text-white border-l-4 border-blue-500' 
                          : 'text-gray-300 hover:bg-gray-800 hover:text-white border-l-4 border-transparent'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        
        <div className="mb-6">
          <ul className="space-y-1">
            <li>
              <Link
                href="/admin/settings"
                className={`flex items-center gap-3 px-6 py-2.5 text-sm transition-colors ${
                  pathname === '/admin/settings'
                    ? 'bg-gray-800 text-white border-l-4 border-blue-500' 
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white border-l-4 border-transparent'
                }`}
              >
                <Settings className="w-5 h-5" />
                Settings
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
            {user?.firstName?.charAt(0) || 'A'}
          </div>
          <div>
            <p className="text-sm font-medium text-white">{user?.firstName} {user?.lastName}</p>
            <p className="text-xs text-gray-400 truncate max-w-[120px]">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center justify-center w-full gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-800 rounded-md hover:bg-red-600 transition-colors"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>
    </aside>
  );
}
