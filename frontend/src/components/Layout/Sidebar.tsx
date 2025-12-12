interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const menuItems = [
  { id: 'dashboard', icon: '📊', label: 'Dashboard', description: 'Overview' },
  { id: 'checkin', icon: '✅', label: 'Check-In', description: 'Record Workout' },
  { id: 'history', icon: '📈', label: 'History', description: 'Workout History' },
  { id: 'achievements', icon: '🏆', label: 'Achievements', description: 'Badges' },
  { id: 'leaderboard', icon: '👑', label: 'Leaderboard', description: 'Rankings' },
];

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <aside className="hidden lg:block fixed left-0 top-20 h-[calc(100vh-5rem)] w-72 bg-dark-800/50 backdrop-blur-xl border-r border-electric-purple/20 p-6">
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`group w-full flex items-center space-x-4 px-4 py-4 rounded-xl transition-all duration-300 ${
              activeTab === item.id
                ? 'bg-gradient-to-r from-electric-purple/20 to-neon-blue/20 border border-electric-purple/50 shadow-[0_0_20px_rgba(181,55,255,0.3)]'
                : 'hover:bg-dark-700/50 border border-transparent'
            }`}
          >
            <div className={`text-3xl transition-transform duration-300 ${
              activeTab === item.id ? 'scale-110' : 'group-hover:scale-110'
            }`}>
              {item.icon}
            </div>
            <div className="flex-1 text-left">
              <div className={`font-semibold transition-colors ${
                activeTab === item.id ? 'text-white' : 'text-gray-400 group-hover:text-white'
              }`}>
                {item.label}
              </div>
              <div className="text-xs text-gray-500">{item.description}</div>
            </div>
            {activeTab === item.id && (
              <div className="w-1 h-8 bg-gradient-to-b from-electric-purple to-neon-blue rounded-full"></div>
            )}
          </button>
        ))}
      </nav>

      {/* Stats Card */}
      <div className="mt-8 p-4 bg-gradient-to-br from-dark-700/50 to-dark-800/50 rounded-xl border border-electric-purple/20">
        <div className="text-xs text-gray-500 mb-2">Weekly Goal</div>
        <div className="flex items-end justify-between">
          <div className="text-2xl font-bold text-white">5/7</div>
          <div className="text-xs text-success">71%</div>
        </div>
        <div className="mt-2 h-2 bg-dark-600 rounded-full overflow-hidden">
          <div className="h-full w-[71%] bg-gradient-to-r from-electric-purple to-neon-blue rounded-full"></div>
        </div>
      </div>
    </aside>
  );
}



