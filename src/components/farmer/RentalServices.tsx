import { Card, CardContent } from '@/components/ui/card';
import { Tractor, Wrench, Droplets, Truck, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const rentalItems = [
  {
    id: 1,
    name: 'Tractor',
    icon: Tractor,
    price: '₹800/day',
    availability: 'Available',
    color: 'primary',
  },
  {
    id: 2,
    name: 'Rotavator',
    icon: Wrench,
    price: '₹400/day',
    availability: 'Available',
    color: 'secondary',
  },
  {
    id: 3,
    name: 'Sprayer',
    icon: Droplets,
    price: '₹150/day',
    availability: '2 left',
    color: 'accent',
  },
  {
    id: 4,
    name: 'Transport',
    icon: Truck,
    price: '₹1200/trip',
    availability: 'Book Now',
    color: 'primary',
  },
];

export function RentalServices() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          🚜 Equipment Rental
        </h2>
        <Button variant="ghost" size="sm" className="text-xs text-primary hover:text-primary/80">
          View All <ArrowRight className="w-3 h-3 ml-1" />
        </Button>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {rentalItems.map((item) => {
          const Icon = item.icon;
          return (
            <Card 
              key={item.id} 
              className="bg-card/80 dark:bg-card/60 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2.5 rounded-xl bg-${item.color}/10 dark:bg-${item.color}/20`}>
                    <Icon className={`w-5 h-5 text-${item.color}`} />
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-primary/10 dark:bg-primary/20 text-primary font-medium">
                    {item.availability}
                  </span>
                </div>
                
                <h3 className="font-semibold text-foreground mb-1">{item.name}</h3>
                <p className="text-lg font-bold text-secondary">{item.price}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
