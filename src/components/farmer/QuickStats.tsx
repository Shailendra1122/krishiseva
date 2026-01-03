import { Leaf, TrendingUp, AlertTriangle, Calendar, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatCard {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ElementType;
  color: 'success' | 'warning' | 'info' | 'accent';
  trend?: 'up' | 'down';
  trendValue?: string;
}

const stats: StatCard[] = [
  {
    title: 'Crop Health',
    value: 'Good',
    subtitle: 'Last checked 2 days ago',
    icon: Leaf,
    color: 'success',
    trend: 'up',
    trendValue: '12%',
  },
  {
    title: 'Market Trend',
    value: '+5.2%',
    subtitle: 'Wheat price increase',
    icon: TrendingUp,
    color: 'info',
    trend: 'up',
    trendValue: '₹45',
  },
  {
    title: 'Alerts',
    value: '2',
    subtitle: 'Weather warnings',
    icon: AlertTriangle,
    color: 'warning',
  },
  {
    title: 'Next Task',
    value: 'Fertilizer',
    subtitle: 'Due in 3 days',
    icon: Calendar,
    color: 'accent',
  },
];

const colorClasses = {
  success: 'bg-success/10 text-success border-success/20',
  warning: 'bg-warning/10 text-warning border-warning/20',
  info: 'bg-info/10 text-info border-info/20',
  accent: 'bg-accent/10 text-accent border-accent/20',
};

const bgGradients = {
  success: 'from-success/5 to-transparent',
  warning: 'from-warning/5 to-transparent',
  info: 'from-info/5 to-transparent',
  accent: 'from-accent/5 to-transparent',
};

const valueColors = {
  success: 'text-success',
  warning: 'text-warning',
  info: 'text-info',
  accent: 'text-accent',
};

export function QuickStats() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div 
            key={stat.title} 
            className={`card-elevated overflow-hidden group hover:scale-[1.02] transition-all duration-300 animate-fade-in`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className={`bg-gradient-to-br ${bgGradients[stat.color]} p-4`}>
              <div className="flex items-start justify-between mb-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${colorClasses[stat.color]} group-hover:scale-110 transition-transform`}>
                  <Icon className="h-5 w-5" />
                </div>
                {stat.trend && (
                  <div className={`flex items-center gap-0.5 text-xs font-medium px-2 py-1 rounded-full ${
                    stat.trend === 'up' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
                  }`}>
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    {stat.trendValue}
                  </div>
                )}
              </div>
              <p className={`text-2xl font-extrabold ${valueColors[stat.color]} mb-0.5`}>{stat.value}</p>
              <p className="text-sm font-semibold text-foreground">{stat.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.subtitle}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
