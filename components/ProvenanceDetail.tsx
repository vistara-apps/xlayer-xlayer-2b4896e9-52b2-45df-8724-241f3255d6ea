'use client';

import { CheckCircleIcon, ClockIcon } from '@heroicons/react/24/solid';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

interface ProvenanceDetailProps {
  productId: string;
}

export function ProvenanceDetail({ productId }: ProvenanceDetailProps) {
  const mockProduct = {
    id: productId,
    name: 'Grass-Fed Ribeye Steak',
    price: '0.05',
    image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=800',
    farmer: 'Green Valley Farm',
    location: 'Montana, USA',
    nftId: '0x1234...5678',
    description: 'Premium grass-fed ribeye from pasture-raised cattle. No hormones, no antibiotics.',
  };

  const mockTimeline = [
    {
      id: 1,
      event: 'Birth',
      date: '2024-01-15',
      time: '08:30 AM',
      details: 'Calf born healthy, weight 85 lbs',
      txHash: '0xabc...123',
    },
    {
      id: 2,
      event: 'Vaccination',
      date: '2024-02-01',
      time: '10:15 AM',
      details: 'First round of vaccines administered',
      txHash: '0xdef...456',
    },
    {
      id: 3,
      event: 'Feed Log',
      date: '2024-03-10',
      time: '07:00 AM',
      details: 'Grass-fed on organic pasture, no grain supplements',
      txHash: '0xghi...789',
    },
    {
      id: 4,
      event: 'Health Check',
      date: '2024-04-20',
      time: '09:45 AM',
      details: 'Veterinary inspection - excellent health',
      txHash: '0xjkl...012',
    },
    {
      id: 5,
      event: 'Processing',
      date: '2024-05-15',
      time: '06:00 AM',
      details: 'Humanely processed at certified facility',
      txHash: '0xmno...345',
    },
    {
      id: 6,
      event: 'NFT Minted',
      date: '2024-05-16',
      time: '02:30 PM',
      details: 'Product NFT created on X Layer',
      txHash: '0xpqr...678',
    },
  ];

  return (
    <div>
      <Link 
        href="/"
        className="inline-flex items-center space-x-2 text-blue-500 hover:text-blue-400 mb-6"
      >
        <ArrowLeftIcon className="w-5 h-5" />
        <span>Back to Marketplace</span>
      </Link>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div>
          <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 mb-4">
            <img 
              src={mockProduct.image} 
              alt={mockProduct.name}
              className="w-full h-96 object-cover"
            />
          </div>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <div className="text-sm text-gray-400 mb-1">NFT Token ID</div>
            <div className="text-white font-mono">{mockProduct.nftId}</div>
          </div>
        </div>

        <div>
          <div className="bg-green-500 text-white px-3 py-1 rounded text-sm font-semibold inline-block mb-4">
            NFT-Backed Product
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">{mockProduct.name}</h1>
          <p className="text-gray-300 mb-6">{mockProduct.description}</p>

          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-gray-400 mb-1">Farmer</div>
                <div className="text-white font-semibold">{mockProduct.farmer}</div>
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Location</div>
                <div className="text-white font-semibold">{mockProduct.location}</div>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-6">
            <div className="text-sm text-gray-400 mb-2">Price</div>
            <div className="text-4xl font-bold text-white mb-4">{mockProduct.price} OKB</div>
            <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition-colors">
              Purchase Now
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h2 className="text-2xl font-bold text-white mb-6">Provenance Timeline</h2>
        <div className="space-y-6">
          {mockTimeline.map((record, index) => (
            <div key={record.id} className="flex space-x-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircleIcon className="w-6 h-6 text-white" />
                </div>
                {index < mockTimeline.length - 1 && (
                  <div className="w-0.5 h-full bg-gray-700 mt-2" />
                )}
              </div>
              <div className="flex-1 pb-8">
                <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-white">{record.event}</h3>
                    <div className="flex items-center space-x-2 text-gray-400 text-sm">
                      <ClockIcon className="w-4 h-4" />
                      <span>{record.date} {record.time}</span>
                    </div>
                  </div>
                  <p className="text-gray-300 mb-3">{record.details}</p>
                  <a
                    href={`https://www.okx.com/explorer/xlayer/tx/${record.txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-400 text-sm font-mono"
                  >
                    {record.txHash} ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
