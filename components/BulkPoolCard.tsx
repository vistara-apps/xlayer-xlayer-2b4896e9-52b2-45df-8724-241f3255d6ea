'use client';

import { UsersIcon, ClockIcon, TagIcon } from '@heroicons/react/24/outline';

interface BulkPoolCardProps {
  pool: {
    id: string;
    productName: string;
    targetQuantity: number;
    currentQuantity: number;
    targetPrice: string;
    normalPrice: string;
    members: number;
    expiresIn: string;
    discount: string;
  };
}

export function BulkPoolCard({ pool }: BulkPoolCardProps) {
  const progress = (pool.currentQuantity / pool.targetQuantity) * 100;

  return (
    <div className="bg-gray-900 rounded-lg p-6 border border-gray-700">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">{pool.productName}</h3>
        <div className="bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
          {pool.discount} OFF
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between text-sm text-gray-300 mb-2">
          <span>Progress</span>
          <span className="font-semibold">{pool.currentQuantity}/{pool.targetQuantity} lbs</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className="bg-green-500 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-300">
            <TagIcon className="w-4 h-4" />
            <span className="text-sm">Bulk Price</span>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-green-500">{pool.targetPrice} OKB</div>
            <div className="text-xs text-gray-400 line-through">{pool.normalPrice} OKB</div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2 text-gray-300">
            <UsersIcon className="w-4 h-4" />
            <span>{pool.members} members</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-300">
            <ClockIcon className="w-4 h-4" />
            <span>{pool.expiresIn}</span>
          </div>
        </div>
      </div>

      <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold transition-colors">
        Join Pool
      </button>
    </div>
  );
}
