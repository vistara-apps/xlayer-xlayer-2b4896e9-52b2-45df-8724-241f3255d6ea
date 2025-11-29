'use client';

import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { ShoppingBagIcon, MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

interface Product {
  id: number;
  name: string;
  price: string;
  farmer: string;
  location: string;
  image: string;
  certifications: string[];
  status: 'listed' | 'sold';
}

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Grass-Fed Beef Ribeye',
    price: '0.5',
    farmer: 'Green Valley Farm',
    location: 'Montana, USA',
    image: '🥩',
    certifications: ['Organic', 'Grass-Fed'],
    status: 'listed'
  },
  {
    id: 2,
    name: 'Free-Range Chicken',
    price: '0.2',
    farmer: 'Sunrise Poultry',
    location: 'Vermont, USA',
    image: '🍗',
    certifications: ['Free-Range', 'Non-GMO'],
    status: 'listed'
  },
  {
    id: 3,
    name: 'Heritage Pork Chops',
    price: '0.35',
    farmer: 'Heritage Farms Co',
    location: 'Iowa, USA',
    image: '🥓',
    certifications: ['Heritage Breed', 'Pasture-Raised'],
    status: 'listed'
  },
  {
    id: 4,
    name: 'Lamb Leg Roast',
    price: '0.6',
    farmer: 'Mountain Meadow Ranch',
    location: 'Colorado, USA',
    image: '🍖',
    certifications: ['Organic', 'Grass-Fed'],
    status: 'listed'
  }
];

export default function Marketplace() {
  const { isConnected } = useAccount();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.farmer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || product.certifications.includes(selectedFilter);
    return matchesSearch && matchesFilter;
  });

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
                <p className="text-xs text-gray-500">Marketplace</p>
              </div>
            </Link>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Search and Filter Bar */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="w-5 h-5 text-gray-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products or farmers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Filter */}
            <div className="flex items-center gap-2">
              <FunnelIcon className="w-5 h-5 text-gray-500" />
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="all">All Products</option>
                <option value="Organic">Organic</option>
                <option value="Grass-Fed">Grass-Fed</option>
                <option value="Free-Range">Free-Range</option>
                <option value="Heritage Breed">Heritage Breed</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">Available Products</h2>
          <p className="text-gray-400">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden hover:border-green-500 transition-all hover:shadow-lg"
            >
              {/* Product Image */}
              <div className="bg-gray-700 h-48 flex items-center justify-center text-6xl">
                {product.image}
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-white mb-2">{product.name}</h3>
                
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl font-bold text-green-500">{product.price} OKB</span>
                </div>

                <div className="mb-3">
                  <p className="text-sm text-gray-400 mb-1">
                    <span className="font-medium text-gray-300">Farmer:</span> {product.farmer}
                  </p>
                  <p className="text-sm text-gray-400">
                    <span className="font-medium text-gray-300">Location:</span> {product.location}
                  </p>
                </div>

                {/* Certifications */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.certifications.map((cert, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-green-500 bg-opacity-20 text-green-500 text-xs rounded-md border border-green-500"
                    >
                      {cert}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Link
                    href={`/product/${product.id}`}
                    className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors text-center text-sm"
                  >
                    View Details
                  </Link>
                  <button
                    disabled={!isConnected}
                    className="px-4 py-2 bg-gray-700 text-white rounded-lg font-medium hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  >
                    Buy
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No products found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
