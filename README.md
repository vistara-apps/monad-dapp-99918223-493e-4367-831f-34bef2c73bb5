# MonadLens - Crypto Data Analytics Platform

A professional data aggregation and analytics platform built for Monad Testnet.

## Features

- **Real-time On-Chain Data**: Track transactions, wallet activity, and network metrics
- **Sentiment Analysis**: Monitor social media sentiment and market psychology
- **Custom Alerts**: Set up personalized notifications for market events
- **Predictive Analytics**: Access data-driven insights and trend forecasts
- **Subscription Tiers**: Flexible pricing for different user needs

## Tech Stack

- Next.js 15 with App Router
- React 19
- Wagmi v2 for wallet integration
- Viem v2 for blockchain interactions
- Recharts for data visualization
- Tailwind CSS for styling
- TypeScript

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

4. Connect your wallet to Monad Testnet (Chain ID: 10143)

## Monad Testnet Configuration

- Chain ID: 10143
- RPC: https://testnet.monad.xyz
- Explorer: https://explorer.monad.xyz
- Native Token: MON

## Environment Variables

Create a `.env.local` file:

```
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id
```

## License

MIT
