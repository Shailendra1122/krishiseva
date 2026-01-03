import { useState } from 'react';
import { Search, ShoppingCart, Star, Truck, Shield, Package, Filter, Heart, Plus, Minus, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface Medicine {
  id: string;
  name: string;
  brand: string;
  category: 'fungicide' | 'pesticide' | 'herbicide' | 'fertilizer' | 'organic';
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  inStock: boolean;
  dosage: string;
  targetDiseases: string[];
  organic: boolean;
}

const medicines: Medicine[] = [
  {
    id: '1',
    name: 'Propiconazole 25% EC',
    brand: 'Tilt',
    category: 'fungicide',
    price: 450,
    originalPrice: 550,
    rating: 4.5,
    reviews: 234,
    image: '🧪',
    inStock: true,
    dosage: '1ml per liter',
    targetDiseases: ['Leaf Rust', 'Powdery Mildew', 'Sheath Blight'],
    organic: false
  },
  {
    id: '2',
    name: 'Tebuconazole 25.9% EC',
    brand: 'Folicur',
    category: 'fungicide',
    price: 520,
    rating: 4.7,
    reviews: 189,
    image: '💊',
    inStock: true,
    dosage: '1.5ml per liter',
    targetDiseases: ['Brown Spot', 'Leaf Rust', 'Blast'],
    organic: false
  },
  {
    id: '3',
    name: 'Copper Oxychloride 50% WP',
    brand: 'Blitox',
    category: 'fungicide',
    price: 280,
    originalPrice: 320,
    rating: 4.3,
    reviews: 456,
    image: '🔵',
    inStock: true,
    dosage: '3g per liter',
    targetDiseases: ['Brown Spot', 'Bacterial Blight', 'Downy Mildew'],
    organic: true
  },
  {
    id: '4',
    name: 'Sulfur 80% WDG',
    brand: 'Sulfex',
    category: 'fungicide',
    price: 180,
    rating: 4.2,
    reviews: 312,
    image: '🟡',
    inStock: true,
    dosage: '2g per liter',
    targetDiseases: ['Powdery Mildew', 'Mites'],
    organic: true
  },
  {
    id: '5',
    name: 'Mancozeb 75% WP',
    brand: 'Dithane M-45',
    category: 'fungicide',
    price: 350,
    rating: 4.6,
    reviews: 567,
    image: '🟤',
    inStock: true,
    dosage: '2.5g per liter',
    targetDiseases: ['Late Blight', 'Early Blight', 'Leaf Spot'],
    organic: false
  },
  {
    id: '6',
    name: 'Imidacloprid 17.8% SL',
    brand: 'Confidor',
    category: 'pesticide',
    price: 420,
    originalPrice: 480,
    rating: 4.4,
    reviews: 278,
    image: '🐛',
    inStock: true,
    dosage: '0.5ml per liter',
    targetDiseases: ['Aphids', 'Whiteflies', 'Thrips'],
    organic: false
  },
  {
    id: '7',
    name: 'Neem Oil 10000 PPM',
    brand: 'NeemGuard',
    category: 'organic',
    price: 320,
    rating: 4.8,
    reviews: 423,
    image: '🌿',
    inStock: true,
    dosage: '3ml per liter',
    targetDiseases: ['All Pests', 'Fungal Diseases'],
    organic: true
  },
  {
    id: '8',
    name: 'Trichoderma Viride',
    brand: 'BioShield',
    category: 'organic',
    price: 250,
    rating: 4.5,
    reviews: 198,
    image: '🦠',
    inStock: false,
    dosage: '5g per liter',
    targetDiseases: ['Root Rot', 'Wilt', 'Damping Off'],
    organic: true
  }
];

const categories = [
  { id: 'all', label: 'All', icon: '🏪' },
  { id: 'fungicide', label: 'Fungicides', icon: '🧪' },
  { id: 'pesticide', label: 'Pesticides', icon: '🐛' },
  { id: 'organic', label: 'Organic', icon: '🌿' },
];

interface CartItem {
  medicine: Medicine;
  quantity: number;
}

export function MedicineMarketplace() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  const filteredMedicines = medicines.filter(medicine => {
    const matchesSearch = medicine.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         medicine.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         medicine.targetDiseases.some(d => d.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || medicine.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (medicine: Medicine) => {
    setCart(prev => {
      const existing = prev.find(item => item.medicine.id === medicine.id);
      if (existing) {
        return prev.map(item => 
          item.medicine.id === medicine.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { medicine, quantity: 1 }];
    });
    toast.success(`${medicine.name} added to cart`);
  };

  const updateQuantity = (medicineId: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.medicine.id === medicineId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const removeFromCart = (medicineId: string) => {
    setCart(prev => prev.filter(item => item.medicine.id !== medicineId));
  };

  const toggleFavorite = (medicineId: string) => {
    setFavorites(prev => 
      prev.includes(medicineId) 
        ? prev.filter(id => id !== medicineId)
        : [...prev, medicineId]
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.medicine.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">Medicine Store</h2>
          <p className="text-sm text-muted-foreground">Quality agri-medicines for your crops</p>
        </div>
        <Button 
          variant="outline" 
          size="icon" 
          className="relative"
          onClick={() => setShowCart(!showCart)}
        >
          <ShoppingCart className="h-5 w-5" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </Button>
      </div>

      {/* Trust Badges */}
      <div className="flex items-center gap-4 overflow-x-auto pb-2">
        <div className="flex items-center gap-2 px-3 py-2 bg-primary/5 rounded-lg whitespace-nowrap">
          <Shield className="h-4 w-4 text-primary" />
          <span className="text-xs font-medium">100% Genuine</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 bg-success/5 rounded-lg whitespace-nowrap">
          <Truck className="h-4 w-4 text-success" />
          <span className="text-xs font-medium">Free Delivery</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 bg-accent/5 rounded-lg whitespace-nowrap">
          <Package className="h-4 w-4 text-accent" />
          <span className="text-xs font-medium">Easy Returns</span>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Search medicines, diseases..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
              selectedCategory === cat.id
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted/50 text-muted-foreground hover:bg-muted'
            }`}
          >
            <span>{cat.icon}</span>
            <span className="text-sm font-medium">{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Cart Panel */}
      {showCart && cart.length > 0 && (
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Your Cart ({cartCount} items)</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowCart(false)}>
                Close
              </Button>
            </div>
            {cart.map(item => (
              <div key={item.medicine.id} className="flex items-center justify-between p-2 bg-background rounded-lg">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{item.medicine.image}</span>
                  <div>
                    <p className="text-sm font-medium">{item.medicine.name}</p>
                    <p className="text-xs text-muted-foreground">₹{item.medicine.price} × {item.quantity}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateQuantity(item.medicine.id, -1)}>
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="text-sm w-6 text-center">{item.quantity}</span>
                  <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateQuantity(item.medicine.id, 1)}>
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-xl font-bold text-primary">₹{cartTotal}</p>
              </div>
              <Button onClick={() => toast.success('Order placed successfully!')}>
                <Check className="h-4 w-4 mr-2" />
                Place Order
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Products Grid */}
      <div className="grid grid-cols-2 gap-4">
        {filteredMedicines.map(medicine => (
          <Card key={medicine.id} className="overflow-hidden">
            <CardContent className="p-0">
              {/* Image */}
              <div className="relative h-28 bg-muted/30 flex items-center justify-center">
                <span className="text-4xl">{medicine.image}</span>
                {medicine.organic && (
                  <Badge className="absolute top-2 left-2 bg-success/90 text-success-foreground text-[10px]">
                    Organic
                  </Badge>
                )}
                {medicine.originalPrice && (
                  <Badge className="absolute top-2 right-2 bg-destructive/90 text-destructive-foreground text-[10px]">
                    {Math.round((1 - medicine.price / medicine.originalPrice) * 100)}% OFF
                  </Badge>
                )}
                <button
                  onClick={() => toggleFavorite(medicine.id)}
                  className="absolute bottom-2 right-2 w-7 h-7 bg-background/90 rounded-full flex items-center justify-center"
                >
                  <Heart className={`h-4 w-4 ${favorites.includes(medicine.id) ? 'fill-destructive text-destructive' : 'text-muted-foreground'}`} />
                </button>
              </div>
              
              {/* Info */}
              <div className="p-3 space-y-2">
                <div>
                  <p className="text-xs text-muted-foreground">{medicine.brand}</p>
                  <p className="text-sm font-medium text-foreground line-clamp-2">{medicine.name}</p>
                </div>
                
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-warning text-warning" />
                  <span className="text-xs font-medium">{medicine.rating}</span>
                  <span className="text-xs text-muted-foreground">({medicine.reviews})</span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {medicine.targetDiseases.slice(0, 2).map(disease => (
                    <span key={disease} className="text-[10px] px-1.5 py-0.5 bg-muted rounded-full text-muted-foreground">
                      {disease}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div>
                    <p className="text-sm font-bold text-primary">₹{medicine.price}</p>
                    {medicine.originalPrice && (
                      <p className="text-xs text-muted-foreground line-through">₹{medicine.originalPrice}</p>
                    )}
                  </div>
                  <Button 
                    size="sm" 
                    disabled={!medicine.inStock}
                    onClick={() => addToCart(medicine)}
                    className="h-8 px-3"
                  >
                    {medicine.inStock ? (
                      <>
                        <Plus className="h-3 w-3 mr-1" />
                        Add
                      </>
                    ) : (
                      'Out of Stock'
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredMedicines.length === 0 && (
        <div className="text-center py-12">
          <p className="text-4xl mb-3">🔍</p>
          <p className="text-muted-foreground">No medicines found</p>
          <p className="text-sm text-muted-foreground">Try a different search term</p>
        </div>
      )}
    </div>
  );
}
