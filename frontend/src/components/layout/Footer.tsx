import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube, CreditCard } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container px-4 py-12 mx-auto">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <Link href="/" className="text-2xl font-bold text-white mb-4 block">
              ECOMM
            </Link>
            <p className="mb-4 text-sm text-gray-400">
              Your one-stop destination for all your shopping needs. Quality products, fast shipping, and exceptional customer service.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/products" className="hover:text-white">Products</Link></li>
              <li><Link href="/categories" className="hover:text-white">Categories</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
              <li><Link href="/shipping" className="hover:text-white">Shipping Information</Link></li>
              <li><Link href="/returns" className="hover:text-white">Returns & Exchanges</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Newsletter</h3>
            <p className="mb-4 text-sm text-gray-400">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <form className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="px-4 py-2 text-sm bg-gray-800 border border-gray-700 rounded focus:outline-none focus:border-blue-500 text-white"
                required
              />
              <button 
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container flex flex-col items-center justify-between px-4 py-6 mx-auto text-sm text-gray-400 md:flex-row gap-4">
          <p>&copy; {new Date().getFullYear()} ECOMM. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="sr-only">Payment methods</span>
            <div className="flex gap-2">
              <CreditCard className="w-8 h-6 p-1 border border-gray-700 rounded bg-gray-800" />
              {/* Add more payment icons as needed */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
