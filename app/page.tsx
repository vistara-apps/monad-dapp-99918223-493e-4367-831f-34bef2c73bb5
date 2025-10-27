'use client';

import { useAccount } from 'wagmi';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { StatCard } from './components/StatCard';
import { PriceChart } from './components/PriceChart';
import { AlertsList } from './components/AlertsList';
import { SentimentGauge } from './components/SentimentGauge';
import { RecentActivity } from './components/RecentActivity';
import { SubscriptionCard } from './components/SubscriptionCard';
import { 
  CurrencyDollarIcon, 
  ChartBarIcon, 
  UserGroupIcon,
  ArrowTrendingUpIcon 
} from '@heroicons/react/24/outline';

export default function Page() {
  const { isConnected } = useAccount();

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gray-950">
        <Header />
        <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
          <div className="text-center max-w-md px-6">
            <ChartBarIcon className="h-20 w-20 text-purple-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Welcome to MonadLens</h2>
            <p className="text-gray-400 mb-8">
              Connect your wallet to access real-time crypto data analytics, sentiment analysis, and predictive insights on Monad.
            </p>
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <p className="text-sm text-gray-400 mb-4">Please connect your wallet to continue</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="MON Price"
                value="$0.98"
                change="+12.5% (24h)"
                changeType="positive"
                icon={<CurrencyDollarIcon className="h-6 w-6" />}
              />
              <StatCard
                title="24h Volume"
                value="$2.4M"
                change="+8.3% (24h)"
                changeType="positive"
                icon={<ChartBarIcon className="h-6 w-6" />}
              />
              <StatCard
                title="Active Wallets"
                value="12,847"
                change="+5.2% (24h)"
                changeType="positive"
                icon={<UserGroupIcon className="h-6 w-6" />}
              />
              <StatCard
                title="Market Cap"
                value="$98.5M"
                change="+15.7% (7d)"
                changeType="positive"
                icon={<ArrowTrendingUpIcon className="h-6 w-6" />}
              />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <PriceChart />
              </div>
              <div>
                <SentimentGauge />
              </div>
            </div>

            {/* Activity and Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RecentActivity />
              <AlertsList />
            </div>

            {/* Subscription Plans */}
            <SubscriptionCard />
          </div>
        </main>
      </div>
    </div>
  );
}
