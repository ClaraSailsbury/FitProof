import { useEffect } from "react";
import StatsCard from "./StatsCard";
import ScoreChart from "./ScoreChart";

type FitProofType = {
  totalScore: number | undefined;
  recordCount: number;
  userRecords?: { timestamps: bigint[] };
  canDecrypt: boolean;
  decryptTotalScore: () => void;
  refreshTotalScore: () => void;
  isDecrypting: boolean;
  isRefreshing: boolean;
  message: string;
};

export default function Dashboard({ fitProof }: { fitProof: FitProofType }) {
  useEffect(() => {
    fitProof.refreshTotalScore();
  }, []);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-electric-purple/20 via-dark-800 to-neon-blue/20 p-8 border border-electric-purple/30">
        <div className="absolute top-0 right-0 w-64 h-64 bg-electric-purple/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-blue/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-white via-electric-purple to-neon-blue bg-clip-text text-transparent">
            Welcome Back!
          </h1>
          <p className="text-gray-400 mb-6">Continue your fitness journey with privacy protection</p>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={fitProof.decryptTotalScore}
              disabled={!fitProof.canDecrypt || fitProof.isDecrypting}
              className="group relative px-8 py-4 bg-gradient-to-r from-electric-purple to-neon-blue rounded-xl font-semibold text-white overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(181,55,255,0.5)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span>{fitProof.isDecrypting ? '🔓 Decrypting...' : '🔓 Decrypt Total Score'}</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-electric-purple to-neon-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
            </button>
            
            <button
              onClick={fitProof.refreshTotalScore}
              disabled={fitProof.isRefreshing}
              className="px-6 py-4 bg-dark-700/50 hover:bg-dark-600/50 border border-electric-purple/30 rounded-xl font-semibold text-white transition-all duration-300 disabled:opacity-50"
            >
              {fitProof.isRefreshing ? '🔄 Refreshing...' : '🔄 Refresh Data'}
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          icon="⚡"
          label="Total Score"
          value={fitProof.totalScore !== undefined ? fitProof.totalScore.toLocaleString() : '---'}
          gradient="from-electric-purple/20 to-electric-purple/5"
        />
        <StatsCard
          icon="📅"
          label="Check-ins"
          value={fitProof.recordCount}
          gradient="from-neon-blue/20 to-neon-blue/5"
        />
        <StatsCard
          icon="🔥"
          label="Streak"
          value="7"
          change="+2"
          trend="up"
          gradient="from-success/20 to-success/5"
        />
        <StatsCard
          icon="🎯"
          label="Completion Rate"
          value="85%"
          change="+5%"
          trend="up"
          gradient="from-warning/20 to-warning/5"
        />
      </div>

      {/* Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ScoreChart recordCount={fitProof.recordCount} userRecords={fitProof.userRecords} />
        
        {/* Quick Actions */}
        <div className="rounded-2xl bg-gradient-to-br from-dark-800/50 to-dark-700/50 p-6 border border-electric-purple/20">
          <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-4 bg-dark-700/50 hover:bg-dark-600/50 rounded-xl border border-electric-purple/20 hover:border-electric-purple/50 transition-all duration-300 group">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">✅</span>
                <div className="text-left">
                  <div className="font-semibold text-white">Check In Today</div>
                  <div className="text-xs text-gray-500">Record your workout</div>
                </div>
              </div>
              <span className="text-electric-purple group-hover:translate-x-1 transition-transform">→</span>
            </button>
            
            <button className="w-full flex items-center justify-between p-4 bg-dark-700/50 hover:bg-dark-600/50 rounded-xl border border-electric-purple/20 hover:border-electric-purple/50 transition-all duration-300 group">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">🏆</span>
                <div className="text-left">
                  <div className="font-semibold text-white">View Achievements</div>
                  <div className="text-xs text-gray-500">Unlock new badges</div>
                </div>
              </div>
              <span className="text-electric-purple group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>
      </div>

      {/* Message Display */}
      {fitProof.message && (
        <div className="rounded-2xl bg-dark-800/50 backdrop-blur-xl p-6 border border-electric-purple/30 animate-slideIn">
          <div className="flex items-start space-x-3">
            <span className="text-2xl">💬</span>
            <div className="flex-1">
              <div className="font-semibold text-white mb-1">System Message</div>
              <p className="text-gray-300 text-sm leading-relaxed">{fitProof.message}</p>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Info */}
      <div className="rounded-2xl bg-gradient-to-br from-dark-800/80 to-dark-700/80 p-6 border border-electric-purple/20">
        <div className="flex items-start space-x-4">
          <div className="text-4xl">🔐</div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-3">Privacy Protection</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="flex items-start space-x-2">
                <span className="text-success">✓</span>
                <span className="text-gray-300 text-sm">Individual workout values are fully encrypted and invisible on-chain</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-success">✓</span>
                <span className="text-gray-300 text-sm">Only you can decrypt the total score</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-success">✓</span>
                <span className="text-gray-300 text-sm">Cannot reverse-engineer individual data from total score</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-success">✓</span>
                <span className="text-gray-300 text-sm">All data stored on-chain, decentralized</span>
              </div>
            </div>
            <div className="bg-electric-purple/10 border border-electric-purple/30 rounded-lg p-4">
              <p className="text-sm text-electric-purple mb-2">
                <strong>🔓 About Decryption:</strong>
              </p>
              <ul className="text-xs text-gray-300 space-y-1 ml-4">
                <li>• <strong>Total score can be decrypted:</strong> Click the "Decrypt Total Score" button to view cumulative points</li>
                <li>• <strong>Individual data cannot be decrypted:</strong> For privacy protection, individual workout values are not authorized for decryption. This is a core privacy feature of FHEVM</li>
                <li>• <strong>Workout types are visible:</strong> Workout types (Push-ups/Running, etc.) are public fields used for display and do not affect privacy</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

