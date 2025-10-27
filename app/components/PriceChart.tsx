'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
  { time: '00:00', price: 0.85 },
  { time: '04:00', price: 0.88 },
  { time: '08:00', price: 0.82 },
  { time: '12:00', price: 0.91 },
  { time: '16:00', price: 0.95 },
  { time: '20:00', price: 0.92 },
  { time: '24:00', price: 0.98 },
];

export function PriceChart() {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white mb-1">MON Price (24h)</h3>
        <p className="text-sm text-gray-400">Real-time price tracking</p>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={mockData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="time" 
            stroke="#9CA3AF"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="#9CA3AF"
            style={{ fontSize: '12px' }}
            domain={['dataMin - 0.05', 'dataMax + 0.05']}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1F2937', 
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#fff'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke="#9333EA" 
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
