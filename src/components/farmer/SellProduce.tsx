import { useState, useEffect } from 'react';
import { Store, Plus, MapPin, Package, CheckCircle, Trash2, Phone, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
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

interface CropListing {
  id: string;
  farmer_name: string;
  farmer_phone: string | null;
  crop_type: string;
  quantity: number;
  unit: string;
  location: string;
  price_per_unit: number | null;
  created_at: string;
}

const cropTypes = [
  'Wheat', 'Rice', 'Cotton', 'Sugarcane', 'Maize', 
  'Soybean', 'Groundnut', 'Mustard', 'Potato', 'Onion',
  'Tomato', 'Mango', 'Banana', 'Apple', 'Grapes'
];

const units = ['Kilograms', 'Quintals', 'Tonnes'];

export function SellProduce() {
  const [listings, setListings] = useState<CropListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    farmerName: '',
    farmerPhone: '',
    cropType: '',
    quantity: '',
    unit: 'Kilograms',
    location: '',
    pricePerUnit: '',
  });

  const fetchListings = async () => {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const { error } = await supabase.from('crop_listings').insert({
        farmer_name: formData.farmerName,
        farmer_phone: formData.farmerPhone || null,
        crop_type: formData.cropType,
        quantity: parseFloat(formData.quantity),
        unit: formData.unit,
        location: formData.location,
        price_per_unit: formData.pricePerUnit ? parseFloat(formData.pricePerUnit) : null,
      });

      if (error) throw error;

      toast.success('Your produce has been listed!');
      setFormData({
        farmerName: '',
        farmerPhone: '',
        cropType: '',
        quantity: '',
        unit: 'Kilograms',
        location: '',
        pricePerUnit: '',
      });
      setIsOpen(false);
      fetchListings();
    } catch (err) {
      console.error('Error creating listing:', err);
      toast.error('Failed to create listing');
    } finally {
      setSubmitting(false);
    }
  };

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
              <h2 className="text-xl font-bold text-foreground">Sell Your Produce</h2>
              <p className="text-sm text-muted-foreground">List crops for wholesalers to buy</p>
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
                <DialogTitle>List Your Produce</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Your Name *
                  </label>
                  <Input
                    value={formData.farmerName}
                    onChange={(e) => setFormData(p => ({ ...p, farmerName: e.target.value }))}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Phone Number
                  </label>
                  <Input
                    value={formData.farmerPhone}
                    onChange={(e) => setFormData(p => ({ ...p, farmerPhone: e.target.value }))}
                    placeholder="+91 9876543210"
                    type="tel"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Crop Type *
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
                      Quantity *
                    </label>
                    <Input
                      type="number"
                      value={formData.quantity}
                      onChange={(e) => setFormData(p => ({ ...p, quantity: e.target.value }))}
                      placeholder="100"
                      required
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
                    Price per {formData.unit || 'Unit'} (₹)
                  </label>
                  <Input
                    type="number"
                    value={formData.pricePerUnit}
                    onChange={(e) => setFormData(p => ({ ...p, pricePerUnit: e.target.value }))}
                    placeholder="2500"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Location *
                  </label>
                  <Input
                    value={formData.location}
                    onChange={(e) => setFormData(p => ({ ...p, location: e.target.value }))}
                    placeholder="Village, District, State"
                    required
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={!formData.farmerName || !formData.cropType || !formData.quantity || !formData.location || submitting}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Listing...
                    </>
                  ) : (
                    'List Produce'
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-success/10">
            <p className="text-2xl font-bold text-success">{listings.length}</p>
            <p className="text-sm text-muted-foreground">Total Listings</p>
          </div>
          <div className="p-4 rounded-xl bg-info/10">
            <p className="text-2xl font-bold text-info">Active</p>
            <p className="text-sm text-muted-foreground">Wholesalers can see</p>
          </div>
        </div>
      </div>

      {/* Recent Listings */}
      {loading ? (
        <div className="card-elevated p-8 text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
          <p className="text-muted-foreground mt-2">Loading listings...</p>
        </div>
      ) : listings.length > 0 ? (
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground px-1">Recent Listings</h3>
          {listings.slice(0, 5).map((listing) => (
            <div key={listing.id} className="card-elevated p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                    <Package className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{listing.crop_type}</h4>
                    <p className="text-sm text-muted-foreground">
                      {listing.quantity} {listing.unit} • {listing.farmer_name}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  {listing.price_per_unit && (
                    <p className="font-semibold text-primary">₹{listing.price_per_unit}/{listing.unit.slice(0, 2)}</p>
                  )}
                  <span className="status-badge status-low text-xs">
                    <CheckCircle className="h-3 w-3" />
                    Active
                  </span>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {listing.location}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card-elevated p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
            <Package className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">No listings yet</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Add your first produce listing to connect with wholesalers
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
