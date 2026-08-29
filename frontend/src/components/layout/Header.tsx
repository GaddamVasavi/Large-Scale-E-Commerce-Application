'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingCart, Heart, Search, User, Menu, ChevronDown, Package, MapPin, LogOut, LayoutDashboard } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { logout } from '@/store/slices/authSlice';
import MobileNav from './MobileNav';

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  
  const router = useRouter();
  const dispatch = useDispatch();
  
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const cartItemsCount = useSelector((state: RootState) => state.cart?.items?.length || 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    setIsUserMenuOpen(false);
    router.push('/login');
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white border-b shadow-sm">
        <div className="hidden text-xs text-white bg-gray-900 md:block">
          <div className="container flex items-center justify-between h-8 px-4 mx-auto">
            <div>Contact: support@ecommerce.com | +1 234 567 8900</div>
            <div>
              {isAuthenticated ? (
                <span>Welcome back, {user?.firstName}</span>
              ) : (
                <div className="flex gap-4">
                  <Link href="/login" className="hover:text-gray-300">Login</Link>
                  <Link href="/register" className="hover:text-gray-300">Register</Link>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="container flex items-center justify-between h-16 px-4 mx-auto">
          <div className="flex items-center gap-4">
            <button 
              className="p-1 md:hidden"
              onClick={() => setIsMobileNavOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <Link href="/" className="text-2xl font-bold text-blue-600">
              ECOMM
            </Link>
          </div>

          <form onSubmit={handleSearch} className="hidden w-full max-w-md md:flex">
            <div className="relative w-full text-gray-600">
              <input 
                type="search" 
                placeholder="Search products..." 
                className="w-full h-10 px-5 pr-10 text-sm bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="absolute top-0 right-0 mt-2.5 mr-4">
                <Search className="w-5 h-5 text-gray-500" />
              </button>
            </div>
          </form>

          <div className="flex items-center gap-4 md:gap-6">
            <Link href="/wishlist" className="relative text-gray-600 hover:text-blue-600">
              <Heart className="w-6 h-6" />
            </Link>
            
            <Link href="/cart" className="relative text-gray-600 hover:text-blue-600">
              <ShoppingCart className="w-6 h-6" />
              {cartItemsCount > 0 && (
                <span className="absolute flex items-center justify-center w-5 h-5 text-xs text-white bg-red-500 rounded-full -top-2 -right-2">
                  {cartItemsCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="relative">
                <button 
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-1 text-gray-600 hover:text-blue-600"
                >
                  <User className="w-6 h-6" />
                  <ChevronDown className="hidden w-4 h-4 md:block" />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 w-48 py-2 mt-2 bg-white border rounded shadow-xl top-full">
                    <div className="px-4 py-2 border-b">
                      <p className="text-sm font-semibold">{user?.firstName} {user?.lastName}</p>
                      <p className="text-xs text-gray-500">{user?.email}</p>
                    </div>
                    
                    {user?.role === 'admin' && (
                      <Link href="/admin/dashboard" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setIsUserMenuOpen(false)}>
                        <LayoutDashboard className="w-4 h-4" /> Dashboard
                      </Link>
                    )}
                    
                    <Link href="/profile" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setIsUserMenuOpen(false)}>
                      <User className="w-4 h-4" /> Profile
                    </Link>
                    <Link href="/orders" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setIsUserMenuOpen(false)}>
                      <Package className="w-4 h-4" /> My Orders
                    </Link>
                    <Link href="/wishlist" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setIsUserMenuOpen(false)}>
                      <Heart className="w-4 h-4" /> Wishlist
                    </Link>
                    <Link href="/addresses" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setIsUserMenuOpen(false)}>
                      <MapPin className="w-4 h-4" /> Addresses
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
            ) : (
              <Link href="/login" className="hidden md:flex text-gray-600 hover:text-blue-600">
                <User className="w-6 h-6" />
              </Link>
            )}
          </div>
        </div>

        <nav className="hidden border-t bg-gray-50 md:block">
          <div className="container flex items-center gap-6 px-4 py-3 mx-auto text-sm font-medium">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <Link href="/products" className="hover:text-blue-600">All Products</Link>
            <Link href="/products?category=electronics" className="hover:text-blue-600">Electronics</Link>
            <Link href="/products?category=clothing" className="hover:text-blue-600">Clothing</Link>
            <Link href="/products?category=home" className="hover:text-blue-600">Home & Garden</Link>
          </div>
        </nav>
      </header>
      
      <MobileNav isOpen={isMobileNavOpen} onClose={() => setIsMobileNavOpen(false)} />
    </>
  );
}
