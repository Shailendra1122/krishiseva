import { useState } from 'react';
import { MapPin, Package, Phone, CheckCircle, AlertTriangle, Info, Search, Filter } from 'lucide-react';
import { Header } from '@/components/Header';
import { AssistantBot } from '@/components/AssistantBot';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/contexts/AppContext';
import { CropListing } from '@/types';

export default function WholesalerDashboard() {
  const { cropListings } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCrop, setSelectedCrop] = useState<CropListing | null>(null);

  const filteredListings = cropListings.filter(listing =>
    listing.cropType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    listing.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getHealthConfig = (status: CropListing['healthStatus']) => {
    switch (status) {
      case 'healthy':
        return { 
          class: 'status-low', 
          icon: CheckCircle, 
          label: 'AI Verified Healthy' 
        };
      case 'mild-issue':
        return { 
          class: 'status-medium', 
          icon: Info, 
          label: 'Minor Issues' 
        };
      case 'severe-issue':
        return { 
          class: 'status-high', 
          icon: AlertTriangle, 
          label: 'Needs Attention' 
        };
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Welcome Banner */}
      <div className="bg-secondary/10 border-b border-border">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-foreground">Welcome, Buyer!</h1>
              <p className="text-sm text-muted-foreground">Browse fresh produce from nearby farmers</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
              <span className="text-2xl">🏪</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Stats */}
      <div className="container py-4 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search crops, location..."
            className="pl-12 h-12"
          />
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="card-elevated p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{cropListings.length}</p>
            <p className="text-xs text-muted-foreground">Available</p>
          </div>
          <div className="card-elevated p-4 text-center">
            <p className="text-2xl font-bold text-success">{cropListings.filter(c => c.healthStatus === 'healthy').length}</p>
            <p className="text-xs text-muted-foreground">Verified</p>
          </div>
          <div className="card-elevated p-4 text-center">
            <p className="text-2xl font-bold text-info">5</p>
            <p className="text-xs text-muted-foreground">Nearby</p>
          </div>
        </div>
      </div>

      {/* Listings */}
      <main className="container pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-foreground">Available Crops</h2>
          <Button variant="ghost" size="sm" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
        </div>

        <div className="space-y-3">
          {filteredListings.map((listing) => {
            const healthConfig = getHealthConfig(listing.healthStatus);
            const HealthIcon = healthConfig.icon;
            
            return (
              <div 
                key={listing.id} 
                className="card-interactive p-4"
                onClick={() => setSelectedCrop(listing)}
              >
                <div className="flex items-start gap-4">
                  {/* Crop Icon */}
                  <div className="w-14 h-14 rounded-xl bg-secondary/20 flex items-center justify-center shrink-0">
                    <Package className="h-7 w-7 text-secondary" />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-foreground">{listing.cropType}</h3>
                        <p className="text-sm text-muted-foreground">
                          {listing.quantity} {listing.unit} • {listing.farmerName}
                        </p>
                      </div>
                    </div>

                    <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {listing.location}
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <span className={`status-badge ${healthConfig.class}`}>
                        <HealthIcon className="h-3.5 w-3.5" />
                        {healthConfig.label}
                      </span>
                      <Button variant="outline" size="sm" className="gap-1.5">
                        <Phone className="h-3.5 w-3.5" />
                        Contact
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredListings.length === 0 && (
          <div className="card-elevated p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">No crops found</h3>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search terms
            </p>
          </div>
        )}
      </main>

      <AssistantBot />
    </div>
  );
}
