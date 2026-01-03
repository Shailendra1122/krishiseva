import { TrendingUp, TrendingDown, MapPin, Phone, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CropPrice {
  name: string;
  icon: string;
  price: number;
  unit: string;
  change: number;
  trend: 'up' | 'down';
}

interface Buyer {
  name: string;
  location: string;
  distance: string;
  phone: string;
  crops: string[];
}

const cropPrices: CropPrice[] = [
  { name: 'Wheat', icon: '🌾', price: 2275, unit: '/quintal', change: 3.2, trend: 'up' },
  { name: 'Rice', icon: '🌾', price: 2150, unit: '/quintal', change: -1.5, trend: 'down' },
  { name: 'Cotton', icon: '🌿', price: 6200, unit: '/quintal', change: 5.8, trend: 'up' },
  { name: 'Sugarcane', icon: '🎋', price: 350, unit: '/quintal', change: 0.5, trend: 'up' },
  { name: 'Maize', icon: '🌽', price: 1960, unit: '/quintal', change: -2.1, trend: 'down' },
  { name: 'Soybean', icon: '🫘', price: 4500, unit: '/quintal', change: 4.2, trend: 'up' },
];

const nearbyBuyers: Buyer[] = [
  { 
    name: 'Sharma Traders', 
    location: 'Ludhiana Mandi', 
    distance: '5 km',
    phone: '+91 98765 43210',
    crops: ['Wheat', 'Rice', 'Cotton']
  },
  { 
    name: 'Punjab Agro Corp', 
    location: 'Jalandhar', 
    distance: '12 km',
    phone: '+91 98765 43211',
    crops: ['Wheat', 'Maize', 'Sugarcane']
  },
  { 
    name: 'Kissan Mandi', 
    location: 'Amritsar', 
    distance: '25 km',
    phone: '+91 98765 43212',
    crops: ['Cotton', 'Rice', 'Soybean']
  },
];

export function MarketPrices() {
  return (
    <div className="space-y-6">
      {/* Today's Prices */}
      <div className="card-elevated p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground">Today's Market Prices</h3>
          <span className="text-xs text-muted-foreground">Updated 2h ago</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {cropPrices.map((crop) => (
            <div key={crop.name} className="p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{crop.icon}</span>
                <span className="text-sm font-medium text-foreground">{crop.name}</span>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-lg font-bold text-foreground">₹{crop.price}</span>
                  <span className="text-xs text-muted-foreground">{crop.unit}</span>
                </div>
                <div className={`flex items-center gap-0.5 text-xs ${
                  crop.trend === 'up' ? 'text-success' : 'text-destructive'
                }`}>
                  {crop.trend === 'up' ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {Math.abs(crop.change)}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Nearby Buyers */}
      <div className="card-elevated p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground">Nearby Buyers</h3>
          <Button variant="ghost" size="sm" className="text-primary gap-1 h-auto p-0">
            View All <ArrowRight className="h-3 w-3" />
          </Button>
        </div>

        <div className="space-y-3">
          {nearbyBuyers.map((buyer) => (
            <div 
              key={buyer.name} 
              className="p-4 rounded-xl border border-border hover:border-primary/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-medium text-foreground">{buyer.name}</h4>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                    <MapPin className="h-3 w-3" />
                    {buyer.location} • {buyer.distance}
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="gap-1.5 h-8"
                  onClick={() => window.open(`tel:${buyer.phone}`)}
                >
                  <Phone className="h-3 w-3" />
                  Call
                </Button>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {buyer.crops.map((crop) => (
                  <span 
                    key={crop} 
                    className="px-2 py-0.5 text-xs rounded-full bg-secondary/10 text-secondary-foreground"
                  >
                    {crop}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
