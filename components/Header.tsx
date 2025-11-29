'use client';

import Link from 'next/link';
import { WalletButton } from './WalletButton';
import { ShoppingCartIcon, UserCircleIcon } from '@heroicons/react/24/outline';

export function Header() {
  return (
    <header className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">F2F</span>
              </div>
              <span className="text-white font-bold text-xl">Farm2Fork</span>
            </Link>
            
            <nav className="hidden md:flex space-x-6">
              <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                Marketplace
              </Link>
              <Link href="/farmer" className="text-gray-300 hover:text-white transition-colors">
                For Farmers
              </Link>
              <Link href="#pools" className="text-gray-300 hover:text-white transition-colors">
                Bulk Pools
              </Link>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <button className="text-gray-300 hover:text-white transition-colors">
              <ShoppingCartIcon className="w-6 h-6" />
            </button>
            <button className="text-gray-300 hover:text-white transition-colors">
              <UserCircleIcon className="w-6 h-6" />
            </button>
            <WalletButton />
          </div>
        </div>
      </div>
    </header>
  );
}
