'use client';

import { NFTCard } from './NFTCard';

export function Marketplace() {
  const mockProducts = [
    {
      id: '1',
      name: 'Grass-Fed Ribeye Steak',
      price: '0.05',
      image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400',
      farmer: 'Green Valley Farm',
      location: 'Montana, USA',
      records: 12
    },
    {
      id: '2',
      name: 'Organic Ground Beef',
      price: '0.03',
      image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400',
      farmer: 'Sunrise Ranch',
      location: 'Texas, USA',
      records: 8
    },
    {
      id: '3',
      name: 'Free-Range Chicken',
      price: '0.02',
      image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400',
      farmer: 'Happy Hens Farm',
      location: 'Oregon, USA',
      records: 10
    },
    {
      id: '4',
      name: 'Heritage Pork Chops',
      price: '0.04',
      image: 'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=400',
      farmer: 'Oak Hill Pastures',
      location: 'Iowa, USA',
      records: 15
    }
  ];

  return (
    <section className="bg-gray-900 py-20" id="marketplace">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Featured Products</h2>
            <p className="text-gray-300">Browse NFT-backed meat products with complete traceability</p>
          </div>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors">
            View All
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockProducts.map((product) => (
            <NFTCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
