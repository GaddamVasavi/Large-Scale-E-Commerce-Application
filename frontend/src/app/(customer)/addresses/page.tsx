'use client';

import React, { useState } from 'react';
import { Plus, Edit2, Trash2, MapPin, Star } from 'lucide-react';
import toast from 'react-hot-toast';

// Dummy implementation for UI structure since specific API hooks aren't provided for address yet
const dummyAddresses = [
  { id: 1, label: 'Home', street: '123 Main St, Apt 4B', city: 'New York', state: 'NY', zipCode: '10001', country: 'USA', phone: '+1 234-567-8900', isDefault: true },
  { id: 2, label: 'Work', street: '456 Business Blvd, Suite 200', city: 'San Francisco', state: 'CA', zipCode: '94105', country: 'USA', phone: '+1 987-654-3210', isDefault: false },
];

export default function AddressesPage() {
  const [addresses, setAddresses] = useState(dummyAddresses);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this address?')) {
      setAddresses(addresses.filter(a => a.id !== id));
      toast.success('Address deleted');
    }
  };

  const handleSetDefault = (id: number) => {
    setAddresses(addresses.map(a => ({
      ...a,
      isDefault: a.id === id
    })));
    toast.success('Default address updated');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">My Addresses</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" /> Add New Address
        </button>
      </div>

      {addresses.length === 0 ? (
        <div className="p-12 text-center bg-white border rounded-lg shadow-sm">
          <MapPin className="w-12 h-12 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No addresses found</h3>
          <p className="mt-1 text-gray-500">You haven't saved any addresses yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {addresses.map((address) => (
            <div key={address.id} className={`p-6 bg-white border rounded-lg shadow-sm relative ${address.isDefault ? 'border-blue-500 ring-1 ring-blue-500' : ''}`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {address.label}
                  </span>
                  {address.isDefault && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      Default
                    </span>
                  )}
                </div>
              </div>
              
              <div className="space-y-1 mb-6">
                <p className="text-gray-900 font-medium">{address.street}</p>
                <p className="text-gray-600">{address.city}, {address.state} {address.zipCode}</p>
                <p className="text-gray-600">{address.country}</p>
                <p className="text-gray-600 mt-2">Phone: {address.phone}</p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <button className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-800">
                  <Edit2 className="w-4 h-4 mr-1" /> Edit
                </button>
                <button 
                  onClick={() => handleDelete(address.id)}
                  className="flex items-center text-sm font-medium text-red-600 hover:text-red-800"
                >
                  <Trash2 className="w-4 h-4 mr-1" /> Delete
                </button>
                
                {!address.isDefault && (
                  <button 
                    onClick={() => handleSetDefault(address.id)}
                    className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 ml-auto"
                  >
                    <Star className="w-4 h-4 mr-1" /> Set Default
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Modal placeholder */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-xl">
            <h2 className="text-xl font-bold mb-4">Add New Address</h2>
            <p className="text-gray-500 mb-6">Address form will be implemented with real API.</p>
            <div className="flex justify-end">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
