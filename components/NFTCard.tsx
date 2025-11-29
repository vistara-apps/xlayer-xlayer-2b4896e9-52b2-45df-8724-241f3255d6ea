'use client';

import Link from 'next/link';
import { ShieldCheckIcon, MapPinIcon } from '@heroicons/react/24/outline';

interface NFTCardProps {
  product: {
    id: string;
    name: string;
    price: string;
    image: string;
    farmer: string;
    location: string;
    records: number;
  };
}

export function NFTCard({ product }: NFTCardProps) {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-green-500 transition-colors">
      <div className="relative h-48 bg-gray-700">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold">
          NFT
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white mb-2">{product.name}</h3>
        
        <div className="flex items-center space-x-2 text-sm text-gray-300 mb-2">
          <MapPinIcon className="w-4 h-4" />
          <span>{product.farmer}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-gray-300 mb-4">
          <ShieldCheckIcon className="w-4 h-4 text-green-500" />
          <span>{product.records} provenance records</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-gray-400">Price</div>
            <div className="text-xl font-bold text-white">{product.price} OKB</div>
          </div>
          <Link 
            href={`/provenance/${product.id}`}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors text-sm font-semibold"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
