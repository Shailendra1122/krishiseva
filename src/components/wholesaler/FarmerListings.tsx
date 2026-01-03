import { useState } from 'react';
import { MapPin, Package, Phone, CheckCircle, AlertTriangle, Info, Search, Filter, MessageCircle, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/contexts/AppContext';
import { CropListing } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export function FarmerListings() {
  const { cropListings } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCrop, setSelectedCrop] = useState<CropListing | null>(null);

  const filteredListings = cropListings.filter(listing =>
    listing.cropType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    listing.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    listing.farmerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getHealthConfig = (status: CropListing['healthStatus']) => {
    switch (status) {
      case 'healthy':
        return { class: 'status-low', icon: CheckCircle, label: 'AI Verified Healthy' };
      case 'mild-issue':
        return { class: 'status-medium', icon: Info, label: 'Minor Issues' };
      case 'severe-issue':
        return { class: 'status-high', icon: AlertTriangle, label: 'Needs Attention' };
    }
  };

  const handleContact = (type: 'call' | 'message', listing: CropListing) => {
    if (type === 'call') {
      window.open('tel:+919876543210', '_self');
    } else {
      window.open(`https://wa.me/919876543210?text=Hi ${listing.farmerName}, I'm interested in your ${listing.cropType} listing.`, '_blank');
    }
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search crops, farmer, location..."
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

      {/* Listings Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-foreground">Farmer Crop Listings</h2>
        <Button variant="ghost" size="sm" className="gap-2">
          <Filter className="h-4 w-4" />
          Filter
        </Button>
      </div>

      {/* Listings */}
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
                <div className="w-14 h-14 rounded-xl bg-secondary/20 flex items-center justify-center shrink-0">
                  <Package className="h-7 w-7 text-secondary" />
                </div>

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
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="gap-1.5"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleContact('call', listing);
                        }}
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Call
                      </Button>
                      <Button 
                        variant="default" 
                        size="sm" 
                        className="gap-1.5"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleContact('message', listing);
                        }}
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Chat
                      </Button>
                    </div>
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
          <p className="text-sm text-muted-foreground">Try adjusting your search terms</p>
        </div>
      )}

      {/* Crop Detail Dialog */}
      <Dialog open={!!selectedCrop} onOpenChange={() => setSelectedCrop(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Crop Details</DialogTitle>
          </DialogHeader>
          {selectedCrop && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl">
                <div className="w-16 h-16 rounded-xl bg-secondary/20 flex items-center justify-center">
                  <Package className="h-8 w-8 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{selectedCrop.cropType}</h3>
                  <p className="text-muted-foreground">{selectedCrop.quantity} {selectedCrop.unit}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                  <User className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Farmer</p>
                    <p className="font-medium">{selectedCrop.farmerName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="font-medium">{selectedCrop.location}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Button className="flex-1 gap-2" onClick={() => handleContact('call', selectedCrop)}>
                  <Phone className="h-4 w-4" />
                  Call Farmer
                </Button>
                <Button variant="outline" className="flex-1 gap-2" onClick={() => handleContact('message', selectedCrop)}>
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
