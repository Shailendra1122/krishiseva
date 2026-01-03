import { Card, CardContent } from '@/components/ui/card';
import { Star, MapPin, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const equipmentItems = [
  {
    id: 1,
    name: 'Mahindra 575 DI Tractor',
    image: 'https://images.unsplash.com/photo-1605002829393-8c8d3a9f8a0f?w=150&h=100&fit=crop',
    rating: 4,
    reviews: 8,
    location: 'Ghaziabad, UP',
    price: 900,
  },
  {
    id: 2,
    name: 'Power Sprayer',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=150&h=100&fit=crop',
    rating: 3.5,
    reviews: 5,
    location: 'Pune, MH',
    price: 250,
  },
  {
    id: 3,
    name: 'Combine Harvester',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=150&h=100&fit=crop',
    rating: 4.5,
    reviews: 14,
    location: 'Ludhiana, PB',
    price: 3500,
  },
  {
    id: 4,
    name: 'Rotavator',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=150&h=100&fit=crop',
    rating: 4,
    reviews: 7,
    location: 'Bhopal, MP',
    price: 450,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-3 h-3 ${
            star <= rating
              ? 'fill-amber-400 text-amber-400'
              : star - 0.5 <= rating
              ? 'fill-amber-400/50 text-amber-400'
              : 'text-muted-foreground/30'
          }`}
        />
      ))}
    </div>
  );
}

export function RentalServicesPage() {
  return (
    <div className="space-y-4">
      {/* Header with List Equipment Button */}
      <div className="flex justify-end">
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          List Your Equipment
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        {/* Filters Sidebar */}
        <Card className="bg-card/50 dark:bg-card/30 backdrop-blur-sm border-border/50 md:w-64 shrink-0">
          <CardContent className="p-4">
            <h3 className="font-bold text-foreground mb-4">Filters</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Equipment Type</label>
                <Select defaultValue="all">
                  <SelectTrigger className="bg-background/50">
                    <SelectValue placeholder="All Equipment" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Equipment</SelectItem>
                    <SelectItem value="tractor">Tractors</SelectItem>
                    <SelectItem value="harvester">Harvesters</SelectItem>
                    <SelectItem value="sprayer">Sprayers</SelectItem>
                    <SelectItem value="rotavator">Rotavators</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Location</label>
                <Input 
                  placeholder="Search location..." 
                  className="bg-background/50"
                />
              </div>
              
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Price Range (₹/day)</label>
                <div className="flex gap-2">
                  <Input placeholder="Min" className="bg-background/50" />
                  <Input placeholder="Max" className="bg-background/50" />
                </div>
              </div>
              
              <Button className="w-full">Search</Button>
            </div>
          </CardContent>
        </Card>

        {/* Equipment Grid */}
        <div className="flex-1 space-y-4">
          <h3 className="font-bold text-foreground">Available Equipment</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {equipmentItems.map((item) => (
              <Card 
                key={item.id}
                className="bg-card/50 dark:bg-card/30 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300"
              >
                <CardContent className="p-3 md:p-4">
                  <div className="flex gap-3 md:gap-4">
                    <div className="w-20 h-16 md:w-24 md:h-20 rounded-lg overflow-hidden bg-muted shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground text-sm md:text-base truncate">
                        {item.name}
                      </h4>
                      
                      <div className="flex items-center gap-1 mt-1">
                        <StarRating rating={item.rating} />
                        <span className="text-xs text-muted-foreground">({item.reviews})</span>
                      </div>
                      
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                        <MapPin className="w-3 h-3" />
                        <span>{item.location}</span>
                      </div>
                      
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-primary font-bold text-sm md:text-base">
                          ₹{item.price.toLocaleString()}/day
                        </span>
                        <Button size="sm" className="h-7 text-xs">
                          Rent
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="flex justify-center">
            <Button variant="outline" className="text-sm">
              Show More
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
