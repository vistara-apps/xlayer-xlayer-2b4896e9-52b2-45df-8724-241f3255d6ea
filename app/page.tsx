'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { ShoppingBagIcon, UserGroupIcon, ClipboardDocumentListIcon, CubeIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-gray-800">
        <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <ShoppingBagIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Farm2Fork</h1>
                <p className="text-xs text-gray-500">X Layer Marketplace</p>
              </div>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-16 md:py-24">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Transparent Meat Traceability & Direct Sales
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Built on X Layer with immutable provenance records, NFT-backed products, and community bulk buying. 
              Experience negligible gas fees and 5,000 TPS for seamless farm-to-consumer transactions.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/marketplace"
                className="px-6 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors"
              >
                Browse Marketplace
              </Link>
              <Link 
                href="/farmer"
                className="px-6 py-3 bg-gray-700 text-white rounded-lg font-medium hover:bg-gray-600 transition-colors border border-gray-600"
              >
                Register as Farmer
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-screen-xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">Core Features</h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Leveraging X Layer's low gas costs and fast finality for transparent, affordable meat traceability
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-green-500 transition-colors">
              <div className="w-12 h-12 bg-green-500 bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <ClipboardDocumentListIcon className="w-6 h-6 text-green-500" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Immutable Provenance</h4>
              <p className="text-gray-400 text-sm">
                Every stage of an animal's lifecycle recorded on-chain with cryptographic security and timestamps
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition-colors">
              <div className="w-12 h-12 bg-blue-500 bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <CubeIcon className="w-6 h-6 text-blue-500" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">NFT Product Identity</h4>
              <p className="text-gray-400 text-sm">
                Unique ERC-721 NFTs for each batch with QR codes linking to full provenance history
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-green-500 transition-colors">
              <div className="w-12 h-12 bg-green-500 bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <ShoppingBagIcon className="w-6 h-6 text-green-500" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Direct Marketplace</h4>
              <p className="text-gray-400 text-sm">
                Peer-to-peer sales with smart contract escrow and OKB payments for maximum transparency
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition-colors">
              <div className="w-12 h-12 bg-blue-500 bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <UserGroupIcon className="w-6 h-6 text-blue-500" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Bulk Buying Pools</h4>
              <p className="text-gray-400 text-sm">
                Community-driven group purchases with automated fund pooling and bulk discounts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-800 border-y border-gray-700 py-16">
        <div className="max-w-screen-xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-green-500 mb-2">5,000</div>
              <div className="text-gray-400 text-sm">TPS Capability</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-500 mb-2">~$0.001</div>
              <div className="text-gray-400 text-sm">Avg Gas Fee</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-500 mb-2">196</div>
              <div className="text-gray-400 text-sm">Chain ID</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-500 mb-2">OKB</div>
              <div className="text-gray-400 text-sm">Native Token</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isConnected && (
        <section className="py-16 md:py-24">
          <div className="max-w-screen-xl mx-auto px-4 md:px-8">
            <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-8 md:p-12 text-center">
              <h3 className="text-3xl font-bold text-white mb-4">
                Get Started with Farm2Fork
              </h3>
              <p className="text-white text-opacity-90 mb-8 max-w-2xl mx-auto">
                Connect your OKX Wallet to start buying transparent, traceable meat products or register as a farmer to sell directly to consumers
              </p>
              <ConnectButton />
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8">
        <div className="max-w-screen-xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-500 text-sm">
              © 2024 Farm2Fork X Layer. Built on X Layer (Chain ID: 196)
            </div>
            <div className="flex gap-6">
              <a 
                href="https://www.okx.com/explorer/xlayer" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-green-500 text-sm transition-colors"
              >
                Explorer
              </a>
              <a 
                href="https://docs.xlayer.tech" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-green-500 text-sm transition-colors"
              >
                Docs
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
