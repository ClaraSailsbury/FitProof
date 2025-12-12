// Mock leaderboard data
const leaderboardData = [
  { rank: 1, address: '0xf39F...2266', score: 8520, badge: '👑' },
  { rank: 2, address: '0x70997...A17', score: 7890, badge: '🥈' },
  { rank: 3, address: '0x3C44...3F42', score: 7320, badge: '🥉' },
  { rank: 4, address: '0x90F7...F643', score: 6580, badge: '' },
  { rank: 5, address: '0x15d3...6DC3', score: 5920, badge: '' },
  { rank: 6, address: '0x9965...BD7B', score: 5440, badge: '' },
  { rank: 7, address: '0x976E...6853', score: 4890, badge: '' },
  { rank: 8, address: '0x14dC...F11E', score: 4320, badge: '' },
  { rank: 9, address: '0x23618...4CB', score: 3850, badge: '' },
  { rank: 10, address: '0x142...5BA2', score: 3420, badge: '' },
];

export default function Leaderboard() {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-white via-electric-purple to-neon-blue bg-clip-text text-transparent">
          Global Leaderboard
        </h1>
        <p className="text-gray-400">Only shows total score rankings, protecting workout details</p>
      </div>

      {/* Top 3 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {leaderboardData.slice(0, 3).map((user, index) => (
          <div
            key={user.rank}
            className={`relative rounded-2xl p-6 border-2 transition-all duration-300 ${
              index === 0
                ? 'bg-gradient-to-br from-yellow-500/20 to-yellow-500/5 border-yellow-500/50 shadow-[0_0_30px_rgba(234,179,8,0.3)]'
                : index === 1
                ? 'bg-gradient-to-br from-gray-400/20 to-gray-400/5 border-gray-400/50'
                : 'bg-gradient-to-br from-orange-500/20 to-orange-500/5 border-orange-500/50'
            }`}
          >
            {/* Rank Badge */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
                index === 0
                  ? 'bg-gradient-to-br from-yellow-500/30 to-yellow-600/30'
                  : index === 1
                  ? 'bg-gradient-to-br from-gray-400/30 to-gray-500/30'
                  : 'bg-gradient-to-br from-orange-500/30 to-orange-600/30'
              }`}>
                {user.badge}
              </div>
            </div>

            <div className="text-center mt-4">
              <div className="text-sm text-gray-500 mb-1">#{user.rank}</div>
              <div className="font-mono text-sm text-gray-400 mb-3">{user.address}</div>
              <div className="text-3xl font-bold text-white mb-1">{user.score.toLocaleString()}</div>
              <div className="text-xs text-gray-500">Total Score</div>
            </div>
          </div>
        ))}
      </div>

      {/* Full Leaderboard */}
      <div className="rounded-2xl bg-gradient-to-br from-dark-800/50 to-dark-700/50 p-6 border border-electric-purple/20">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">Full Leaderboard</h3>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-400">Live Updates</span>
          </div>
        </div>

        <div className="space-y-2">
          {leaderboardData.map((user, index) => (
            <div
              key={user.rank}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-300 hover:border-electric-purple/50 ${
                index < 3
                  ? 'bg-gradient-to-r from-electric-purple/10 to-neon-blue/10 border-electric-purple/30'
                  : 'bg-dark-700/30 border-dark-600'
              }`}
            >
              <div className="flex items-center space-x-4 flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  index < 3
                    ? 'bg-gradient-to-br from-electric-purple/30 to-neon-blue/30 text-white'
                    : 'bg-dark-600 text-gray-400'
                }`}>
                  {user.rank}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-sm text-white">{user.address}</span>
                    {user.badge && <span className="text-xl">{user.badge}</span>}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-white">{user.score.toLocaleString()}</div>
                <div className="text-xs text-gray-500">pts</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* User Rank (if available) */}
      <div className="rounded-2xl bg-gradient-to-br from-dark-800/80 to-dark-700/80 p-6 border border-neon-blue/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-electric-purple/30 to-neon-blue/30 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">#42</span>
            </div>
            <div>
              <div className="font-semibold text-white mb-1">Your Rank</div>
              <div className="text-sm text-gray-400">Keep going, push forward!</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-white">850</div>
            <div className="text-xs text-gray-500">Total Score</div>
          </div>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="rounded-2xl bg-gradient-to-br from-dark-800/80 to-dark-700/80 p-6 border border-electric-purple/30">
        <div className="flex items-start space-x-4">
          <div className="text-4xl">🛡️</div>
          <div>
            <h3 className="text-lg font-bold text-white mb-2">Privacy Protection</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              The leaderboard only displays total score rankings and does not show any workout details. All users' individual workout data is encrypted with FHE and completely confidential.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}



