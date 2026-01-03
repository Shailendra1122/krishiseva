import { Camera, Droplets, Store, Sprout, MessageCircle, BarChart3, Pill, ChevronRight } from 'lucide-react';

interface QuickAction {
  title: string;
  description: string;
  icon: React.ElementType;
  color: 'primary' | 'success' | 'warning' | 'accent' | 'info' | 'secondary';
  onClick?: () => void;
  badge?: string;
}

interface QuickActionsProps {
  onNavigate: (tab: 'disease' | 'soil' | 'market' | 'analytics' | 'medicines') => void;
}

export function QuickActions({ onNavigate }: QuickActionsProps) {
  const actions: QuickAction[] = [
    {
      title: 'Scan Crop',
      description: 'AI Disease Detection',
      icon: Camera,
      color: 'primary',
      onClick: () => onNavigate('disease'),
      badge: 'AI',
    },
    {
      title: 'Soil Check',
      description: 'Analyze Health',
      icon: Droplets,
      color: 'info',
      onClick: () => onNavigate('soil'),
    },
    {
      title: 'Sell Crops',
      description: 'Connect Buyers',
      icon: Store,
      color: 'success',
      onClick: () => onNavigate('market'),
    },
    {
      title: 'Buy Meds',
      description: 'Agri Medicines',
      icon: Pill,
      color: 'accent',
      onClick: () => onNavigate('medicines'),
      badge: 'New',
    },
    {
      title: 'Ask Expert',
      description: 'Get Advice',
      icon: MessageCircle,
      color: 'secondary',
    },
    {
      title: 'Analytics',
      description: 'Yield Insights',
      icon: BarChart3,
      color: 'warning',
      onClick: () => onNavigate('analytics'),
    },
  ];

  const colorClasses = {
    primary: 'bg-primary text-primary-foreground shadow-lg shadow-primary/25',
    success: 'bg-success text-success-foreground shadow-lg shadow-success/25',
    warning: 'bg-warning text-warning-foreground shadow-lg shadow-warning/25',
    accent: 'bg-accent text-accent-foreground shadow-lg shadow-accent/25',
    info: 'bg-info text-info-foreground shadow-lg shadow-info/25',
    secondary: 'bg-secondary text-secondary-foreground shadow-lg shadow-secondary/25',
  };

  const bgHoverClasses = {
    primary: 'hover:bg-primary/5 hover:border-primary/30',
    success: 'hover:bg-success/5 hover:border-success/30',
    warning: 'hover:bg-warning/5 hover:border-warning/30',
    accent: 'hover:bg-accent/5 hover:border-accent/30',
    info: 'hover:bg-info/5 hover:border-info/30',
    secondary: 'hover:bg-secondary/5 hover:border-secondary/30',
  };

  return (
    <div className="card-elevated p-5 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-foreground text-lg">Quick Actions</h3>
        <span className="text-xs text-muted-foreground">Tap to explore</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={action.title}
              onClick={action.onClick}
              className={`group relative p-4 rounded-2xl border border-border bg-card transition-all duration-300 text-center hover:scale-105 hover:shadow-lg ${bgHoverClasses[action.color]}`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {action.badge && (
                <span className={`absolute -top-1.5 -right-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                  action.badge === 'AI' ? 'bg-primary text-primary-foreground' : 'bg-accent text-accent-foreground'
                }`}>
                  {action.badge}
                </span>
              )}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 transition-all group-hover:scale-110 ${colorClasses[action.color]}`}>
                <Icon className="h-6 w-6" />
              </div>
              <p className="text-sm font-semibold text-foreground mb-0.5">{action.title}</p>
              <p className="text-[11px] text-muted-foreground leading-tight">{action.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
