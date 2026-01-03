import { Card, CardContent } from '@/components/ui/card';
import { Banknote, Shield, Droplets, CreditCard, Bug, Info, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const schemes = [
  {
    id: 1,
    name: 'PM-KISAN',
    description: 'Income support of ₹6,000/year to small and marginal farmers',
    icon: Banknote,
    bgColor: 'bg-blue-500',
    link: '#',
  },
  {
    id: 2,
    name: 'PMFBY',
    description: 'Crop insurance scheme to protect farmers against crop losses',
    icon: Shield,
    bgColor: 'bg-purple-500',
    link: '#',
  },
  {
    id: 3,
    name: 'PMKSY',
    description: 'Scheme to improve water use efficiency and expand irrigation',
    icon: Droplets,
    bgColor: 'bg-emerald-500',
    link: '#',
  },
  {
    id: 4,
    name: 'KCC',
    description: 'Credit card for farmers with flexible repayment options',
    icon: CreditCard,
    bgColor: 'bg-amber-600',
    link: '#',
  },
  {
    id: 5,
    name: 'NBHM',
    description: 'Promotes beekeeping for additional income and pollination',
    icon: Bug,
    bgColor: 'bg-red-500',
    link: '#',
  },
  {
    id: 6,
    name: 'Other Schemes',
    description: 'Explore more government schemes for farmers',
    icon: Info,
    bgColor: 'bg-slate-600',
    link: '#',
  },
];

export function GovernmentSchemes() {
  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
          Government Schemes
        </h2>
        <p className="text-sm text-muted-foreground">
          Ask questions about various government schemes for farmers
        </p>
      </div>

      <Card className="bg-card/50 dark:bg-card/30 backdrop-blur-sm border-border/50">
        <CardContent className="p-4 md:p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Popular Schemes</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {schemes.map((scheme) => {
              const Icon = scheme.icon;
              return (
                <div
                  key={scheme.id}
                  className={`${scheme.bgColor} rounded-xl p-4 text-white relative group cursor-pointer hover:scale-[1.02] transition-all duration-300 hover:shadow-lg`}
                >
                  <a 
                    href={scheme.link}
                    className="absolute top-3 right-3 opacity-70 hover:opacity-100 transition-opacity"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-5 h-5" />
                    <h4 className="font-bold text-sm md:text-base">{scheme.name}</h4>
                  </div>
                  
                  <p className="text-xs md:text-sm opacity-90 mb-3 line-clamp-2">
                    {scheme.description}
                  </p>
                  
                  <Button 
                    size="sm" 
                    variant="secondary"
                    className="bg-white/20 hover:bg-white/30 text-white border-0 text-xs h-7"
                  >
                    Learn More
                  </Button>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
