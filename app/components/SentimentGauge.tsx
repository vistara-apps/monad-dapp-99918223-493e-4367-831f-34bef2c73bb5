'use client';

export function SentimentGauge() {
  const sentimentScore = 72; // 0-100

  const getColor = (score: number) => {
    if (score >= 70) return 'text-green-500';
    if (score >= 40) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getLabel = (score: number) => {
    if (score >= 70) return 'Bullish';
    if (score >= 40) return 'Neutral';
    return 'Bearish';
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h3 className="text-lg font-semibold text-white mb-4">Market Sentiment</h3>
      
      <div className="flex flex-col items-center">
        <div className="relative w-48 h-48">
          <svg className="transform -rotate-90 w-48 h-48">
            <circle
              cx="96"
              cy="96"
              r="80"
              stroke="#374151"
              strokeWidth="12"
              fill="none"
            />
            <circle
              cx="96"
              cy="96"
              r="80"
              stroke={sentimentScore >= 70 ? '#10B981' : sentimentScore >= 40 ? '#F59E0B' : '#EF4444'}
              strokeWidth="12"
              fill="none"
              strokeDasharray={`${(sentimentScore / 100) * 502.4} 502.4`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-4xl font-bold ${getColor(sentimentScore)}`}>
              {sentimentScore}
            </span>
            <span className="text-sm text-gray-400 mt-1">Score</span>
          </div>
        </div>
        
        <div className="mt-4 text-center">
          <p className={`text-xl font-semibold ${getColor(sentimentScore)}`}>
            {getLabel(sentimentScore)}
          </p>
          <p className="text-sm text-gray-400 mt-1">Based on 1,247 social signals</p>
        </div>
      </div>
    </div>
  );
}
