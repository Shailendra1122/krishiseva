import { useState, useEffect } from 'react';
import { MapPin, Package, Phone, CheckCircle, Search, Filter, MessageCircle, User, Loader2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface CropListing {
  id: string;
  farmer_name: string;
  farmer_phone: string | null;
  crop_type: string;
  quantity: number;
  unit: string;
  location: string;
  health_status: string;
  price_per_unit: number | null;
  created_at: string;
}

export function FarmerListings() {
  const [listings, setListings] = useState<CropListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCrop, setSelectedCrop] = useState<CropListing | null>(null);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('crop_listings')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setListings(data || []);
    } catch (err) {
      console.error('Error fetching listings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const filteredListings = listings.filter(listing =>
    listing.crop_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    listing.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    listing.farmer_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleContact = (type: 'call' | 'message', listing: CropListing) => {
    const phone = listing.farmer_phone || '+919876543210';
    const cleanPhone = phone.replace(/\D/g, '');
    
    if (type === 'call') {
      window.open(`tel:${phone}`, '_self');
    } else {
      window.open(`https://wa.me/${cleanPhone}?text=Hi ${listing.farmer_name}, I'm interested in your ${listing.crop_type} listing of ${listing.quantity} ${listing.unit}.`, '_blank');
    }
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffDays > 0) return `${diffDays}d ago`;
    if (diffHours > 0) return `${diffHours}h ago`;
    return 'Just now';
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search crops, farmer, location..."
            className="pl-12 h-12"
          />
        </div>
        <Button variant="outline" size="icon" className="h-12 w-12" onClick={fetchListings}>
          <RefreshCw className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card-elevated p-4 text-center">
          <p className="text-2xl font-bold text-foreground">{listings.length}</p>
          <p className="text-xs text-muted-foreground">Available</p>
        </div>
        <div className="card-elevated p-4 text-center">
          <p className="text-2xl font-bold text-success">{listings.filter(c => c.health_status === 'healthy').length}</p>
          <p className="text-xs text-muted-foreground">Verified</p>
        </div>
        <div className="card-elevated p-4 text-center">
          <p className="text-2xl font-bold text-info">{new Set(listings.map(l => l.crop_type)).size}</p>
          <p className="text-xs text-muted-foreground">Crop Types</p>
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

      {/* Loading State */}
      {loading ? (
        <div className="card-elevated p-8 text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
          <p className="text-muted-foreground mt-2">Loading listings...</p>
        </div>
      ) : (
        <>
          {/* Listings */}
          <div className="space-y-3">
            {filteredListings.map((listing) => (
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
                        <h3 className="font-semibold text-foreground">{listing.crop_type}</h3>
                        <p className="text-sm text-muted-foreground">
                          {listing.quantity} {listing.unit} • {listing.farmer_name}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        {listing.price_per_unit && (
                          <p className="font-bold text-primary">₹{listing.price_per_unit}</p>
                        )}
                        <p className="text-xs text-muted-foreground">{getTimeAgo(listing.created_at)}</p>
                      </div>
                    </div>

                    <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {listing.location}
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="status-badge status-low">
                        <CheckCircle className="h-3.5 w-3.5" />
                        Available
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
            ))}
          </div>

          {filteredListings.length === 0 && (
            <div className="card-elevated p-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">No crops found</h3>
              <p className="text-sm text-muted-foreground">
                {searchTerm ? 'Try adjusting your search terms' : 'No farmers have listed crops yet'}
              </p>
            </div>
          )}
        </>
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
                  <h3 className="font-bold text-lg">{selectedCrop.crop_type}</h3>
                  <p className="text-muted-foreground">{selectedCrop.quantity} {selectedCrop.unit}</p>
                  {selectedCrop.price_per_unit && (
                    <p className="font-semibold text-primary">₹{selectedCrop.price_per_unit} per {selectedCrop.unit}</p>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                  <User className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Farmer</p>
                    <p className="font-medium">{selectedCrop.farmer_name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="font-medium">{selectedCrop.location}</p>
                  </div>
                </div>
                {selectedCrop.farmer_phone && (
                  <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                    <Phone className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Phone</p>
                      <p className="font-medium">{selectedCrop.farmer_phone}</p>
                    </div>
                  </div>
                )}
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
