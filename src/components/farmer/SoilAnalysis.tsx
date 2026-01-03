import { useState, useRef } from 'react';
import { Upload, Droplets, FlaskConical, Leaf, Gauge, Camera, Loader2, Sprout, Calendar, Lightbulb, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useTranslation } from '@/hooks/useTranslation';

interface SoilMetrics {
  moisture: number;
  ph: number;
  fertility: 'Low' | 'Medium' | 'High';
  efficiency: number;
  soilType?: string;
  color?: string;
  texture?: string;
  recommendedCrops?: { name: string; suitability: number; icon: string }[];
  plantingSeasons?: { crop: string; season: string; icon: string }[];
  tips?: string[];
}

export function SoilAnalysis() {
  const { t } = useTranslation();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [metrics, setMetrics] = useState<SoilMetrics | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setMetrics(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeSoil = async () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('analyze-soil', {
        body: { imageBase64: selectedImage }
      });

      if (error) {
        console.error('Analysis error:', error);
        toast.error('Failed to analyze soil. Please try again.');
        return;
      }

      if (data.error) {
        toast.error(data.error);
        return;
      }

      setMetrics(data as SoilMetrics);
      toast.success('Soil analysis complete!');
    } catch (err) {
      console.error('Error analyzing soil:', err);
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setMetrics(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getFertilityColor = (fertility: string) => {
    switch (fertility) {
      case 'High': return 'text-success';
      case 'Medium': return 'text-warning';
      default: return 'text-destructive';
    }
  };

  const recommendedCrops = metrics?.recommendedCrops || [
    { name: 'Wheat', suitability: 95, icon: '🌾' },
    { name: 'Rice', suitability: 88, icon: '🌾' },
    { name: 'Potato', suitability: 82, icon: '🥔' },
    { name: 'Onion', suitability: 78, icon: '🧅' },
  ];

  const plantingSeasons = metrics?.plantingSeasons || [
    { crop: 'Wheat', season: 'Oct - Nov', icon: '🌾' },
    { crop: 'Rice', season: 'Jun - Jul', icon: '🌾' },
    { crop: 'Potato', season: 'Oct - Dec', icon: '🥔' },
  ];

  const soilTips = metrics?.tips || [
    'Add organic compost to improve soil fertility',
    'Maintain pH between 6.0-7.0 for optimal growth',
    'Use mulching to retain soil moisture',
    'Rotate crops annually to prevent nutrient depletion',
  ];

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <div className="card-elevated p-6">
        <h2 className="text-xl font-bold text-foreground mb-4">{t('tabInfo.soil.title')}</h2>
        <p className="text-sm text-muted-foreground mb-4">
          {t('tabInfo.soil.subtitle')}
        </p>

        {!selectedImage ? (
          <div 
            className="upload-zone cursor-pointer" 
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageSelect}
              accept="image/*"
              className="hidden"
            />
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto">
                <Upload className="h-8 w-8 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Upload Soil Image</p>
                <p className="text-sm text-muted-foreground">Take a clear photo of your field soil</p>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Button variant="outline" size="sm" className="gap-2">
                  <Camera className="h-4 w-4" />
                  Camera
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Upload className="h-4 w-4" />
                  Gallery
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden">
              <img src={selectedImage} alt="Soil" className="w-full h-48 object-cover" />
              <button
                onClick={clearImage}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-background/90 backdrop-blur flex items-center justify-center shadow-lg hover:bg-background transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {!metrics && (
              <Button onClick={analyzeSoil} disabled={isAnalyzing} className="w-full" size="lg">
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Analyzing Soil with AI...
                  </>
                ) : (
                  <>
                    <FlaskConical className="h-5 w-5" />
                    Analyze Soil
                  </>
                )}
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Metrics Display */}
      {metrics && (
        <>
          {/* Soil Type Info */}
          {metrics.soilType && (
            <div className="card-elevated p-5 animate-slide-up">
              <h3 className="font-semibold text-foreground mb-2">Soil Type: {metrics.soilType}</h3>
              {metrics.color && <p className="text-sm text-muted-foreground">Color: {metrics.color}</p>}
              {metrics.texture && <p className="text-sm text-muted-foreground">Texture: {metrics.texture}</p>}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 animate-slide-up">
            <div className="card-elevated p-4 text-center">
              <div className="w-12 h-12 rounded-xl bg-info/10 flex items-center justify-center mx-auto mb-2">
                <Droplets className="h-6 w-6 text-info" />
              </div>
              <p className="text-2xl font-bold text-foreground">{metrics.moisture}%</p>
              <p className="text-xs text-muted-foreground">Moisture</p>
            </div>
            <div className="card-elevated p-4 text-center">
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center mx-auto mb-2">
                <FlaskConical className="h-6 w-6 text-success" />
              </div>
              <p className="text-2xl font-bold text-foreground">{metrics.ph}</p>
              <p className="text-xs text-muted-foreground">pH Level</p>
            </div>
            <div className="card-elevated p-4 text-center">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mx-auto mb-2">
                <Leaf className="h-6 w-6 text-secondary" />
              </div>
              <p className={`text-2xl font-bold ${getFertilityColor(metrics.fertility)}`}>
                {metrics.fertility}
              </p>
              <p className="text-xs text-muted-foreground">Fertility</p>
            </div>
            <div className="card-elevated p-4 text-center">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-2">
                <Gauge className="h-6 w-6 text-accent" />
              </div>
              <p className="text-2xl font-bold text-foreground">{metrics.efficiency}%</p>
              <p className="text-xs text-muted-foreground">Efficiency</p>
            </div>
          </div>

          {/* Recommended Crops */}
          <div className="card-elevated p-5 animate-slide-up">
            <div className="flex items-center gap-2 mb-4">
              <Sprout className="h-5 w-5 text-success" />
              <h3 className="font-semibold text-foreground">Recommended Crops</h3>
            </div>
            <div className="space-y-3">
              {recommendedCrops.map((crop) => (
                <div key={crop.name} className="flex items-center gap-3">
                  <span className="text-xl">{crop.icon}</span>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-foreground">{crop.name}</span>
                      <span className="text-muted-foreground">{crop.suitability}%</span>
                    </div>
                    <Progress value={crop.suitability} className="h-2" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Planting Season */}
          <div className="card-elevated p-5 animate-slide-up">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-5 w-5 text-info" />
              <h3 className="font-semibold text-foreground">Best Planting Season</h3>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {plantingSeasons.map((item) => (
                <div key={item.crop} className="text-center p-3 rounded-xl bg-muted/50">
                  <span className="text-2xl">{item.icon}</span>
                  <p className="text-sm font-medium text-foreground mt-1">{item.crop}</p>
                  <p className="text-xs text-muted-foreground">{item.season}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Soil Tips */}
          <div className="card-elevated p-5 animate-slide-up">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="h-5 w-5 text-warning" />
              <h3 className="font-semibold text-foreground">Soil Improvement Tips</h3>
            </div>
            <ul className="space-y-2">
              {soilTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="w-5 h-5 rounded-full bg-warning/10 text-warning flex items-center justify-center shrink-0 text-xs font-medium">
                    {i + 1}
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <Button 
            variant="outline" 
            className="w-full"
            onClick={clearImage}
          >
            Analyze Another Sample
          </Button>
        </>
      )}
    </div>
  );
}
