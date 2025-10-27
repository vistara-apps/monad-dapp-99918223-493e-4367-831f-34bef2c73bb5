'use client';

import { BellAlertIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

interface Alert {
  id: string;
  name: string;
  condition: string;
  status: 'active' | 'triggered';
  timestamp?: string;
}

const mockAlerts: Alert[] = [
  {
    id: '1',
    name: 'MON Price Alert',
    condition: 'Price > $1.00',
    status: 'active',
  },
  {
    id: '2',
    name: 'Large Transaction',
    condition: 'Transfer > 10,000 MON',
    status: 'triggered',
    timestamp: '2 hours ago',
  },
  {
    id: '3',
    name: 'Sentiment Shift',
    condition: 'Positive sentiment > 80%',
    status: 'active',
  },
];

export function AlertsList() {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Active Alerts</h3>
        <button className="text-sm text-purple-500 hover:text-purple-400">
          Create New
        </button>
      </div>

      <div className="space-y-3">
        {mockAlerts.map((alert) => (
          <div
            key={alert.id}
            className="bg-gray-900 rounded-lg p-4 border border-gray-700"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                {alert.status === 'active' ? (
                  <BellAlertIcon className="h-5 w-5 text-purple-500 mt-0.5" />
                ) : (
                  <CheckCircleIcon className="h-5 w-5 text-green-500 mt-0.5" />
                )}
                <div>
                  <p className="text-sm font-medium text-white">{alert.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{alert.condition}</p>
                  {alert.timestamp && (
                    <p className="text-xs text-gray-500 mt-1">Triggered {alert.timestamp}</p>
                  )}
                </div>
              </div>
              <span
                className={`text-xs px-2 py-1 rounded ${
                  alert.status === 'active'
                    ? 'bg-purple-900 text-purple-300'
                    : 'bg-green-900 text-green-300'
                }`}
              >
                {alert.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
