'use client';

import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { ShoppingBagIcon, PlusCircleIcon, ClipboardDocumentListIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function FarmerDashboard() {
  const { isConnected, address } = useAccount();
  const [isRegistered, setIsRegistered] = useState(false);
  const [formData, setFormData] = useState({
    farmName: '',
    location: '',
    description: '',
    certifications: ''
  });

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would call smart contract
    setIsRegistered(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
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
                <p className="text-xs text-gray-500">Farmer Dashboard</p>
              </div>
            </Link>
            <ConnectButton />
          </div>
        </div>
      </header>

      <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-8">
        {!isConnected ? (
          <div className="text-center py-16">
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-12 max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-4">Connect Your Wallet</h2>
              <p className="text-gray-400 mb-8">
                Connect your OKX Wallet to register as a farmer and start selling your products on X Layer
              </p>
              <ConnectButton />
            </div>
          </div>
        ) : !isRegistered ? (
          <div className="max-w-2xl mx-auto">
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-8">
              <h2 className="text-3xl font-bold text-white mb-6">Register Your Farm</h2>
              <p className="text-gray-400 mb-8">
                Create your farmer profile on X Layer blockchain. This will be stored immutably and linked to your wallet address.
              </p>

              <form onSubmit={handleRegister} className="space-y-6">
                <div>
                  <label className="block text-gray-300 font-medium mb-2">Farm Name *</label>
                  <input
                    type="text"
                    name="farmName"
                    value={formData.farmName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="e.g., Green Valley Farm"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-medium mb-2">Location *</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="e.g., Montana, USA"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-medium mb-2">Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Tell customers about your farm, practices, and values..."
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-medium mb-2">Certifications</label>
                  <input
                    type="text"
                    name="certifications"
                    value={formData.certifications}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="e.g., Organic, USDA Certified (comma separated)"
                  />
                </div>

                <div className="bg-blue-500 bg-opacity-20 border border-blue-500 rounded-lg p-4">
                  <p className="text-blue-500 text-sm">
                    <strong>Gas Fee:</strong> ~0.001 OKB (negligible cost on X Layer)
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors text-lg"
                >
                  Register Farm on X Layer
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div>
            {/* Dashboard Header */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Welcome back, {formData.farmName}!</h2>
              <p className="text-gray-400">Manage your products and provenance records</p>
            </div>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <p className="text-gray-400 text-sm mb-2">Total Products</p>
                <p className="text-3xl font-bold text-white">0</p>
              </div>
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <p className="text-gray-400 text-sm mb-2">Active Listings</p>
                <p className="text-3xl font-bold text-green-500">0</p>
              </div>
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <p className="text-gray-400 text-sm mb-2">Total Sales</p>
                <p className="text-3xl font-bold text-blue-500">0 OKB</p>
              </div>
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <p className="text-gray-400 text-sm mb-2">Provenance Records</p>
                <p className="text-3xl font-bold text-white">0</p>
              </div>
            </div>

            {/* Action Cards */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-8 hover:border-green-500 transition-colors">
                <div className="w-12 h-12 bg-green-500 bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                  <PlusCircleIcon className="w-6 h-6 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Mint Product NFT</h3>
                <p className="text-gray-400 mb-6">
                  Create a new NFT-backed product with linked provenance records
                </p>
                <button className="px-6 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors">
                  Mint NFT
                </button>
              </div>

              <div className="bg-gray-800 rounded-xl border border-gray-700 p-8 hover:border-blue-500 transition-colors">
                <div className="w-12 h-12 bg-blue-500 bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                  <ClipboardDocumentListIcon className="w-6 h-6 text-blue-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Add Provenance Record</h3>
                <p className="text-gray-400 mb-6">
                  Record a new event in your animal's lifecycle on-chain
                </p>
                <button className="px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors">
                  Add Record
                </button>
              </div>
            </div>

            {/* Farm Profile */}
            <div className="mt-8 bg-gray-800 rounded-xl border border-gray-700 p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Your Farm Profile</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Farm Name</p>
                  <p className="text-white font-medium">{formData.farmName}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Location</p>
                  <p className="text-white font-medium">{formData.location}</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-gray-400 text-sm mb-1">Description</p>
                  <p className="text-white">{formData.description}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Wallet Address</p>
                  <p className="text-white font-mono text-sm">{address}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Certifications</p>
                  <p className="text-white">{formData.certifications || 'None'}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
