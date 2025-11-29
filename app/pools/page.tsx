'use client';

import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { ShoppingBagIcon, UserGroupIcon, ClockIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

interface BulkPool {
  id: number;
  productName: string;
  targetQuantity: number;
  currentQuantity: number;
  targetPrice: string;
  regularPrice: string;
  expiration: string;
  members: number;
  status: 'open' | 'fulfilled' | 'cancelled';
  farmer: string;
}

const mockPools: BulkPool[] = [
  {
    id: 1,
    productName: 'Grass-Fed Beef Bundle',
    targetQuantity: 50,
    currentQuantity: 32,
    targetPrice: '0.4',
    regularPrice: '0.5',
    expiration: '2024-12-31',
    members: 32,
    status: 'open',
    farmer: 'Green Valley Farm'
  },
  {
    id: 2,
    productName: 'Free-Range Chicken (10 pack)',
    targetQuantity: 100,
    currentQuantity: 78,
    targetPrice: '0.15',
    regularPrice: '0.2',
    expiration: '2024-12-28',
    members: 78,
    status: 'open',
    farmer: 'Sunrise Poultry'
  },
  {
    id: 3,
    productName: 'Heritage Pork Variety Pack',
    targetQuantity: 30,
    currentQuantity: 30,
    targetPrice: '0.3',
    regularPrice: '0.35',
    expiration: '2024-12-25',
    members: 30,
    status: 'fulfilled',
    farmer: 'Heritage Farms Co'
  }
];

export default function BulkPools() {
  const { isConnected } = useAccount();
  const [selectedPool, setSelectedPool] = useState<number | null>(null);
  const [joinQuantity, setJoinQuantity] = useState(1);

  const calculateProgress = (pool: BulkPool) => {
    return (pool.currentQuantity / pool.targetQuantity) * 100;
  };

  const calculateSavings = (pool: BulkPool) => {
    const savings = ((parseFloat(pool.regularPrice) - parseFloat(pool.targetPrice)) / parseFloat(pool.regularPrice)) * 100;
    return savings.toFixed(0);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900 sticky top-0 z-50">
        <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <ShoppingBagIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Farm2Fork</h1>
                <p className="text-xs text-gray-500">Bulk Buying Pools</p>
              </div>
            </Link>
            <ConnectButton />
          </div>
        </div>
      </header>

      <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Community Bulk Buying Pools</h2>
          <p className="text-gray-400">
            Join forces with other buyers to unlock bulk discounts. Smart contracts automate fund collection and distribution.
          </p>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-500 bg-opacity-20 border border-blue-500 rounded-xl p-6 mb-8">
          <div className="flex items-start gap-4">
            <UserGroupIcon className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-white font-semibold mb-2">How Bulk Pools Work</h3>
              <ul className="text-blue-500 text-sm space-y-1">
                <li>• Pool your OKB with other buyers to reach target quantity</li>
                <li>• Unlock discounted pricing when target is met</li>
                <li>• Funds held in smart contract escrow until delivery</li>
                <li>• Automatic refund if pool doesn't fill before expiration</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Pools Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockPools.map((pool) => {
            const progress = calculateProgress(pool);
            const savings = calculateSavings(pool);

            return (
              <div
                key={pool.id}
                className={`bg-gray-800 rounded-xl border ${
                  pool.status === 'fulfilled' ? 'border-green-500' : 'border-gray-700'
                } overflow-hidden hover:border-blue-500 transition-all`}
              >
                {/* Pool Header */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">{pool.productName}</h3>
                    {pool.status === 'fulfilled' && (
                      <span className="px-2 py-1 bg-green-500 bg-opacity-20 text-green-500 text-xs rounded-md border border-green-500">
                        Fulfilled
                      </span>
                    )}
                  </div>

                  <p className="text-gray-400 text-sm mb-4">by {pool.farmer}</p>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Progress</span>
                      <span className="text-white font-medium">
                        {pool.currentQuantity}/{pool.targetQuantity}
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          pool.status === 'fulfilled' ? 'bg-green-500' : 'bg-blue-500'
                        }`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Pricing */}
                  <div className="bg-gray-700 rounded-lg p-4 mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-400 text-sm">Bulk Price</span>
                      <span className="text-green-500 font-bold text-xl">{pool.targetPrice} OKB</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Regular Price</span>
                      <span className="text-gray-500 line-through">{pool.regularPrice} OKB</span>
                    </div>
                  </div>

                  {/* Savings Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="px-3 py-1 bg-green-500 bg-opacity-20 text-green-500 text-sm rounded-md border border-green-500">
                      Save {savings}%
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <UserGroupIcon className="w-4 h-4" />
                      <span>{pool.members} members</span>
                    </div>
                  </div>

                  {/* Expiration */}
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                    <ClockIcon className="w-4 h-4" />
                    <span>Expires: {pool.expiration}</span>
                  </div>

                  {/* Action Button */}
                  {pool.status === 'open' ? (
                    <button
                      disabled={!isConnected}
                      onClick={() => setSelectedPool(pool.id)}
                      className="w-full px-4 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isConnected ? 'Join Pool' : 'Connect to Join'}
                    </button>
                  ) : (
                    <button
                      disabled
                      className="w-full px-4 py-3 bg-gray-700 text-gray-400 rounded-lg font-medium cursor-not-allowed"
                    >
                      Pool Fulfilled
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Join Pool Modal */}
        {selectedPool && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-xl border border-gray-700 max-w-md w-full p-6">
              <h3 className="text-2xl font-bold text-white mb-4">Join Bulk Pool</h3>
              
              {mockPools.find(p => p.id === selectedPool) && (
                <>
                  <p className="text-gray-400 mb-6">
                    {mockPools.find(p => p.id === selectedPool)?.productName}
                  </p>

                  <div className="mb-6">
                    <label className="block text-gray-300 font-medium mb-2">Quantity</label>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setJoinQuantity(Math.max(1, joinQuantity - 1))}
                        className="w-10 h-10 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                      >
                        -
                      </button>
                      <span className="text-white font-medium text-lg w-12 text-center">{joinQuantity}</span>
                      <button
                        onClick={() => setJoinQuantity(joinQuantity + 1)}
                        className="w-10 h-10 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="bg-gray-700 rounded-lg p-4 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Total Contribution:</span>
                      <span className="text-green-500 font-bold text-xl">
                        {(parseFloat(mockPools.find(p => p.id === selectedPool)?.targetPrice || '0') * joinQuantity).toFixed(2)} OKB
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setSelectedPool(null)}
                      className="flex-1 px-4 py-3 bg-gray-700 text-white rounded-lg font-medium hover:bg-gray-600 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
                    >
                      Confirm & Join
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
