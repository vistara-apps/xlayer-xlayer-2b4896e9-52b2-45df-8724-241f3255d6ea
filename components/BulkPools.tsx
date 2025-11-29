'use client';

import { BulkPoolCard } from './BulkPoolCard';

export function BulkPools() {
  const mockPools = [
    {
      id: '1',
      productName: 'Grass-Fed Ground Beef',
      targetQuantity: 100,
      currentQuantity: 67,
      targetPrice: '0.025',
      normalPrice: '0.03',
      members: 23,
      expiresIn: '3 days',
      discount: '17%'
    },
    {
      id: '2',
      productName: 'Organic Chicken Breasts',
      targetQuantity: 50,
      currentQuantity: 42,
      targetPrice: '0.015',
      normalPrice: '0.02',
      members: 18,
      expiresIn: '5 days',
      discount: '25%'
    },
    {
      id: '3',
      productName: 'Heritage Pork Shoulder',
      targetQuantity: 75,
      currentQuantity: 31,
      targetPrice: '0.035',
      normalPrice: '0.045',
      members: 12,
      expiresIn: '7 days',
      discount: '22%'
    }
  ];

  return (
    <section className="bg-gray-800 py-20" id="pools">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Community Bulk Buying Pools</h2>
          <p className="text-xl text-gray-300">
            Join others to unlock bulk discounts and save on quality meat
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {mockPools.map((pool) => (
            <BulkPoolCard key={pool.id} pool={pool} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            Create New Pool
          </button>
        </div>
      </div>
    </section>
  );
}
