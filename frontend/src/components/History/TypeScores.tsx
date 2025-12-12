import { useState } from 'react';

const workoutTypeMap: Record<number, { icon: string; label: string; color: string }> = {
  0: { icon: '🤸', label: 'Push-ups', color: 'from-orange-500/20 to-orange-600/20' },
  1: { icon: '🏃', label: 'Running', color: 'from-blue-500/20 to-blue-600/20' },
  2: { icon: '🚴', label: 'Cycling', color: 'from-green-500/20 to-green-600/20' },
  3: { icon: '🏋️', label: 'Strength Training', color: 'from-purple-500/20 to-purple-600/20' },
};

interface TypeScoresProps {
  typeScores: Record<number, { handle: string; clear?: number }>;
  decryptTypeScore: (type: number) => void;
  isDecryptingType: number | null;
}

export default function TypeScores({ typeScores, decryptTypeScore, isDecryptingType }: TypeScoresProps) {
  const [expandedType, setExpandedType] = useState<number | null>(null);

  const hasAnyData = Object.keys(typeScores).length > 0;

  if (!hasAnyData) {
    return (
      <div className="rounded-2xl bg-gradient-to-br from-dark-800/50 to-dark-700/50 p-6 border border-electric-purple/20">
        <h3 className="text-xl font-bold text-white mb-4">Statistics by Type</h3>
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-2">📊</div>
          <p>No workout data yet</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-gradient-to-br from-dark-800/50 to-dark-700/50 p-6 border border-electric-purple/20">
      <h3 className="text-xl font-bold text-white mb-4">Total Score by Type</h3>
      <p className="text-sm text-gray-400 mb-4">Click to decrypt and view cumulative scores for each workout type</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(typeScores).map(([typeStr, score]) => {
          const type = Number(typeStr);
          const typeInfo = workoutTypeMap[type] || workoutTypeMap[0];
          const isExpanded = expandedType === type;
          const isDecrypting = isDecryptingType === type;

          return (
            <div
              key={type}
              className={`rounded-xl p-4 border-2 transition-all duration-300 ${
                isExpanded
                  ? 'bg-gradient-to-br ' + typeInfo.color + ' border-electric-purple/50 shadow-[0_0_20px_rgba(181,55,255,0.3)]'
                  : 'bg-dark-700/30 border-dark-600 hover:border-electric-purple/30'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{typeInfo.icon}</div>
                  <div>
                    <div className="font-semibold text-white">{typeInfo.label}</div>
                    <div className="text-xs text-gray-500">Cumulative Score</div>
                  </div>
                </div>
                {score.clear !== undefined && (
                  <div className="text-2xl font-bold text-white">
                    {score.clear.toLocaleString()}
                  </div>
                )}
              </div>

              {score.clear === undefined ? (
                <button
                  onClick={() => {
                    setExpandedType(type);
                    decryptTypeScore(type);
                  }}
                  disabled={isDecrypting}
                  className="w-full px-4 py-2 bg-gradient-to-r from-electric-purple to-neon-blue rounded-lg font-semibold text-white hover:shadow-[0_0_20px_rgba(181,55,255,0.5)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDecrypting ? '🔓 Decrypting...' : '🔓 Decrypt'}
                </button>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Decrypted</span>
                    <span className="text-success font-semibold">✓ {score.clear.toLocaleString()} pts</span>
                  </div>
                  <button
                    onClick={() => setExpandedType(isExpanded ? null : type)}
                    className="w-full px-4 py-2 bg-dark-600/50 hover:bg-dark-600 rounded-lg text-sm text-gray-300 transition-colors"
                  >
                    {isExpanded ? 'Collapse' : 'View Details'}
                  </button>
                </div>
              )}

              {isExpanded && score.clear !== undefined && (
                <div className="mt-3 pt-3 border-t border-electric-purple/20">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Workout Type</span>
                      <span className="text-white">{typeInfo.label}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Cumulative Score</span>
                      <span className="text-white font-semibold">{score.clear.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Status</span>
                      <span className="text-success">Decrypted</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 p-3 bg-electric-purple/10 border border-electric-purple/30 rounded-lg">
        <p className="text-xs text-electric-purple">
          💡 Tip: The total score for each workout type is encrypted and needs to be decrypted separately. Individual workout values cannot be decrypted, which is a core privacy protection feature.
        </p>
      </div>
    </div>
  );
}



