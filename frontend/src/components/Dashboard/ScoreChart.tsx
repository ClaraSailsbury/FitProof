import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useMemo } from 'react';

interface ScoreChartProps {
  recordCount: number;
  userRecords?: { timestamps: bigint[] };
}

export default function ScoreChart({ userRecords }: ScoreChartProps) {
  // Generate chart data from real timestamps
  const data = useMemo(() => {
    if (!userRecords || userRecords.timestamps.length === 0) {
      return [];
    }

    // Take recent data points (max 30)
    const recentTimestamps = userRecords.timestamps.slice(-30);
    
    return recentTimestamps.map((timestamp, index) => {
      const date = new Date(Number(timestamp) * 1000);
      return {
        day: date.toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' }),
        index: index + 1,
        timestamp: Number(timestamp),
      };
    });
  }, [userRecords]);

  if (data.length === 0) {
    return (
      <div className="rounded-2xl bg-gradient-to-br from-dark-800/50 to-dark-700/50 p-6 border border-electric-purple/20">
        <h3 className="text-xl font-bold text-white mb-4">Training Trend</h3>
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📊</div>
          <p className="text-gray-400">No workout data yet</p>
          <p className="text-sm text-gray-500 mt-2">Start checking in to track your progress!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-gradient-to-br from-dark-800/50 to-dark-700/50 p-6 border border-electric-purple/20">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Training Trend</h3>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-electric-purple rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-400">On-Chain Data</span>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <defs>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#b537ff" />
              <stop offset="100%" stopColor="#00f0ff" />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#2f3647" />
          <XAxis 
            dataKey="day" 
            stroke="#6b7280" 
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            dataKey="index"
            stroke="#6b7280" 
            style={{ fontSize: '12px' }}
            label={{ value: 'Check-ins', angle: -90, position: 'insideLeft', style: { fill: '#6b7280', fontSize: '12px' } }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1a1f2e', 
              border: '1px solid #b537ff',
              borderRadius: '8px',
              color: '#fff'
            }}
            formatter={(value: any, name: string) => {
              if (name === 'index') return [`Check-in #${value}`, 'Progress'];
              return [value, name];
            }}
          />
          <Line 
            type="monotone" 
            dataKey="index" 
            stroke="url(#lineGradient)" 
            strokeWidth={3}
            dot={{ fill: '#b537ff', r: 4 }}
            activeDot={{ r: 6, fill: '#00f0ff' }}
          />
        </LineChart>
      </ResponsiveContainer>
      
      <div className="mt-4 p-3 bg-dark-800/50 rounded-lg">
        <p className="text-xs text-gray-500 text-center">
          📊 Privacy Protection: Chart only shows check-in timepoints, not specific workout values
        </p>
      </div>
    </div>
  );
}
