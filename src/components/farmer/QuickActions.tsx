import { 
  Camera, Store, BarChart3, Pill, 
  Tractor, Landmark, MessageCircle, 
  Cloud, Droplets
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface QuickAction {
  title: string;
  description: string;
  icon: React.ElementType;
  actionLabel: string;
  tab?: 'disease' | 'soil' | 'market' | 'analytics' | 'medicines' | 'rentals' | 'schemes' | 'weather';
}

interface QuickActionsProps {
  onNavigate: (tab: 'disease' | 'soil' | 'market' | 'analytics' | 'medicines' | 'rentals' | 'schemes' | 'weather') => void;
}

export function QuickActions({ onNavigate }: QuickActionsProps) {
  const actions: QuickAction[] = [
    {
      title: 'Crop Care',
      description: 'Upload photos of your plants to detect diseases and get treatment advice.',
      icon: Camera,
      actionLabel: 'Diagnose Now',
      tab: 'disease',
    },
    {
      title: 'Market Analysis',
      description: 'Check real-time crop prices in local and nearby markets to make better selling decisions.',
      icon: Store,
      actionLabel: 'View Prices',
      tab: 'market',
    },
    {
      title: 'Weather Advisory',
      description: 'Get hyperlocal weather forecasts and personalized crop-specific calendar advice.',
      icon: Cloud,
      actionLabel: 'Check Forecast',
      tab: 'weather',
    },
    {
      title: 'Soil Analysis',
      description: 'Analyze your soil health and get recommendations for the best crops to grow.',
      icon: Droplets,
      actionLabel: 'Analyze Soil',
      tab: 'soil',
    },
    {
      title: 'Equipment Rental',
      description: 'Rent or share farming equipment with other farmers in your area.',
      icon: Tractor,
      actionLabel: 'Find Equipment',
      tab: 'rentals',
    },
    {
      title: 'Government Schemes',
      description: 'Explore various agricultural schemes, subsidies and get assistance with applications.',
      icon: Landmark,
      actionLabel: 'Explore Schemes',
      tab: 'schemes',
    },
    {
      title: 'Medicine Store',
      description: 'Buy quality agricultural medicines, pesticides, and fertilizers at best prices.',
      icon: Pill,
      actionLabel: 'Shop Now',
      tab: 'medicines',
    },
    {
      title: 'Farmer Assistant',
      description: 'Get instant answers to all your farming queries with our AI-powered chatbot.',
      icon: MessageCircle,
      actionLabel: 'Chat Now',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Card 
              key={action.title}
              onClick={() => action.tab && onNavigate(action.tab)}
              className="bg-card/80 dark:bg-card/40 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 cursor-pointer group hover:shadow-lg"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <CardContent className="p-4 md:p-5">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                </div>
                
                <h3 className="font-bold text-foreground text-sm md:text-base mb-1.5">
                  {action.title}
                </h3>
                
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2 md:line-clamp-3">
                  {action.description}
                </p>
                
                <span className="text-xs md:text-sm font-medium text-primary group-hover:underline">
                  {action.actionLabel}
                </span>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
