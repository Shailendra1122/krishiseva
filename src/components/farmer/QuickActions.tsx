import { 
  Camera, Droplets, Store, BarChart3, Pill, 
  Tractor, Landmark, Recycle, MessageCircle, 
  Cloud, Calculator 
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface QuickAction {
  title: string;
  description: string;
  icon: React.ElementType;
  actionLabel: string;
  onClick?: () => void;
}

interface QuickActionsProps {
  onNavigate: (tab: 'disease' | 'soil' | 'market' | 'analytics' | 'medicines') => void;
}

export function QuickActions({ onNavigate }: QuickActionsProps) {
  const actions: QuickAction[] = [
    {
      title: 'Crop Care',
      description: 'Upload photos of your plants to detect diseases and get treatment advice.',
      icon: Camera,
      actionLabel: 'Diagnose Now',
      onClick: () => onNavigate('disease'),
    },
    {
      title: 'Market Analysis',
      description: 'Check real-time crop prices in local and nearby markets to make better selling decisions.',
      icon: BarChart3,
      actionLabel: 'View Prices',
      onClick: () => onNavigate('market'),
    },
    {
      title: 'Weather Advisory',
      description: 'Get hyperlocal weather forecasts and personalized crop-specific calendar advice.',
      icon: Cloud,
      actionLabel: 'Check Forecast',
    },
    {
      title: 'Water Footprint Calculator',
      description: 'Calculate water requirements for your crops based on soil type, region, and environmental conditions.',
      icon: Calculator,
      actionLabel: 'Calculate Now',
    },
    {
      title: 'Equipment Rental',
      description: 'Rent or share farming equipment with other farmers in your area.',
      icon: Tractor,
      actionLabel: 'Find Equipment',
    },
    {
      title: 'Government Schemes',
      description: 'Explore various agricultural schemes, subsidies and get assistance with applications.',
      icon: Landmark,
      actionLabel: 'Explore Schemes',
    },
    {
      title: 'Crop Waste Exchange',
      description: 'Sell your crop waste to government biofuel programs and earn additional income.',
      icon: Recycle,
      actionLabel: 'Sell Waste',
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
              onClick={action.onClick}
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
