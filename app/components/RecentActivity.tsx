'use client';

import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/outline';

interface Activity {
  id: string;
  type: 'buy' | 'sell' | 'transfer';
  amount: string;
  token: string;
  timestamp: string;
  address: string;
}

const mockActivity: Activity[] = [
  {
    id: '1',
    type: 'buy',
    amount: '5,000',
    token: 'MON',
    timestamp: '2 min ago',
    address: '0x742d...4e89',
  },
  {
    id: '2',
    type: 'sell',
    amount: '2,500',
    token: 'MON',
    timestamp: '5 min ago',
    address: '0x8f3a...2c1b',
  },
  {
    id: '3',
    type: 'transfer',
    amount: '10,000',
    token: 'MON',
    timestamp: '12 min ago',
    address: '0x1a2b...9d8e',
  },
  {
    id: '4',
    type: 'buy',
    amount: '7,500',
    token: 'MON',
    timestamp: '18 min ago',
    address: '0x4c5d...3f2a',
  },
];

export function RecentActivity() {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
      
      <div className="space-y-3">
        {mockActivity.map((activity) => (
          <div
            key={activity.id}
            className="flex items-center justify-between p-3 bg-gray-900 rounded-lg border border-gray-700"
          >
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${
                activity.type === 'buy' 
                  ? 'bg-green-900' 
                  : activity.type === 'sell'
                  ? 'bg-red-900'
                  : 'bg-blue-900'
              }`}>
                {activity.type === 'buy' ? (
                  <ArrowUpIcon className="h-4 w-4 text-green-400" />
                ) : activity.type === 'sell' ? (
                  <ArrowDownIcon className="h-4 w-4 text-red-400" />
                ) : (
                  <ArrowUpIcon className="h-4 w-4 text-blue-400" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)} {activity.amount} {activity.token}
                </p>
                <p className="text-xs text-gray-400">{activity.address}</p>
              </div>
            </div>
            <span className="text-xs text-gray-500">{activity.timestamp}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
