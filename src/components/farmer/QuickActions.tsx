import { Leaf, FlaskConical, Store } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useTranslation } from '@/hooks/useTranslation';

interface QuickActionsProps {
  onNavigate: (tab: 'disease' | 'soil' | 'market' | 'analytics' | 'medicines' | 'rentals' | 'schemes' | 'weather' | 'sell') => void;
}

export function QuickActions({ onNavigate }: QuickActionsProps) {
  const { t } = useTranslation();

  const actions = [
    {
      titleKey: 'action.plantDisease',
      descriptionKey: 'action.plantDisease.desc',
      icon: Leaf,
      actionLabelKey: 'action.detectDisease',
      tab: 'disease' as const,
    },
    {
      titleKey: 'action.soilAnalysis',
      descriptionKey: 'action.soilAnalysis.desc',
      icon: FlaskConical,
      actionLabelKey: 'action.analyzeSoil',
      tab: 'soil' as const,
    },
    {
      title: 'Sell Produce',
      description: 'List your crops for wholesalers to buy directly',
      icon: Store,
      actionLabel: 'List Now →',
      tab: 'sell' as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {actions.map((action) => {
        const Icon = action.icon;
        const title = 'titleKey' in action ? t(action.titleKey) : action.title;
        const description = 'descriptionKey' in action ? t(action.descriptionKey) : action.description;
        const actionLabel = 'actionLabelKey' in action ? t(action.actionLabelKey) : action.actionLabel;
        
        return (
          <Card 
            key={action.tab}
            onClick={() => onNavigate(action.tab)}
            className="bg-card/80 dark:bg-card/40 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 cursor-pointer group hover:shadow-lg"
          >
            <CardContent className="p-5 md:p-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              
              <h3 className="font-bold text-foreground text-base md:text-lg mb-2">
                {title}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-4">
                {description}
              </p>
              
              <span className="text-sm font-medium text-primary group-hover:underline">
                {actionLabel}
              </span>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
