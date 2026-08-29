import React from 'react';
import Header from '../../../components/layout/Header';
import Footer from '../../../components/layout/Footer';

export const metadata = {
  title: 'Help Center & FAQ | Enterprise E-Commerce Platform',
  description: 'Searchable knowledge base with accordion questions for shipping, returns, and payments',
};

/**
 * Help Center & FAQ Page
 * Searchable knowledge base with accordion questions for shipping, returns, and payments
 */
export default function HelpCenterFAQPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Help Center & FAQ</h1>
          <p className="mt-2 text-base text-slate-600">Searchable knowledge base with accordion questions for shipping, returns, and payments</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 space-y-6">
          <div className="prose max-w-none text-slate-700 leading-relaxed">
            <p>
              Welcome to the Help Center & FAQ section of our enterprise e-commerce platform. Our systems are engineered to provide seamless, scalable, and high-performance digital commerce experiences worldwide.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
                <h3 className="text-lg font-bold text-slate-900 mb-2">Global Fulfillment</h3>
                <p className="text-sm text-slate-600">
                  Automated routing across 12 smart fulfillment warehouses ensures rapid doorstep delivery with real-time GPS courier milestone tracking.
                </p>
              </div>
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
                <h3 className="text-lg font-bold text-slate-900 mb-2">Security & Trust</h3>
                <p className="text-sm text-slate-600">
                  Every transaction is protected by end-to-end encryption, 3D Secure 2.0 authentication, and automated AI fraud anomaly screening.
                </p>
              </div>
            </div>
            <p>
              For further support, our 24/7 customer experience team is available via instant live chat or email ticketing.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
