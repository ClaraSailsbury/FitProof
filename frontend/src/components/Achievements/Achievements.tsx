import { useMemo } from 'react';

const achievementsConfig = [
  { id: 0, icon: '🥉', name: 'Beginner', description: 'Complete first check-in', threshold: 100, level: 'bronze' },
  { id: 1, icon: '🥈', name: 'Persistent', description: 'Accumulate 500 points', threshold: 500, level: 'silver' },
  { id: 2, icon: '🥇', name: 'Challenger', description: 'Accumulate 1000 points', threshold: 1000, level: 'gold' },
  { id: 3, icon: '💎', name: 'Master', description: 'Accumulate 5000 points', threshold: 5000, level: 'diamond' },
  { id: 4, icon: '👑', name: 'Legend', description: 'Accumulate 10000 points', threshold: 10000, level: 'legendary' },
];

interface AchievementsProps {
  totalScore: number | undefined;
}

export default function Achievements({ totalScore = 0 }: AchievementsProps) {
  // Calculate unlock status based on total score
  const achievements = useMemo(() => {
    return achievementsConfig.map(achievement => ({
      ...achievement,
      unlocked: (totalScore || 0) >= achievement.threshold,
      progress: Math.min(((totalScore || 0) / achievement.threshold) * 100, 100),
    }));
  }, [totalScore]);

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalCount = achievements.length;
  const completionRate = Math.round((unlockedCount / totalCount) * 100);

  // Find next achievement
  const nextAchievement = achievements.find(a => !a.unlocked);
  const nextAchievementProgress = nextAchievement 
    ? Math.round(((totalScore || 0) / nextAchievement.threshold) * 100)
    : 100;
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-white via-electric-purple to-neon-blue bg-clip-text text-transparent">
          Achievements
        </h1>
        <p className="text-gray-400">Unlock badges and showcase your strength</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-gradient-to-br from-electric-purple/20 to-electric-purple/5 p-6 border border-electric-purple/30">
          <div className="text-4xl mb-3">🏆</div>
          <div className="text-3xl font-bold text-white mb-1">{unlockedCount} / {totalCount}</div>
          <div className="text-sm text-gray-400">Unlocked Achievements</div>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-blue/5 p-6 border border-neon-blue/30">
          <div className="text-4xl mb-3">⭐</div>
          <div className="text-3xl font-bold text-white mb-1">{completionRate}%</div>
          <div className="text-sm text-gray-400">Completion Rate</div>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-success/20 to-success/5 p-6 border border-success/30">
          <div className="text-4xl mb-3">🎯</div>
          <div className="text-3xl font-bold text-white mb-1">
            {nextAchievement ? nextAchievement.threshold - (totalScore || 0) : 0}
          </div>
          <div className="text-sm text-gray-400">Points to Next Achievement</div>
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`group relative rounded-2xl p-6 border-2 transition-all duration-300 ${
              achievement.unlocked
                ? 'bg-gradient-to-br from-electric-purple/20 to-neon-blue/20 border-electric-purple hover:shadow-[0_0_30px_rgba(181,55,255,0.4)]'
                : 'bg-dark-800/50 border-dark-600 opacity-60'
            }`}
          >
            {/* Badge Icon */}
            <div className={`relative mb-4 ${achievement.unlocked ? 'animate-bounce-slow' : ''}`}>
              <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center text-5xl ${
                achievement.unlocked
                  ? 'bg-gradient-to-br from-electric-purple/30 to-neon-blue/30'
                  : 'bg-dark-700'
              }`}>
                {achievement.unlocked ? achievement.icon : '🔒'}
              </div>
              {achievement.unlocked && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center text-xs">
                  ✓
                </div>
              )}
            </div>

            {/* Achievement Info */}
            <div className="text-center">
              <h3 className="text-xl font-bold text-white mb-2">{achievement.name}</h3>
              <p className="text-sm text-gray-400 mb-4">{achievement.description}</p>
              
              {achievement.threshold > 0 && (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Progress</span>
                    <span>{Math.round(achievement.progress)}%</span>
                  </div>
                  <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        achievement.unlocked
                          ? 'bg-gradient-to-r from-electric-purple to-neon-blue'
                          : 'bg-dark-600'
                      }`}
                      style={{ width: `${achievement.progress}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-500">
                    {achievement.unlocked 
                      ? 'Unlocked' 
                      : `${achievement.threshold - (totalScore || 0)} points needed`}
                  </div>
                </div>
              )}

              {achievement.unlocked && (
                <button className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-electric-purple to-neon-blue rounded-lg text-sm font-semibold text-white hover:shadow-[0_0_20px_rgba(181,55,255,0.5)] transition-all duration-300">
                  View NFT
                </button>
              )}
            </div>

            {/* Level Badge */}
            <div className={`absolute top-4 right-4 px-2 py-1 rounded-full text-xs font-semibold ${
              achievement.level === 'bronze' ? 'bg-orange-500/20 text-orange-400' :
              achievement.level === 'silver' ? 'bg-gray-400/20 text-gray-300' :
              achievement.level === 'gold' ? 'bg-yellow-500/20 text-yellow-400' :
              achievement.level === 'diamond' ? 'bg-blue-400/20 text-blue-300' :
              achievement.level === 'legendary' ? 'bg-purple-500/20 text-purple-300' :
              'bg-electric-purple/20 text-electric-purple'
            }`}>
              {achievement.level.toUpperCase()}
            </div>
          </div>
        ))}
      </div>

      {/* NFT Gallery */}
      <div className="rounded-2xl bg-gradient-to-br from-dark-800/50 to-dark-700/50 p-6 border border-electric-purple/20">
        <h3 className="text-xl font-bold text-white mb-4">My NFT Badges</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {achievements.filter(a => a.unlocked).map((achievement) => (
            <div
              key={achievement.id}
              className="aspect-square rounded-xl bg-gradient-to-br from-electric-purple/20 to-neon-blue/20 border border-electric-purple/30 flex items-center justify-center text-5xl hover:scale-110 transition-transform duration-300 cursor-pointer"
            >
              {achievement.icon}
            </div>
          ))}
        </div>
        {achievements.filter(a => a.unlocked).length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <div className="text-6xl mb-4">🏆</div>
            <p>No badges unlocked yet</p>
            <p className="text-sm mt-2">Start training to unlock your first achievement!</p>
          </div>
        )}
      </div>

      {/* Next Achievement */}
      {nextAchievement && (
        <div className="rounded-2xl bg-gradient-to-br from-dark-800/80 to-dark-700/80 p-6 border border-neon-blue/30">
          <div className="flex items-start space-x-4">
            <div className="text-4xl">🎯</div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white mb-2">Next Achievement</h3>
              <p className="text-gray-400 text-sm mb-3">
                {nextAchievement.threshold - (totalScore || 0)} more points to unlock the 「{nextAchievement.icon} {nextAchievement.name}」 badge! Keep going!
              </p>
              <div className="flex items-center space-x-2">
                <div className="flex-1 h-3 bg-dark-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-electric-purple to-neon-blue rounded-full transition-all duration-500"
                    style={{ width: `${nextAchievementProgress}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-400">{nextAchievementProgress}%</span>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {!nextAchievement && (
        <div className="rounded-2xl bg-gradient-to-br from-dark-800/80 to-dark-700/80 p-6 border border-success/30">
          <div className="flex items-start space-x-4">
            <div className="text-4xl">🎉</div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white mb-2">All Complete!</h3>
              <p className="text-gray-400 text-sm">
                Congratulations! You've unlocked all achievement badges! You are a fitness legend!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

