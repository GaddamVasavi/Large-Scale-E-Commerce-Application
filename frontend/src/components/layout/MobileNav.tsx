'use client';

import React from 'react';
import Link from 'next/link';
import { X, Home, Grid, Heart, ShoppingCart, User, Package, MapPin, LogIn, UserPlus } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/50" onClick={onClose} />
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between p-4 border-b">
          <span className="text-xl font-bold text-blue-600">ECOMM</span>
          <button onClick={onClose} className="p-2 text-gray-500 rounded-md hover:bg-gray-100">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto h-full pb-20">
          <div className="space-y-1">
            <Link href="/" onClick={onClose} className="flex items-center gap-3 px-3 py-2 text-base font-medium text-gray-900 rounded-md hover:bg-gray-50">
              <Home className="w-5 h-5 text-gray-500" /> Home
            </Link>
            <Link href="/products" onClick={onClose} className="flex items-center gap-3 px-3 py-2 text-base font-medium text-gray-900 rounded-md hover:bg-gray-50">
              <Grid className="w-5 h-5 text-gray-500" /> Products
            </Link>
            <Link href="/categories" onClick={onClose} className="flex items-center gap-3 px-3 py-2 text-base font-medium text-gray-900 rounded-md hover:bg-gray-50">
              <Grid className="w-5 h-5 text-gray-500" /> Categories
            </Link>
            <Link href="/cart" onClick={onClose} className="flex items-center gap-3 px-3 py-2 text-base font-medium text-gray-900 rounded-md hover:bg-gray-50">
              <ShoppingCart className="w-5 h-5 text-gray-500" /> Cart
            </Link>
            <Link href="/wishlist" onClick={onClose} className="flex items-center gap-3 px-3 py-2 text-base font-medium text-gray-900 rounded-md hover:bg-gray-50">
              <Heart className="w-5 h-5 text-gray-500" /> Wishlist
            </Link>
          </div>

          <div className="mt-8 border-t pt-4">
            <h3 className="px-3 text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
              {isAuthenticated ? 'My Account' : 'Account'}
            </h3>
            <div className="space-y-1">
              {isAuthenticated ? (
                <>
                  <Link href="/profile" onClick={onClose} className="flex items-center gap-3 px-3 py-2 text-base font-medium text-gray-900 rounded-md hover:bg-gray-50">
                    <User className="w-5 h-5 text-gray-500" /> Profile
                  </Link>
                  <Link href="/orders" onClick={onClose} className="flex items-center gap-3 px-3 py-2 text-base font-medium text-gray-900 rounded-md hover:bg-gray-50">
                    <Package className="w-5 h-5 text-gray-500" /> Orders
                  </Link>
                  <Link href="/addresses" onClick={onClose} className="flex items-center gap-3 px-3 py-2 text-base font-medium text-gray-900 rounded-md hover:bg-gray-50">
                    <MapPin className="w-5 h-5 text-gray-500" /> Addresses
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={onClose} className="flex items-center gap-3 px-3 py-2 text-base font-medium text-gray-900 rounded-md hover:bg-gray-50">
                    <LogIn className="w-5 h-5 text-gray-500" /> Login
                  </Link>
                  <Link href="/register" onClick={onClose} className="flex items-center gap-3 px-3 py-2 text-base font-medium text-gray-900 rounded-md hover:bg-gray-50">
                    <UserPlus className="w-5 h-5 text-gray-500" /> Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
