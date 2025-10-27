'use client';

import { CheckIcon } from '@heroicons/react/24/outline';

interface SubscriptionTier {
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
}

const tiers: SubscriptionTier[] = [
  {
    name: 'Free',
    price: '0 MON',
    features: [
      'Basic on-chain data',
      'Limited alerts (3)',
      'Daily sentiment reports',
      'Community support',
    ],
  },
  {
    name: 'Pro',
    price: '50 MON/month',
    features: [
      'Real-time on-chain data',
      'Unlimited alerts',
      'Advanced sentiment analysis',
      'Predictive analytics',
      'Priority support',
      'API access',
    ],
    recommended: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    features: [
      'Everything in Pro',
      'Custom data feeds',
      'Dedicated support',
      'White-label options',
      'SLA guarantees',
      'Custom integrations',
    ],
  },
];

export function SubscriptionCard() {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h3 className="text-lg font-semibold text-white mb-6">Subscription Plans</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`bg-gray-900 rounded-lg p-6 border ${
              tier.recommended ? 'border-purple-500' : 'border-gray-700'
            } relative`}
          >
            {tier.recommended && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-purple-600 text-white text-xs px-3 py-1 rounded-full">
                  Recommended
                </span>
              </div>
            )}
            
            <h4 className="text-xl font-bold text-white mb-2">{tier.name}</h4>
            <p className="text-2xl font-bold text-purple-500 mb-6">{tier.price}</p>
            
            <ul className="space-y-3 mb-6">
              {tier.features.map((feature, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>
            
            <button
              className={`w-full py-2 rounded-lg font-medium transition-colors ${
                tier.recommended
                  ? 'bg-purple-600 text-white hover:bg-purple-700'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
              }`}
            >
              {tier.name === 'Free' ? 'Current Plan' : tier.name === 'Enterprise' ? 'Contact Sales' : 'Subscribe'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
