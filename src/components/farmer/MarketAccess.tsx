import { useState } from 'react';
import { Store, Plus, MapPin, Package, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/contexts/AppContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const cropTypes = [
  'Wheat', 'Rice', 'Cotton', 'Sugarcane', 'Maize', 
  'Soybean', 'Groundnut', 'Mustard', 'Potato', 'Onion'
];

const units = ['Quintals', 'Kilograms', 'Tonnes'];

export function MarketAccess() {
  const { cropListings, addCropListing } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    cropType: '',
    quantity: '',
    unit: 'Quintals',
    location: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCropListing({
      farmerId: 'current-user',
      farmerName: 'You',
      cropType: formData.cropType,
      quantity: formData.quantity,
      unit: formData.unit,
      location: formData.location,
      healthStatus: 'healthy',
    });
    setFormData({ cropType: '', quantity: '', unit: 'Quintals', location: '' });
    setIsOpen(false);
  };

  const myListings = cropListings.filter(l => l.farmerId === 'current-user');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card-elevated p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="icon-circle-primary w-12 h-12">
              <Store className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Market Access</h2>
              <p className="text-sm text-muted-foreground">List your crops for wholesalers</p>
            </div>
          </div>
          
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button variant="default" className="gap-2">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Add Listing</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>List Your Crop</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Crop Type
                  </label>
                  <Select
                    value={formData.cropType}
                    onValueChange={(v) => setFormData(p => ({ ...p, cropType: v }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select crop" />
                    </SelectTrigger>
                    <SelectContent>
                      {cropTypes.map(crop => (
                        <SelectItem key={crop} value={crop}>{crop}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Quantity
                    </label>
                    <Input
                      type="number"
                      value={formData.quantity}
                      onChange={(e) => setFormData(p => ({ ...p, quantity: e.target.value }))}
                      placeholder="50"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      Unit
                    </label>
                    <Select
                      value={formData.unit}
                      onValueChange={(v) => setFormData(p => ({ ...p, unit: v }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {units.map(unit => (
                          <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Location
                  </label>
                  <Input
                    value={formData.location}
                    onChange={(e) => setFormData(p => ({ ...p, location: e.target.value }))}
                    placeholder="Village, District, State"
                  />
                </div>

                <Button type="submit" className="w-full" disabled={!formData.cropType || !formData.quantity || !formData.location}>
                  List Crop
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-success/10">
            <p className="text-2xl font-bold text-success">{myListings.length}</p>
            <p className="text-sm text-muted-foreground">Active Listings</p>
          </div>
          <div className="p-4 rounded-xl bg-info/10">
            <p className="text-2xl font-bold text-info">12</p>
            <p className="text-sm text-muted-foreground">Nearby Buyers</p>
          </div>
        </div>
      </div>

      {/* My Listings */}
      {myListings.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground px-1">Your Listings</h3>
          {myListings.map((listing) => (
            <div key={listing.id} className="card-elevated p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                    <Package className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{listing.cropType}</h4>
                    <p className="text-sm text-muted-foreground">
                      {listing.quantity} {listing.unit}
                    </p>
                  </div>
                </div>
                <span className="status-badge status-low">
                  <CheckCircle className="h-3.5 w-3.5" />
                  Active
                </span>
              </div>
              <div className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {listing.location}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {myListings.length === 0 && (
        <div className="card-elevated p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
            <Package className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">No listings yet</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Add your first crop listing to connect with wholesalers
          </p>
          <Button onClick={() => setIsOpen(true)} variant="outline" className="gap-2">
            <Plus className="h-4 w-4" />
            Create Listing
          </Button>
        </div>
      )}
    </div>
  );
}
