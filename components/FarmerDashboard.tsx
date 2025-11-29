'use client';

import { useState } from 'react';
import { PlusCircleIcon, DocumentTextIcon, CubeIcon } from '@heroicons/react/24/outline';
import { useAccount } from 'wagmi';

export function FarmerDashboard() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState<'records' | 'products' | 'add'>('records');

  if (!isConnected) {
    return (
      <div className="bg-gray-800 rounded-lg p-12 text-center border border-gray-700">
        <h2 className="text-2xl font-bold text-white mb-4">Connect Your Wallet</h2>
        <p className="text-gray-300 mb-6">
          Please connect your wallet to access the farmer dashboard
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Farmer Dashboard</h1>
        <p className="text-gray-300">Manage your farm, products, and provenance records</p>
      </div>

      <div className="bg-gray-800 rounded-lg border border-gray-700 mb-6">
        <div className="flex border-b border-gray-700">
          <button
            onClick={() => setActiveTab('records')}
            className={`flex items-center space-x-2 px-6 py-4 font-semibold transition-colors ${
              activeTab === 'records'
                ? 'text-white border-b-2 border-green-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <DocumentTextIcon className="w-5 h-5" />
            <span>Provenance Records</span>
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`flex items-center space-x-2 px-6 py-4 font-semibold transition-colors ${
              activeTab === 'products'
                ? 'text-white border-b-2 border-green-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <CubeIcon className="w-5 h-5" />
            <span>My Products</span>
          </button>
          <button
            onClick={() => setActiveTab('add')}
            className={`flex items-center space-x-2 px-6 py-4 font-semibold transition-colors ${
              activeTab === 'add'
                ? 'text-white border-b-2 border-green-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <PlusCircleIcon className="w-5 h-5" />
            <span>Add New</span>
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'records' && <ProvenanceRecordsTab />}
          {activeTab === 'products' && <ProductsTab />}
          {activeTab === 'add' && <AddNewTab />}
        </div>
      </div>
    </div>
  );
}

function ProvenanceRecordsTab() {
  const mockRecords = [
    { id: 1, batchId: 'B-2024-001', event: 'Birth', date: '2024-01-15', details: 'Calf born, healthy' },
    { id: 2, batchId: 'B-2024-001', event: 'Vaccination', date: '2024-02-01', details: 'First round vaccines' },
    { id: 3, batchId: 'B-2024-001', event: 'Feed Log', date: '2024-03-10', details: 'Grass-fed, organic pasture' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white">Recent Records</h3>
        <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors">
          Add Record
        </button>
      </div>
      <div className="space-y-4">
        {mockRecords.map((record) => (
          <div key={record.id} className="bg-gray-900 p-4 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-500 text-white px-2 py-1 rounded text-xs font-semibold">
                  {record.batchId}
                </div>
                <span className="text-white font-semibold">{record.event}</span>
              </div>
              <span className="text-gray-400 text-sm">{record.date}</span>
            </div>
            <p className="text-gray-300 text-sm">{record.details}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductsTab() {
  const mockProducts = [
    { id: 1, name: 'Grass-Fed Ribeye', price: '0.05', status: 'Listed', sales: 12 },
    { id: 2, name: 'Organic Ground Beef', price: '0.03', status: 'Listed', sales: 28 },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white">My Products</h3>
        <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors">
          Mint New NFT
        </button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {mockProducts.map((product) => (
          <div key={product.id} className="bg-gray-900 p-4 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-white font-semibold">{product.name}</h4>
              <span className="bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold">
                {product.status}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div>
                <div className="text-gray-400">Price</div>
                <div className="text-white font-semibold">{product.price} OKB</div>
              </div>
              <div>
                <div className="text-gray-400">Sales</div>
                <div className="text-white font-semibold">{product.sales}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AddNewTab() {
  return (
    <div className="max-w-2xl">
      <h3 className="text-xl font-semibold text-white mb-6">Add Provenance Record</h3>
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Batch ID
          </label>
          <input
            type="text"
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
            placeholder="B-2024-001"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Event Type
          </label>
          <select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500">
            <option>Birth</option>
            <option>Vaccination</option>
            <option>Feed Log</option>
            <option>Health Check</option>
            <option>Processing</option>
            <option>Transport</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Details
          </label>
          <textarea
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
            rows={4}
            placeholder="Enter event details..."
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition-colors"
        >
          Submit Record to X Layer
        </button>
      </form>
    </div>
  );
}
