import { Tractor, Landmark } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface QuickActionsProps {
  onNavigate: (tab: 'disease' | 'soil' | 'market' | 'analytics' | 'medicines' | 'rentals' | 'schemes' | 'weather') => void;
}

export function QuickActions({ onNavigate }: QuickActionsProps) {
  const actions = [
    {
      title: 'Equipment Rental',
      description: 'Rent or share farming equipment with other farmers in your area.',
      icon: Tractor,
      actionLabel: 'Find Equipment',
      tab: 'rentals' as const,
    },
    {
      title: 'Government Schemes',
      description: 'Explore various agricultural schemes, subsidies and get assistance with applications.',
      icon: Landmark,
      actionLabel: 'Explore Schemes',
      tab: 'schemes' as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <Card 
            key={action.title}
            onClick={() => onNavigate(action.tab)}
            className="bg-card/80 dark:bg-card/40 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 cursor-pointer group hover:shadow-lg"
          >
            <CardContent className="p-5 md:p-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              
              <h3 className="font-bold text-foreground text-base md:text-lg mb-2">
                {action.title}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-4">
                {action.description}
              </p>
              
              <span className="text-sm font-medium text-primary group-hover:underline">
                {action.actionLabel}
              </span>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
