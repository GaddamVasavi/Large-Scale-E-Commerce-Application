'use client';

import React, { useState } from 'react';
import { Menu, Search, Bell, User, LogOut, Settings } from 'lucide-react';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { logout } from '@/store/slices/authSlice';
import { useRouter, usePathname } from 'next/navigation';

export default function AdminHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();

  // Simple breadcrumb generator
  const pathSegments = pathname.split('/').filter(Boolean);
  const breadcrumbs = pathSegments.map((segment, index) => {
    const url = `/${pathSegments.slice(0, index + 1).join('/')}`;
    const isLast = index === pathSegments.length - 1;
    const label = segment.charAt(0).toUpperCase() + segment.slice(1);
    return { label, url, isLast };
  });

  const handleLogout = () => {
    dispatch(logout());
    router.push('/login');
  };

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between w-full h-16 px-4 bg-white border-b shadow-sm sm:px-6 md:ml-64 w-[calc(100%-16rem)]">
      <div className="flex items-center gap-4">
        {/* Hamburger for mobile (visible only on md and down) */}
        <button className="p-2 text-gray-500 rounded-md md:hidden hover:bg-gray-100">
          <Menu className="w-6 h-6" />
        </button>

        <div className="hidden sm:block">
          <nav className="flex" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2 text-sm text-gray-500">
              {breadcrumbs.map((crumb, idx) => (
                <li key={idx} className="flex items-center">
                  {idx > 0 && <span className="mx-2 text-gray-400">/</span>}
                  {crumb.isLast ? (
                    <span className="font-medium text-gray-900">{crumb.label}</span>
                  ) : (
                    <Link href={crumb.url} className="hover:text-blue-600">
                      {crumb.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <input
            type="text"
            placeholder="Search..."
            className="w-64 pl-10 pr-4 py-2 text-sm border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
        </div>

        <button className="relative p-2 text-gray-500 rounded-full hover:bg-gray-100">
          <Bell className="w-6 h-6" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="relative">
          <button 
            className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="flex items-center justify-center w-8 h-8 text-sm font-bold text-white bg-blue-600 rounded-full">
              {user?.firstName?.charAt(0) || 'A'}
            </div>
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 w-48 py-2 mt-2 bg-white border rounded shadow-lg">
              <div className="px-4 py-2 border-b">
                <p className="text-sm font-medium text-gray-900">{user?.firstName} {user?.lastName}</p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
              </div>
              <Link 
                href="/admin/profile" 
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                <User className="w-4 h-4" /> Profile
              </Link>
              <Link 
                href="/admin/settings" 
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                <Settings className="w-4 h-4" /> Settings
              </Link>
              <div className="border-t my-1"></div>
              <button 
                onClick={handleLogout}
                className="flex items-center w-full gap-2 px-4 py-2 text-sm text-left text-red-600 hover:bg-gray-100"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
