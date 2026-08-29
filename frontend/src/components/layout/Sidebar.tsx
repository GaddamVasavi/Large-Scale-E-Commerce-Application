'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, Package, MapPin, Heart, Star, Key, Clock } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useSelector((state: RootState) => state.auth);

  const navItems = [
    { name: 'Profile', href: '/profile', icon: User },
    { name: 'Orders', href: '/orders', icon: Package },
    { name: 'Addresses', href: '/addresses', icon: MapPin },
    { name: 'Wishlist', href: '/wishlist', icon: Heart },
    { name: 'Reviews', href: '/reviews', icon: Star },
    { name: 'Change Password', href: '/change-password', icon: Key },
    { name: 'Login History', href: '/login-history', icon: Clock },
  ];

  return (
    <aside className="hidden w-64 bg-white border rounded-lg shadow-sm md:block h-fit">
      <div className="p-6 border-b">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 text-xl font-bold text-blue-600 bg-blue-100 rounded-full">
            {user?.firstName?.charAt(0) || 'U'}
          </div>
          <div>
            <h2 className="font-semibold">{user?.firstName} {user?.lastName}</h2>
            <p className="text-xs text-gray-500">{user?.email}</p>
          </div>
        </div>
      </div>
      <nav className="p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 text-sm rounded-md transition-colors ${
                isActive 
                  ? 'bg-blue-50 text-blue-600 font-medium' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
