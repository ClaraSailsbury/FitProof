import { useState } from "react";

interface NavbarProps {
  account?: string;
  chainId?: number;
  isMock: boolean;
  onConnect: () => void;
}

export default function Navbar({ account, isMock, onConnect }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-800/80 backdrop-blur-xl border-b border-electric-purple/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="absolute inset-0 bg-electric-purple/20 rounded-full blur-xl"></div>
              <div className="relative text-4xl">💪</div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-electric-purple to-neon-blue bg-clip-text text-transparent">
                FitProof
              </h1>
              <p className="text-xs text-gray-500">Privacy-First On-Chain Fitness</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {account ? (
              <>
                <div className="flex items-center space-x-3">
                  <div className="px-4 py-2 bg-dark-700/50 rounded-lg border border-electric-purple/30">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                      <span className="text-sm text-gray-300">
                        {account.slice(0, 6)}...{account.slice(-4)}
                      </span>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    isMock 
                      ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/30' 
                      : 'bg-electric-purple/20 text-electric-purple border border-electric-purple/30'
                  }`}>
                    {isMock ? '🧪 Mock' : '🌐 Sepolia'}
                  </div>
                </div>
              </>
            ) : (
              <button
                onClick={onConnect}
                className="group relative px-6 py-3 bg-gradient-to-r from-electric-purple to-neon-blue rounded-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(181,55,255,0.5)]"
              >
                <span className="relative z-10">Connect Wallet</span>
                <div className="absolute inset-0 bg-gradient-to-r from-electric-purple to-neon-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-700"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-electric-purple/20 bg-dark-800/95 backdrop-blur-xl">
          <div className="px-4 py-4 space-y-3">
            {account ? (
              <>
                <div className="p-3 bg-dark-700/50 rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">Wallet Address</div>
                  <div className="text-sm text-white">{account.slice(0, 10)}...{account.slice(-8)}</div>
                </div>
                <div className="flex items-center justify-between p-3 bg-dark-700/50 rounded-lg">
                  <span className="text-sm text-gray-400">Network</span>
                  <span className={`text-sm font-semibold ${isMock ? 'text-neon-blue' : 'text-electric-purple'}`}>
                    {isMock ? 'Mock' : 'Sepolia'}
                  </span>
                </div>
              </>
            ) : (
              <button
                onClick={onConnect}
                className="w-full px-6 py-3 bg-gradient-to-r from-electric-purple to-neon-blue rounded-lg font-semibold text-white"
              >
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}



