'use client';

import { CheckCircleIcon } from '@heroicons/react/24/solid';

export function Features() {
  const features = [
    {
      title: 'NFT-backed Product Identity',
      description: 'Each meat product gets a unique ERC-721 NFT linking to complete provenance history.',
      benefits: ['Scan QR code for instant history', 'Unforgeable authenticity', 'Digital certificate of origin']
    },
    {
      title: 'Decentralized Marketplace',
      description: 'Peer-to-peer platform where farmers list products directly to consumers.',
      benefits: ['Higher farmer margins', 'Better consumer prices', 'Transparent pricing']
    },
    {
      title: 'Community Bulk Buying',
      description: 'Pool funds with other consumers to unlock bulk discounts from farmers.',
      benefits: ['Save money together', 'Smart contract escrow', 'Automated distribution']
    }
  ];

  return (
    <section className="bg-gray-800 py-20">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">How It Works</h2>
          <p className="text-xl text-gray-300">
            Powered by X Layer's low gas fees and fast finality
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-900 p-6 rounded-lg border border-gray-700">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
              </div>
              <p className="text-gray-300 mb-4">{feature.description}</p>
              <ul className="space-y-2">
                {feature.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <CheckCircleIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-sm">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
