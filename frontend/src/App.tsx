import { useState } from "react";
import { useWallet } from "./hooks/useWallet";
import { useFhevm } from "./hooks/useFhevm";
import { useFitProof } from "./hooks/useFitProof";
import { InMemoryStorage } from "./fhevm/GenericStringStorage";
import Navbar from "./components/Layout/Navbar";
import Sidebar from "./components/Layout/Sidebar";
import Dashboard from "./components/Dashboard/Dashboard";
import CheckIn from "./components/CheckIn/CheckIn";
import History from "./components/History/History";
import Achievements from "./components/Achievements/Achievements";
import Leaderboard from "./components/Leaderboard/Leaderboard";

function App() {
  const { provider, accounts, chainId, signer, isConnected, connect } = useWallet();
  const [activeTab, setActiveTab] = useState<"dashboard" | "checkin" | "history" | "achievements" | "leaderboard">("dashboard");

  const isMock = chainId === 31337;
  const mockChains = isMock ? { 31337: "http://localhost:8545" } : undefined;

  const {
    instance: fhevmInstance,
    status: fhevmStatus,
    error: fhevmError,
  } = useFhevm({
    provider,
    chainId,
    initialMockChains: mockChains,
    enabled: isConnected,
  });

  const [fhevmDecryptionSignatureStorage] = useState(() => new InMemoryStorage());

  const fitProof = useFitProof({
    instance: fhevmInstance,
    fhevmDecryptionSignatureStorage,
    provider,
    chainId,
    signer,
  });

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 flex items-center justify-center relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-purple rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 text-center max-w-md mx-auto px-6">
          <div className="mb-8">
            <div className="text-8xl mb-6 animate-bounce">💪</div>
            <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-electric-purple via-neon-blue to-electric-purple bg-clip-text text-transparent animate-gradient">
              FitProof
            </h1>
            <p className="text-xl text-gray-400 mb-2">Privacy-First Fitness Check-in DApp</p>
            <p className="text-sm text-gray-500">Powered by FHEVM Fully Homomorphic Encryption</p>
          </div>
          
          <button
            onClick={connect}
            className="group relative px-12 py-5 bg-gradient-to-r from-electric-purple to-neon-blue rounded-2xl font-bold text-white text-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_50px_rgba(181,55,255,0.6)] hover:scale-105"
          >
            <span className="relative z-10">🔗 Connect MetaMask</span>
            <div className="absolute inset-0 bg-gradient-to-r from-electric-purple to-neon-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
          </button>

          <div className="mt-12 grid grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-dark-800/50 rounded-xl border border-electric-purple/20">
              <div className="text-2xl mb-1">🔐</div>
              <div className="text-xs text-gray-400">Fully Encrypted</div>
            </div>
            <div className="p-4 bg-dark-800/50 rounded-xl border border-electric-purple/20">
              <div className="text-2xl mb-1">⚡</div>
              <div className="text-xs text-gray-400">On-Chain Storage</div>
            </div>
            <div className="p-4 bg-dark-800/50 rounded-xl border border-electric-purple/20">
              <div className="text-2xl mb-1">🏆</div>
              <div className="text-xs text-gray-400">NFT Achievements</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 relative">
      {/* Background decoration */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-electric-purple rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-blue rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <Navbar
        account={accounts[0]}
        chainId={chainId}
        isMock={isMock}
        onConnect={connect}
      />

      <Sidebar activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab as typeof activeTab)} />

      <main className="lg:ml-72 pt-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Status Messages */}
          {fhevmStatus === "loading" && (
            <div className="mb-6 rounded-2xl bg-dark-800/50 backdrop-blur-xl p-4 border border-neon-blue/30 animate-pulse">
              <div className="flex items-center space-x-3">
                <div className="animate-spin text-2xl">⚙️</div>
                <p className="text-gray-300">Initializing FHEVM encryption environment...</p>
              </div>
            </div>
          )}

          {fhevmError && (
            <div className="mb-6 rounded-2xl bg-red-900/30 border border-red-700 p-4 animate-slideIn">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">⚠️</span>
                <p className="text-red-400">FHEVM Error: {fhevmError.message}</p>
              </div>
            </div>
          )}

          {!fitProof.isDeployed && (
            <div className="mb-6 rounded-2xl bg-yellow-900/30 border border-yellow-700 p-4 animate-slideIn">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">🚧</span>
                <p className="text-yellow-400">Contract not deployed to current network</p>
              </div>
            </div>
          )}

          {/* Page Content */}
          {activeTab === "dashboard" && <Dashboard fitProof={fitProof} />}
          {activeTab === "checkin" && <CheckIn fitProof={fitProof} />}
          {activeTab === "history" && (
            <History 
              userRecords={fitProof.userRecords} 
              recordCount={fitProof.recordCount}
              typeScores={fitProof.typeScores}
              decryptTypeScore={fitProof.decryptTypeScore}
              isDecryptingType={fitProof.isDecryptingType}
            />
          )}
          {activeTab === "achievements" && <Achievements totalScore={fitProof.totalScore} />}
          {activeTab === "leaderboard" && <Leaderboard />}
        </div>
      </main>
    </div>
  );
}

export default App;

