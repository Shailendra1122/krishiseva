import { Tractor, Landmark } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useTranslation } from '@/hooks/useTranslation';

interface QuickActionsProps {
  onNavigate: (tab: 'disease' | 'soil' | 'market' | 'analytics' | 'medicines' | 'rentals' | 'schemes' | 'weather') => void;
}

export function QuickActions({ onNavigate }: QuickActionsProps) {
  const { t } = useTranslation();

  const actions = [
    {
      titleKey: 'action.equipmentRental',
      descriptionKey: 'action.equipmentRental.desc',
      icon: Tractor,
      actionLabelKey: 'action.findEquipment',
      tab: 'rentals' as const,
    },
    {
      titleKey: 'action.govSchemes',
      descriptionKey: 'action.govSchemes.desc',
      icon: Landmark,
      actionLabelKey: 'action.exploreSchemes',
      tab: 'schemes' as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <Card 
            key={action.titleKey}
            onClick={() => onNavigate(action.tab)}
            className="bg-card/80 dark:bg-card/40 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 cursor-pointer group hover:shadow-lg"
          >
            <CardContent className="p-5 md:p-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              
              <h3 className="font-bold text-foreground text-base md:text-lg mb-2">
                {t(action.titleKey)}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-4">
                {t(action.descriptionKey)}
              </p>
              
              <span className="text-sm font-medium text-primary group-hover:underline">
                {t(action.actionLabelKey)}
              </span>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
