import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { useMemo } from 'react';
import TypeScores from './TypeScores';

interface HistoryProps {
  userRecords?: { timestamps: bigint[]; workoutTypes: number[]; recordCount: number };
  recordCount: number;
  typeScores?: Record<number, { handle: string; clear?: number }>;
  decryptTypeScore?: (type: number) => void;
  isDecryptingType?: number | null;
}

// Workout type mapping
const workoutTypeMap: Record<number, { icon: string; label: string; unit: string }> = {
  0: { icon: '🤸', label: 'Push-ups', unit: 'times' },
  1: { icon: '🏃', label: 'Running', unit: 'minutes' },
  2: { icon: '🚴', label: 'Cycling', unit: 'minutes' },
  3: { icon: '🏋️', label: 'Strength Training', unit: 'times' },
};

export default function History({ userRecords, recordCount, typeScores, decryptTypeScore, isDecryptingType }: HistoryProps) {
  // Convert timestamps to chart data
  const weeklyData = useMemo(() => {
    if (!userRecords || userRecords.timestamps.length === 0) {
      return [];
    }

    // Get last 7 days of data
    const last7Days = userRecords.timestamps.slice(-7);
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    return last7Days.map((timestamp) => {
      const date = new Date(Number(timestamp) * 1000);
      const dayOfWeek = date.getDay();
      return {
        day: weekDays[dayOfWeek],
        value: 1, // Only show check-in status, not specific values
        date: date.toLocaleDateString('en-US'),
      };
    });
  }, [userRecords]);

  // Calculate statistics
  const stats = useMemo(() => {
    if (!userRecords || userRecords.timestamps.length === 0) {
      return {
        weekCount: 0,
        totalDays: 0,
        avgPerWeek: 0,
      };
    }

    const now = Date.now();
    const oneWeekAgo = now - 7 * 24 * 60 * 60 * 1000;
    
    const weekCount = userRecords.timestamps.filter(
      (ts) => Number(ts) * 1000 > oneWeekAgo
    ).length;

    return {
      weekCount,
      totalDays: userRecords.timestamps.length,
      avgPerWeek: weekCount,
    };
  }, [userRecords]);

  // Convert timestamps to activity list
  const activities = useMemo(() => {
    if (!userRecords || userRecords.timestamps.length === 0) {
      return [];
    }

    // Most recent records first
    const timestamps = userRecords.timestamps.slice(-10).reverse();
    const workoutTypes = userRecords.workoutTypes.slice(-10).reverse();
    
    return timestamps.map((timestamp, index) => {
      const date = new Date(Number(timestamp) * 1000);
      const workoutType = workoutTypeMap[workoutTypes[index]] || workoutTypeMap[0];
      return {
        date: date.toLocaleDateString('en-US'),
        type: `${workoutType.icon} ${workoutType.label}`,
        duration: 'Encrypted',
        encrypted: true,
      };
    });
  }, [userRecords]);

  const radarData = [
    { subject: 'Strength', value: 85, fullMark: 100 },
    { subject: 'Endurance', value: 90, fullMark: 100 },
    { subject: 'Flexibility', value: 75, fullMark: 100 },
    { subject: 'Speed', value: 80, fullMark: 100 },
    { subject: 'Power', value: 70, fullMark: 100 },
  ];
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-white via-electric-purple to-neon-blue bg-clip-text text-transparent">
          Workout History
        </h1>
        <p className="text-gray-400">Review your fitness journey</p>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-gradient-to-br from-success/20 to-success/5 p-6 border border-success/30">
          <div className="text-4xl mb-3">📈</div>
          <div className="text-3xl font-bold text-white mb-1">{stats.weekCount}</div>
          <div className="text-sm text-gray-400">Training Days This Week</div>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-electric-purple/20 to-electric-purple/5 p-6 border border-electric-purple/30">
          <div className="text-4xl mb-3">📅</div>
          <div className="text-3xl font-bold text-white mb-1">{stats.totalDays}</div>
          <div className="text-sm text-gray-400">Total Training Days</div>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-blue/5 p-6 border border-neon-blue/30">
          <div className="text-4xl mb-3">🔥</div>
          <div className="text-3xl font-bold text-white mb-1">{recordCount}</div>
          <div className="text-sm text-gray-400">Check-ins</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Bar Chart */}
        <div className="rounded-2xl bg-gradient-to-br from-dark-800/50 to-dark-700/50 p-6 border border-electric-purple/20">
          <h3 className="text-xl font-bold text-white mb-4">Training Intensity This Week</h3>
          {weeklyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyData}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#b537ff" stopOpacity={0.8}/>
                    <stop offset="100%" stopColor="#00f0ff" stopOpacity={0.8}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2f3647" />
                <XAxis dataKey="day" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1a1f2e', 
                    border: '1px solid #b537ff',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
                <Bar dataKey="value" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-gray-500">
              No data available
            </div>
          )}
        </div>

        {/* Radar Chart */}
        <div className="rounded-2xl bg-gradient-to-br from-dark-800/50 to-dark-700/50 p-6 border border-electric-purple/20">
          <h3 className="text-xl font-bold text-white mb-4">Ability Radar Chart</h3>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#2f3647" />
              <PolarAngleAxis dataKey="subject" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <PolarRadiusAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
              <Radar name="Ability" dataKey="value" stroke="#b537ff" fill="#b537ff" fillOpacity={0.6} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Timeline */}
      <div className="rounded-2xl bg-gradient-to-br from-dark-800/50 to-dark-700/50 p-6 border border-electric-purple/20">
        <h3 className="text-xl font-bold text-white mb-6">Recent Activities</h3>
        {activities.length > 0 ? (
          <div className="space-y-4">
            {activities.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-dark-700/30 rounded-xl border border-dark-600 hover:border-electric-purple/30 transition-all duration-300 group">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-electric-purple/20 to-neon-blue/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                    {activity.type.split(' ')[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{activity.type}</div>
                    <div className="text-sm text-gray-500">{activity.date}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="text-sm text-gray-400">{activity.duration}</div>
                  {activity.encrypted && (
                    <div className="px-3 py-1 bg-electric-purple/20 border border-electric-purple/30 rounded-full text-xs text-electric-purple">
                      🔒 Encrypted
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📭</div>
            <p className="text-gray-400">No workout records yet</p>
            <p className="text-sm text-gray-500 mt-2">Start checking in to record your fitness journey!</p>
          </div>
        )}
      </div>

      {/* Type Scores Section */}
      {typeScores && decryptTypeScore && (
        <TypeScores 
          typeScores={typeScores} 
          decryptTypeScore={decryptTypeScore}
          isDecryptingType={isDecryptingType || null}
        />
      )}

      {/* Privacy Notice */}
      <div className="rounded-2xl bg-gradient-to-br from-dark-800/80 to-dark-700/80 p-6 border border-neon-blue/30">
        <div className="flex items-start space-x-4">
          <div className="text-4xl">🛡️</div>
          <div>
            <h3 className="text-lg font-bold text-white mb-2">Privacy Protection</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-3">
              Charts display training trends and patterns, but do not show specific workout values. All individual workout data is encrypted with FHE, ensuring your workout details remain completely private.
            </p>
            <div className="bg-electric-purple/10 border border-electric-purple/30 rounded-lg p-3 mt-3">
              <p className="text-xs text-electric-purple">
                <strong>About Decryption:</strong> Individual workout values are stored encrypted. For privacy protection, individual data cannot be decrypted. Only the total score can be decrypted and viewed. This is a core privacy protection feature of FHEVM.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

