import { Camera, Droplets, Store, Sprout, MessageCircle, BarChart3 } from 'lucide-react';

interface QuickAction {
  title: string;
  description: string;
  icon: React.ElementType;
  color: 'primary' | 'success' | 'warning' | 'accent' | 'info' | 'secondary';
  onClick?: () => void;
}

interface QuickActionsProps {
  onNavigate: (tab: 'disease' | 'soil' | 'market' | 'analytics') => void;
}

export function QuickActions({ onNavigate }: QuickActionsProps) {
  const actions: QuickAction[] = [
    {
      title: 'Scan Crop',
      description: 'Disease detection',
      icon: Camera,
      color: 'primary',
      onClick: () => onNavigate('disease'),
    },
    {
      title: 'Soil Check',
      description: 'Analyze soil health',
      icon: Droplets,
      color: 'info',
      onClick: () => onNavigate('soil'),
    },
    {
      title: 'Sell Crops',
      description: 'Find buyers',
      icon: Store,
      color: 'success',
      onClick: () => onNavigate('market'),
    },
    {
      title: 'Crop Guide',
      description: 'Growing tips',
      icon: Sprout,
      color: 'secondary',
    },
    {
      title: 'Ask Expert',
      description: 'Get advice',
      icon: MessageCircle,
      color: 'accent',
    },
    {
      title: 'Analytics',
      description: 'Yield & trends',
      icon: BarChart3,
      color: 'warning',
      onClick: () => onNavigate('analytics'),
    },
  ];

  const colorClasses = {
    primary: 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground',
    success: 'bg-success/10 text-success group-hover:bg-success group-hover:text-success-foreground',
    warning: 'bg-warning/10 text-warning group-hover:bg-warning group-hover:text-warning-foreground',
    accent: 'bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground',
    info: 'bg-info/10 text-info group-hover:bg-info group-hover:text-info-foreground',
    secondary: 'bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground',
  };

  return (
    <div className="card-elevated p-5">
      <h3 className="font-semibold text-foreground mb-4">Quick Actions</h3>
      <div className="grid grid-cols-3 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.title}
              onClick={action.onClick}
              className="group p-4 rounded-xl bg-muted/30 hover:bg-muted/60 transition-all text-center"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 transition-all ${colorClasses[action.color]}`}>
                <Icon className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium text-foreground">{action.title}</p>
              <p className="text-xs text-muted-foreground">{action.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
