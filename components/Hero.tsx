'use client';

import { ShieldCheckIcon, CurrencyDollarIcon, UsersIcon } from '@heroicons/react/24/outline';

export function Hero() {
  return (
    <section className="bg-gray-900 py-20">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Transparent Meat Traceability on <span className="text-green-500">X Layer</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            From farm to fork, every step recorded on blockchain. Buy directly from farmers with complete transparency and trust.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Browse Marketplace
            </button>
            <button className="bg-gray-700 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Register as Farmer
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
              <ShieldCheckIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Immutable Records</h3>
            <p className="text-gray-300">
              Every stage of production recorded on X Layer blockchain with cryptographic proof.
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
              <CurrencyDollarIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Low Gas Fees</h3>
            <p className="text-gray-300">
              X Layer's negligible gas costs make micro-transactions viable for every record.
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center mb-4">
              <UsersIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Direct Sales</h3>
            <p className="text-gray-300">
              Connect farmers directly with consumers, eliminating intermediaries and costs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
