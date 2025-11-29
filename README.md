# Farm2Fork X Layer dApp

A decentralized application on X Layer enabling transparent supply chain traceability for meat products and facilitating direct-to-consumer sales with immutable records and low transaction costs.

## Features

- **Immutable Provenance Records**: Track every stage of an animal's lifecycle on-chain
- **NFT-backed Product Identity**: Unique ERC-721 NFTs for each batch with verifiable history
- **Decentralized Marketplace**: Direct farmer-to-consumer sales with smart contract escrow
- **Community Bulk Buying Pools**: Group purchases with automated fund pooling

## Tech Stack

- Next.js 15 with App Router
- React 19
- Wagmi v2 for wallet connection
- Viem for blockchain interactions
- RainbowKit for wallet UI
- Tailwind CSS for styling
- TypeScript

## X Layer Integration

- **Chain ID**: 196
- **RPC**: https://rpc.xlayer.tech
- **Native Token**: OKB (18 decimals)
- **Explorer**: https://www.okx.com/explorer/xlayer

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

4. Connect your OKX Wallet to interact with the dApp

## Project Structure

- `/app` - Next.js app router pages
- `/app/marketplace` - Product marketplace
- `/app/product/[id]` - Product detail with provenance timeline
- `/app/farmer` - Farmer registration and dashboard
- `/app/pools` - Community bulk buying pools

## Smart Contract Integration

This dApp is designed to interact with smart contracts on X Layer for:
- Farmer profile registration
- Provenance record creation
- Product NFT minting (ERC-721)
- Marketplace listings and purchases
- Bulk pool fund management

## Gas Optimization

Leverages X Layer's low gas costs (~$0.001 per transaction) to make micro-transactions viable for:
- Individual provenance record submissions
- NFT minting for each product batch
- Marketplace transaction fees
- Bulk pool contributions

## License

MIT
