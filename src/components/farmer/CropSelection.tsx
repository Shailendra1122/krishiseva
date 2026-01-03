import { useState } from 'react';
import { CheckCircle, Sparkles } from 'lucide-react';

interface Crop {
  name: string;
  icon: string;
  category: 'plant' | 'vegetable';
  season?: string;
}

const crops: Crop[] = [
  // Plants
  { name: 'Wheat', icon: '🌾', category: 'plant', season: 'Rabi' },
  { name: 'Rice', icon: '🍚', category: 'plant', season: 'Kharif' },
  { name: 'Cotton', icon: '🌿', category: 'plant', season: 'Kharif' },
  { name: 'Sugarcane', icon: '🎋', category: 'plant', season: 'Annual' },
  { name: 'Maize', icon: '🌽', category: 'plant', season: 'Kharif' },
  { name: 'Soybean', icon: '🫘', category: 'plant', season: 'Kharif' },
  // Vegetables
  { name: 'Tomato', icon: '🍅', category: 'vegetable', season: 'All Year' },
  { name: 'Potato', icon: '🥔', category: 'vegetable', season: 'Rabi' },
  { name: 'Onion', icon: '🧅', category: 'vegetable', season: 'Rabi' },
  { name: 'Carrot', icon: '🥕', category: 'vegetable', season: 'Winter' },
  { name: 'Cabbage', icon: '🥬', category: 'vegetable', season: 'Winter' },
  { name: 'Chili', icon: '🌶️', category: 'vegetable', season: 'All Year' },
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
    <div className="card-elevated overflow-hidden animate-fade-in">
      <div className="p-5 pb-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-secondary" />
            <h3 className="font-bold text-foreground text-lg">Select Your Crop</h3>
          </div>
          {selectedCrop && (
            <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
              {selectedCrop} selected
            </span>
          )}
        </div>
        
        {/* Tabs */}
        <div className="flex gap-2 p-1 bg-muted/50 rounded-xl">
          <button
            onClick={() => setActiveTab('plant')}
            className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'plant'
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            🌾 Crops
          </button>
          <button
            onClick={() => setActiveTab('vegetable')}
            className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'vegetable'
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            🥬 Vegetables
          </button>
        </div>
      </div>

      {/* Crop Grid */}
      <div className="p-5">
        <div className="grid grid-cols-3 gap-3">
          {filteredCrops.map((crop, index) => (
            <button
              key={crop.name}
              onClick={() => handleSelect(crop)}
              className={`relative p-4 rounded-2xl border-2 transition-all text-center group hover:scale-105 ${
                selectedCrop === crop.name
                  ? 'border-primary bg-primary/10 shadow-lg shadow-primary/10'
                  : 'border-border bg-card hover:border-primary/30 hover:bg-muted/50'
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {selectedCrop === crop.name && (
                <div className="absolute top-2 right-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                </div>
              )}
              <span className="text-4xl block mb-2 group-hover:scale-110 transition-transform">{crop.icon}</span>
              <span className="text-sm font-semibold text-foreground block">{crop.name}</span>
              {crop.season && (
                <span className="text-[10px] text-muted-foreground">{crop.season}</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
