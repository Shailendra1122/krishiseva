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
    image: 'https://images.unsplash.com/photo-1605002829393-8c8d3a9f8a0f?w=200&h=150&fit=crop',
    rating: 4,
    reviews: 8,
    location: 'Ghaziabad, UP',
    price: 900,
  },
  {
    id: 2,
    name: 'Power Sprayer',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=200&h=150&fit=crop',
    rating: 3.5,
    reviews: 5,
    location: 'Pune, MH',
    price: 250,
  },
  {
    id: 3,
    name: 'Combine Harvester',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=200&h=150&fit=crop',
    rating: 4.5,
    reviews: 14,
    location: 'Ludhiana, PB',
    price: 3500,
  },
  {
    id: 4,
    name: 'Rotavator',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=200&h=150&fit=crop',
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
          className={`w-3.5 h-3.5 ${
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
    <div className="space-y-6">
      {/* Header with List Equipment Button */}
      <div className="flex justify-end">
        <Button className="gap-2 rounded-full px-6">
          <Plus className="w-4 h-4" />
          List Your Equipment
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Filters Sidebar */}
        <div className="lg:w-72 shrink-0">
          <div className="rounded-2xl border border-border bg-card p-5 space-y-5">
            <h3 className="font-bold text-foreground text-lg">Filters</h3>
            
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">Equipment Type</label>
              <Select defaultValue="all">
                <SelectTrigger className="rounded-xl h-11">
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
            
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">Location</label>
              <Input 
                placeholder="Search location..." 
                className="rounded-xl h-11"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">Price Range (₹/day)</label>
              <div className="flex gap-3">
                <Input placeholder="Min" className="rounded-xl h-11" />
                <Input placeholder="Max" className="rounded-xl h-11" />
              </div>
            </div>
            
            <Button className="w-full rounded-xl h-11 text-base font-medium">
              Search
            </Button>
          </div>
        </div>

        {/* Equipment Grid */}
        <div className="flex-1 space-y-5">
          <h3 className="font-bold text-foreground text-lg">Available Equipment</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {equipmentItems.map((item) => (
              <div 
                key={item.id}
                className="rounded-2xl border border-border bg-card p-4 hover:border-primary/40 hover:shadow-md transition-all duration-300"
              >
                <div className="flex gap-4">
                  <div className="w-28 h-24 rounded-xl overflow-hidden bg-muted shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                    <div>
                      <h4 className="font-semibold text-foreground truncate">
                        {item.name}
                      </h4>
                      
                      <div className="flex items-center gap-1.5 mt-1">
                        <StarRating rating={item.rating} />
                        <span className="text-xs text-muted-foreground">({item.reviews})</span>
                      </div>
                      
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-primary font-bold text-lg">
                        ₹{item.price.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/day</span>
                      </span>
                      <Button size="sm" className="rounded-lg h-8 px-4">
                        Rent
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center pt-2">
            <Button variant="outline" className="rounded-full px-8">
              Show More
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
