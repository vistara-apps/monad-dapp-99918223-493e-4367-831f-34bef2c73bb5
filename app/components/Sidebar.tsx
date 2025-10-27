'use client';

import { useState } from 'react';
import { 
  ChartBarIcon, 
  BellAlertIcon, 
  NewspaperIcon, 
  CurrencyDollarIcon,
  ChatBubbleLeftRightIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';

interface NavItem {
  name: string;
  icon: any;
  href: string;
}

const navigation: NavItem[] = [
  { name: 'Dashboard', icon: ChartBarIcon, href: '#dashboard' },
  { name: 'On-Chain Data', icon: CurrencyDollarIcon, href: '#onchain' },
  { name: 'Sentiment Analysis', icon: ChatBubbleLeftRightIcon, href: '#sentiment' },
  { name: 'Alerts', icon: BellAlertIcon, href: '#alerts' },
  { name: 'News Feed', icon: NewspaperIcon, href: '#news' },
  { name: 'Settings', icon: Cog6ToothIcon, href: '#settings' },
];

export function Sidebar() {
  const [activeItem, setActiveItem] = useState('Dashboard');

  return (
    <aside className="w-64 bg-gray-900 border-r border-gray-800 min-h-screen">
      <nav className="p-4 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.name;
          
          return (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                setActiveItem(item.name);
              }}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.name}</span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
