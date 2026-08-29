'use client';

import React from 'react';
import { DollarSign, ShoppingBag, Users, Package, ArrowUpRight } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

export default function AdminDashboardPage() {
  const { user } = useSelector((state: RootState) => state.auth);

  // Placeholder Data
  const stats = [
    { title: 'Total Revenue', value: '₹0.00', icon: DollarSign, color: 'bg-green-500' },
    { title: 'Total Orders', value: '0', icon: ShoppingBag, color: 'bg-blue-500' },
    { title: 'Total Customers', value: '0', icon: Users, color: 'bg-purple-500' },
    { title: 'Total Products', value: '0', icon: Package, color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500">Welcome back, {user?.firstName}!</p>
        </div>
        
        <div className="flex gap-2">
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors shadow-sm">
            Add Product
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors shadow-sm">
            View Orders
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
              <div className={`p-4 rounded-lg text-white mr-4 ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Orders Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <h2 className="font-semibold text-gray-900">Recent Orders</h2>
          <button className="text-sm text-blue-600 font-medium flex items-center hover:text-blue-800">
            View All <ArrowUpRight className="w-4 h-4 ml-1" />
          </button>
        </div>
        <div className="p-12 text-center text-gray-500 flex flex-col items-center justify-center">
          <ShoppingBag className="w-12 h-12 text-gray-300 mb-4" />
          <p>No orders yet. They will appear here once customers start buying.</p>
        </div>
      </div>
    </div>
  );
}
