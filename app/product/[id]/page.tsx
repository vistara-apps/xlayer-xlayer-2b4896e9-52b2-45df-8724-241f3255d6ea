'use client';

import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { ShoppingBagIcon, ClockIcon, CheckCircleIcon, TruckIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

interface ProvenanceRecord {
  id: number;
  timestamp: string;
  eventType: string;
  details: string;
  recordedBy: string;
}

const mockProvenance: ProvenanceRecord[] = [
  {
    id: 1,
    timestamp: '2024-01-15 08:00',
    eventType: 'Birth',
    details: 'Calf born at Green Valley Farm, Montana',
    recordedBy: '0x1234...5678'
  },
  {
    id: 2,
    timestamp: '2024-03-20 10:30',
    eventType: 'Feed Log',
    details: 'Grass-fed diet started, organic pasture',
    recordedBy: '0x1234...5678'
  },
  {
    id: 3,
    timestamp: '2024-06-10 14:15',
    eventType: 'Health Check',
    details: 'Veterinary inspection - healthy, no antibiotics',
    recordedBy: '0xabcd...ef01'
  },
  {
    id: 4,
    timestamp: '2024-09-05 09:00',
    eventType: 'Processing',
    details: 'USDA certified processing facility',
    recordedBy: '0x9876...5432'
  },
  {
    id: 5,
    timestamp: '2024-09-06 16:00',
    eventType: 'Quality Check',
    details: 'Grade A ribeye, vacuum sealed',
    recordedBy: '0x9876...5432'
  }
];

export default function ProductDetail() {
  const { isConnected, address } = useAccount();
  const [quantity, setQuantity] = useState(1);
  const [showProvenance, setShowProvenance] = useState(true);

  const product = {
    id: 1,
    name: 'Grass-Fed Beef Ribeye',
    price: '0.5',
    farmer: 'Green Valley Farm',
    location: 'Montana, USA',
    image: '🥩',
    certifications: ['Organic', 'Grass-Fed', 'USDA Certified'],
    description: 'Premium grass-fed ribeye from heritage cattle raised on organic pastures. No antibiotics or hormones. Aged 21 days for optimal tenderness and flavor.',
    weight: '1.5 lbs',
    nftTokenId: '12345',
    status: 'listed'
  };

  const totalPrice = (parseFloat(product.price) * quantity).toFixed(2);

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
                <p className="text-xs text-gray-500">Product Details</p>
              </div>
            </Link>
            <ConnectButton />
          </div>
        </div>
      </header>

      <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link href="/marketplace" className="text-green-500 hover:text-green-400 text-sm">
            ← Back to Marketplace
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Product Image & Info */}
          <div>
            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden mb-6">
              <div className="bg-gray-700 h-96 flex items-center justify-center text-9xl">
                {product.image}
              </div>
            </div>

            {/* NFT Info */}
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">NFT Certificate</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Token ID:</span>
                  <span className="text-white font-mono">#{product.nftTokenId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Standard:</span>
                  <span className="text-white">ERC-721</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Chain:</span>
                  <span className="text-white">X Layer (196)</span>
                </div>
                <a
                  href={`https://www.okx.com/explorer/xlayer/token/${product.nftTokenId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors text-center text-sm mt-4"
                >
                  View on Explorer
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Product Details */}
          <div>
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
              <h2 className="text-3xl font-bold text-white mb-4">{product.name}</h2>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {product.certifications.map((cert, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-green-500 bg-opacity-20 text-green-500 text-sm rounded-md border border-green-500"
                  >
                    {cert}
                  </span>
                ))}
              </div>

              <p className="text-gray-300 mb-6">{product.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Farmer</p>
                  <p className="text-white font-medium">{product.farmer}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Location</p>
                  <p className="text-white font-medium">{product.location}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Weight</p>
                  <p className="text-white font-medium">{product.weight}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Price per unit</p>
                  <p className="text-green-500 font-bold text-xl">{product.price} OKB</p>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-gray-400 text-sm mb-2">Quantity</label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    -
                  </button>
                  <span className="text-white font-medium text-lg w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Total Price */}
              <div className="bg-gray-700 rounded-lg p-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Total Price:</span>
                  <span className="text-green-500 font-bold text-2xl">{totalPrice} OKB</span>
                </div>
              </div>

              {/* Buy Button */}
              <button
                disabled={!isConnected}
                className="w-full px-6 py-4 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg"
              >
                {isConnected ? 'Buy Now' : 'Connect Wallet to Buy'}
              </button>

              {isConnected && (
                <p className="text-gray-400 text-sm mt-4 text-center">
                  Funds held in escrow until delivery confirmation
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Provenance Timeline */}
        <div className="mt-8">
          <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">Provenance Timeline</h3>
              <button
                onClick={() => setShowProvenance(!showProvenance)}
                className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm"
              >
                {showProvenance ? 'Hide' : 'Show'} Timeline
              </button>
            </div>

            {showProvenance && (
              <div className="space-y-6">
                {mockProvenance.map((record, idx) => (
                  <div key={record.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                        {idx === mockProvenance.length - 1 ? (
                          <CheckCircleIcon className="w-6 h-6 text-white" />
                        ) : idx === mockProvenance.length - 2 ? (
                          <TruckIcon className="w-6 h-6 text-white" />
                        ) : (
                          <ClockIcon className="w-6 h-6 text-white" />
                        )}
                      </div>
                      {idx < mockProvenance.length - 1 && (
                        <div className="w-0.5 h-full bg-gray-700 mt-2"></div>
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <div className="bg-gray-700 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="text-white font-semibold">{record.eventType}</h4>
                          <span className="text-gray-400 text-sm">{record.timestamp}</span>
                        </div>
                        <p className="text-gray-300 text-sm mb-2">{record.details}</p>
                        <p className="text-gray-500 text-xs font-mono">
                          Recorded by: {record.recordedBy}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
