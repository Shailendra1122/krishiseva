import { useState } from 'react';
import { CheckCircle } from 'lucide-react';

interface Crop {
  name: string;
  icon: string;
  category: 'plant' | 'vegetable';
}

const crops: Crop[] = [
  // Plants
  { name: 'Wheat', icon: '🌾', category: 'plant' },
  { name: 'Rice', icon: '🌾', category: 'plant' },
  { name: 'Cotton', icon: '🌿', category: 'plant' },
  { name: 'Sugarcane', icon: '🎋', category: 'plant' },
  { name: 'Maize', icon: '🌽', category: 'plant' },
  { name: 'Soybean', icon: '🫘', category: 'plant' },
  // Vegetables
  { name: 'Tomato', icon: '🍅', category: 'vegetable' },
  { name: 'Potato', icon: '🥔', category: 'vegetable' },
  { name: 'Onion', icon: '🧅', category: 'vegetable' },
  { name: 'Carrot', icon: '🥕', category: 'vegetable' },
  { name: 'Cabbage', icon: '🥬', category: 'vegetable' },
  { name: 'Chili', icon: '🌶️', category: 'vegetable' },
];

interface CropSelectionProps {
  onSelect?: (crop: Crop) => void;
}

export function CropSelection({ onSelect }: CropSelectionProps) {
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'plant' | 'vegetable'>('plant');

  const handleSelect = (crop: Crop) => {
    setSelectedCrop(crop.name);
    onSelect?.(crop);
  };

  const filteredCrops = crops.filter(c => c.category === activeTab);

  return (
    <div className="card-elevated p-5">
      <h3 className="font-semibold text-foreground mb-4">Select Your Crop</h3>
      
      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setActiveTab('plant')}
          className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all ${
            activeTab === 'plant'
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          🌾 Plants
        </button>
        <button
          onClick={() => setActiveTab('vegetable')}
          className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all ${
            activeTab === 'vegetable'
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          }`}
        >
          🥬 Vegetables
        </button>
      </div>

      {/* Crop Grid */}
      <div className="grid grid-cols-3 gap-3">
        {filteredCrops.map((crop) => (
          <button
            key={crop.name}
            onClick={() => handleSelect(crop)}
            className={`relative p-4 rounded-xl border-2 transition-all text-center ${
              selectedCrop === crop.name
                ? 'border-primary bg-primary/5'
                : 'border-transparent bg-muted/50 hover:bg-muted'
            }`}
          >
            {selectedCrop === crop.name && (
              <div className="absolute top-2 right-2">
                <CheckCircle className="h-4 w-4 text-primary" />
              </div>
            )}
            <span className="text-3xl block mb-2">{crop.icon}</span>
            <span className="text-sm font-medium text-foreground">{crop.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
