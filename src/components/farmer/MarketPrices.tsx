import { TrendingUp, TrendingDown, MapPin, Phone, ArrowRight, BarChart2, Users } from 'lucide-react';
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
  rating?: number;
}

const cropPrices: CropPrice[] = [
  { name: 'Wheat', icon: '🌾', price: 2275, unit: '/quintal', change: 3.2, trend: 'up' },
  { name: 'Rice', icon: '🍚', price: 2150, unit: '/quintal', change: -1.5, trend: 'down' },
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
    crops: ['Wheat', 'Rice', 'Cotton'],
    rating: 4.8,
  },
  { 
    name: 'Punjab Agro Corp', 
    location: 'Jalandhar', 
    distance: '12 km',
    phone: '+91 98765 43211',
    crops: ['Wheat', 'Maize', 'Sugarcane'],
    rating: 4.5,
  },
  { 
    name: 'Kissan Mandi', 
    location: 'Amritsar', 
    distance: '25 km',
    phone: '+91 98765 43212',
    crops: ['Cotton', 'Rice', 'Soybean'],
    rating: 4.9,
  },
];

export function MarketPrices() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Today's Prices */}
      <div className="card-elevated overflow-hidden">
        <div className="p-5 pb-4 border-b border-border bg-gradient-to-r from-success/5 to-transparent">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart2 className="h-5 w-5 text-success" />
              <h3 className="font-bold text-foreground text-lg">Live Market Prices</h3>
            </div>
            <span className="text-xs font-medium text-success bg-success/10 px-2 py-1 rounded-full flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-success rounded-full animate-pulse"></span>
              Live
            </span>
          </div>
        </div>

        <div className="p-5">
          <div className="grid grid-cols-2 gap-3">
            {cropPrices.map((crop, index) => (
              <div 
                key={crop.name} 
                className={`p-4 rounded-2xl border transition-all hover:scale-[1.02] hover:shadow-md cursor-pointer ${
                  crop.trend === 'up' 
                    ? 'border-success/20 bg-success/5 hover:border-success/40' 
                    : 'border-destructive/20 bg-destructive/5 hover:border-destructive/40'
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">{crop.icon}</span>
                  <span className="text-sm font-semibold text-foreground">{crop.name}</span>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-xl font-extrabold text-foreground">₹{crop.price.toLocaleString()}</span>
                    <span className="text-xs text-muted-foreground block">{crop.unit}</span>
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-bold px-2 py-1 rounded-lg ${
                    crop.trend === 'up' 
                      ? 'text-success bg-success/20' 
                      : 'text-destructive bg-destructive/20'
                  }`}>
                    {crop.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                    {Math.abs(crop.change)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Nearby Buyers */}
      <div className="card-elevated overflow-hidden">
        <div className="p-5 pb-4 border-b border-border bg-gradient-to-r from-info/5 to-transparent">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-info" />
              <h3 className="font-bold text-foreground text-lg">Nearby Buyers</h3>
            </div>
            <Button variant="ghost" size="sm" className="text-info gap-1 h-auto p-0 font-semibold">
              View All <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="p-5 space-y-4">
          {nearbyBuyers.map((buyer, index) => (
            <div 
              key={buyer.name} 
              className="p-4 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-md transition-all group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-foreground">{buyer.name}</h4>
                    {buyer.rating && (
                      <span className="text-xs font-medium bg-warning/20 text-warning px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                        ⭐ {buyer.rating}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {buyer.location} • {buyer.distance}
                  </div>
                </div>
                <Button 
                  size="sm" 
                  className="gap-2 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform"
                  onClick={() => window.open(`tel:${buyer.phone}`)}
                >
                  <Phone className="h-4 w-4" />
                  Call
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {buyer.crops.map((crop) => (
                  <span 
                    key={crop} 
                    className="px-2.5 py-1 text-xs font-medium rounded-full bg-secondary/15 text-secondary-foreground border border-secondary/20"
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
