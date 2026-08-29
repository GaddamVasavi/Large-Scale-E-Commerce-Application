import React from 'react';
import Header from '../../../components/layout/Header';
import Footer from '../../../components/layout/Footer';

export const metadata = {
  title: 'Admin Vendor Inspector | Enterprise Console',
  description: 'Review vendor performance, commission tier, product catalogs, and payout ledgers',
};

/**
 * Admin Vendor Inspector Page
 * Review vendor performance, commission tier, product catalogs, and payout ledgers
 */
export default function AdminVendorInspectorPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Admin Vendor Inspector</h1>
          <p className="mt-2 text-base text-slate-600">Review vendor performance, commission tier, product catalogs, and payout ledgers</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-xs font-semibold text-slate-500">Record Status</span>
              <div className="text-xl font-bold text-slate-900 mt-1">Verified & Active</div>
            </div>
            <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-xs font-semibold text-slate-500">Audit Status</span>
              <div className="text-xl font-bold text-emerald-600 mt-1">Clean / Compliant</div>
            </div>
            <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-xs font-semibold text-slate-500">Last Synced</span>
              <div className="text-xl font-bold text-slate-900 mt-1">Just Now</div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
