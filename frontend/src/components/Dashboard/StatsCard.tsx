interface StatsCardProps {
  icon: string;
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down';
  gradient?: string;
}

export default function StatsCard({ icon, label, value, change, trend, gradient }: StatsCardProps) {
  const gradientClass = gradient || 'from-electric-purple/20 to-neon-blue/20';
  
  return (
    <div className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${gradientClass} p-6 border border-white/10 hover:border-electric-purple/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(181,55,255,0.3)]`}>
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-electric-purple/0 to-neon-blue/0 group-hover:from-electric-purple/10 group-hover:to-neon-blue/10 transition-all duration-300"></div>
      
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className="text-4xl transform group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
          {change && trend && (
            <div className={`flex items-center space-x-1 text-sm font-semibold ${
              trend === 'up' ? 'text-success' : 'text-error'
            }`}>
              <span>{trend === 'up' ? '↑' : '↓'}</span>
              <span>{change}</span>
            </div>
          )}
        </div>
        
        <div className="text-3xl font-bold text-white mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          {value}
        </div>
        
        <div className="text-sm text-gray-400">{label}</div>
      </div>

      {/* Animated border */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
           style={{
             background: 'linear-gradient(90deg, transparent, rgba(181,55,255,0.5), transparent)',
             backgroundSize: '200% 100%',
             animation: 'shimmer 2s infinite',
           }}>
      </div>
    </div>
  );
}



