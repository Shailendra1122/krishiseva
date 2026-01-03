import { Card, CardContent } from '@/components/ui/card';
import { Landmark, Percent, Clock, ArrowRight, BadgeCheck, Banknote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const schemes = [
  {
    id: 1,
    name: 'PM-KISAN',
    description: '₹6,000/year direct benefit',
    status: 'Active',
    deadline: 'Ongoing',
    icon: Banknote,
    color: 'primary',
  },
  {
    id: 2,
    name: 'Crop Insurance',
    description: 'PMFBY - Protect your crops',
    status: 'Apply Now',
    deadline: '15 days left',
    icon: BadgeCheck,
    color: 'secondary',
  },
  {
    id: 3,
    name: 'Kisan Credit Card',
    description: 'Low interest farm loans',
    status: 'Eligible',
    deadline: 'Apply anytime',
    icon: Landmark,
    color: 'accent',
  },
  {
    id: 4,
    name: 'Subsidy Scheme',
    description: 'Equipment purchase subsidy',
    status: 'New',
    deadline: '30 days left',
    icon: Percent,
    color: 'primary',
  },
];

export function GovernmentSchemes() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          🏛️ Government Schemes
        </h2>
        <Button variant="ghost" size="sm" className="text-xs text-primary hover:text-primary/80">
          All Schemes <ArrowRight className="w-3 h-3 ml-1" />
        </Button>
      </div>
      
      <div className="space-y-3">
        {schemes.map((scheme) => {
          const Icon = scheme.icon;
          return (
            <Card 
              key={scheme.id} 
              className="bg-card/80 dark:bg-card/60 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 cursor-pointer hover:translate-x-1"
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl bg-${scheme.color}/10 dark:bg-${scheme.color}/20 shrink-0`}>
                    <Icon className={`w-5 h-5 text-${scheme.color}`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground truncate">{scheme.name}</h3>
                      <Badge 
                        variant="outline" 
                        className={`text-[10px] px-1.5 py-0 ${
                          scheme.status === 'New' 
                            ? 'border-secondary text-secondary' 
                            : scheme.status === 'Active'
                            ? 'border-primary text-primary'
                            : 'border-accent text-accent'
                        }`}
                      >
                        {scheme.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{scheme.description}</p>
                  </div>
                  
                  <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                    <Clock className="w-3 h-3" />
                    <span>{scheme.deadline}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
