import { useState, useRef } from 'react';
import { Upload, Droplets, FlaskConical, Leaf, Gauge, Camera, Loader2, Sprout, Calendar, Lightbulb, X, ArrowLeft, FileText, Pill, TestTube, Beaker } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
  nitrogen?: number;
  phosphorus?: number;
  potassium?: number;
  recommendedCrops?: { name: string; suitability: number; icon: string }[];
  plantingSeasons?: { crop: string; season: string; icon: string }[];
  tips?: string[];
  medicines?: { name: string; purpose: string; dosage: string }[];
}

interface NutrientInputs {
  nitrogen: string;
  phosphorus: string;
  potassium: string;
  ph: string;
}

type AnalysisMethod = 'select' | 'image' | 'nutrients';

export function SoilAnalysis() {
  const { t } = useTranslation();
  const [step, setStep] = useState<AnalysisMethod>('select');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [metrics, setMetrics] = useState<SoilMetrics | null>(null);
  const [nutrientInputs, setNutrientInputs] = useState<NutrientInputs>({
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    ph: ''
  });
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

  const analyzeSoilImage = async () => {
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

  const analyzeSoilNutrients = async () => {
    const { nitrogen, phosphorus, potassium, ph } = nutrientInputs;
    
    if (!nitrogen || !phosphorus || !potassium || !ph) {
      toast.error('Please fill in all nutrient values');
      return;
    }

    setIsAnalyzing(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('analyze-soil', {
        body: { 
          nutrients: {
            nitrogen: parseFloat(nitrogen),
            phosphorus: parseFloat(phosphorus),
            potassium: parseFloat(potassium),
            ph: parseFloat(ph)
          }
        }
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

      setMetrics({
        ...data as SoilMetrics,
        nitrogen: parseFloat(nitrogen),
        phosphorus: parseFloat(phosphorus),
        potassium: parseFloat(potassium),
      });
      toast.success('Soil analysis complete!');
    } catch (err) {
      console.error('Error analyzing soil:', err);
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleBack = () => {
    setStep('select');
    setSelectedImage(null);
    setMetrics(null);
    setNutrientInputs({ nitrogen: '', phosphorus: '', potassium: '', ph: '' });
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

  // Step 1: Select Analysis Method
  if (step === 'select') {
    return (
      <div className="space-y-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">Soil Nutrient Analysis</h2>
          <p className="text-muted-foreground">Choose how you want to analyze your soil</p>
        </div>

        <div className="grid gap-4">
          {/* Upload Soil Image Option */}
          <button
            onClick={() => setStep('image')}
            className="card-elevated p-6 text-left hover:border-primary/50 transition-all group"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Camera className="h-7 w-7 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground text-lg mb-1">Upload Soil Image</h3>
                <p className="text-sm text-muted-foreground">
                  Take a photo of your soil and our AI will analyze its properties
                </p>
              </div>
            </div>
          </button>

          {/* Enter Nutrient Values Option */}
          <button
            onClick={() => setStep('nutrients')}
            className="card-elevated p-6 text-left hover:border-primary/50 transition-all group"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <FileText className="h-7 w-7 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground text-lg mb-1">Enter Soil Test Data</h3>
                <p className="text-sm text-muted-foreground">
                  Input N-P-K values from your soil test report for AI analysis
                </p>
              </div>
            </div>
          </button>
        </div>

        {/* Info Card */}
        <div className="p-4 rounded-xl bg-info/10 border border-info/20">
          <div className="flex gap-3">
            <FlaskConical className="h-5 w-5 text-info shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground mb-1">Get Recommendations</p>
              <p className="text-xs text-muted-foreground">
                Receive crop suggestions, fertilizer recommendations, and soil improvement tips based on your analysis
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Step 2a: Nutrient Input Form
  if (step === 'nutrients' && !metrics) {
    return (
      <div className="space-y-6">
        <Button 
          variant="ghost" 
          onClick={handleBack}
          className="gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to options
        </Button>

        <div className="card-elevated p-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center mx-auto mb-4">
              <Beaker className="h-8 w-8 text-accent" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">Soil Nutrient Analysis</h2>
            <p className="text-sm text-muted-foreground">
              Enter your soil test report data below to receive an AI-optimized fertilizer schedule
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="space-y-2">
              <Label htmlFor="nitrogen" className="text-sm font-medium">
                Nitrogen (N)
              </Label>
              <div className="relative">
                <Input
                  id="nitrogen"
                  type="number"
                  placeholder="e.g. 50"
                  value={nutrientInputs.nitrogen}
                  onChange={(e) => setNutrientInputs(prev => ({ ...prev, nitrogen: e.target.value }))}
                  className="pr-12"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">kg/ha</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phosphorus" className="text-sm font-medium">
                Phosphorus (P)
              </Label>
              <div className="relative">
                <Input
                  id="phosphorus"
                  type="number"
                  placeholder="e.g. 50"
                  value={nutrientInputs.phosphorus}
                  onChange={(e) => setNutrientInputs(prev => ({ ...prev, phosphorus: e.target.value }))}
                  className="pr-12"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">kg/ha</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="potassium" className="text-sm font-medium">
                Potassium (K)
              </Label>
              <div className="relative">
                <Input
                  id="potassium"
                  type="number"
                  placeholder="e.g. 50"
                  value={nutrientInputs.potassium}
                  onChange={(e) => setNutrientInputs(prev => ({ ...prev, potassium: e.target.value }))}
                  className="pr-12"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">kg/ha</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ph" className="text-sm font-medium">
                pH Level
              </Label>
              <Input
                id="ph"
                type="number"
                step="0.1"
                placeholder="e.g. 6.5"
                value={nutrientInputs.ph}
                onChange={(e) => setNutrientInputs(prev => ({ ...prev, ph: e.target.value }))}
              />
            </div>
          </div>

          <Button 
            onClick={analyzeSoilNutrients} 
            disabled={isAnalyzing} 
            className="w-full" 
            size="lg"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Generating Report...
              </>
            ) : (
              <>
                <TestTube className="h-5 w-5" />
                Generate Report
              </>
            )}
          </Button>
        </div>
      </div>
    );
  }

  // Step 2b: Image Upload
  if (step === 'image' && !metrics) {
    return (
      <div className="space-y-6">
        <Button 
          variant="ghost" 
          onClick={handleBack}
          className="gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to options
        </Button>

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
              <Button onClick={analyzeSoilImage} disabled={isAnalyzing} className="w-full" size="lg">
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
            </div>
          )}
        </div>
      </div>
    );
  }

  // Step 3: Results Display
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

  const medicines = metrics?.medicines || [
    { name: 'Urea', purpose: 'Nitrogen supplement', dosage: '50 kg/acre' },
    { name: 'DAP', purpose: 'Phosphorus & Nitrogen', dosage: '30 kg/acre' },
    { name: 'MOP', purpose: 'Potassium supplement', dosage: '25 kg/acre' },
  ];

  return (
    <div className="space-y-6">
      <Button 
        variant="ghost" 
        onClick={handleBack}
        className="gap-2 text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        New Analysis
      </Button>

      {/* NPK Values Display (if from nutrient input) */}
      {metrics?.nitrogen !== undefined && (
        <div className="card-elevated p-5 animate-slide-up">
          <h3 className="font-semibold text-foreground mb-4">Your Soil Test Values</h3>
          <div className="grid grid-cols-4 gap-3">
            <div className="text-center p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <p className="text-2xl font-bold text-emerald-600">{metrics.nitrogen}</p>
              <p className="text-xs text-muted-foreground">N (kg/ha)</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
              <p className="text-2xl font-bold text-blue-600">{metrics.phosphorus}</p>
              <p className="text-xs text-muted-foreground">P (kg/ha)</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-orange-500/10 border border-orange-500/20">
              <p className="text-2xl font-bold text-orange-600">{metrics.potassium}</p>
              <p className="text-xs text-muted-foreground">K (kg/ha)</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
              <p className="text-2xl font-bold text-purple-600">{metrics.ph}</p>
              <p className="text-xs text-muted-foreground">pH</p>
            </div>
          </div>
        </div>
      )}

      {/* Soil Type Info */}
      {metrics?.soilType && (
        <div className="card-elevated p-5 animate-slide-up">
          <h3 className="font-semibold text-foreground mb-2">Soil Type: {metrics.soilType}</h3>
          {metrics.color && <p className="text-sm text-muted-foreground">Color: {metrics.color}</p>}
          {metrics.texture && <p className="text-sm text-muted-foreground">Texture: {metrics.texture}</p>}
        </div>
      )}

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 animate-slide-up">
        <div className="card-elevated p-4 text-center">
          <div className="w-12 h-12 rounded-xl bg-info/10 flex items-center justify-center mx-auto mb-2">
            <Droplets className="h-6 w-6 text-info" />
          </div>
          <p className="text-2xl font-bold text-foreground">{metrics?.moisture}%</p>
          <p className="text-xs text-muted-foreground">Moisture</p>
        </div>
        <div className="card-elevated p-4 text-center">
          <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center mx-auto mb-2">
            <FlaskConical className="h-6 w-6 text-success" />
          </div>
          <p className="text-2xl font-bold text-foreground">{metrics?.ph}</p>
          <p className="text-xs text-muted-foreground">pH Level</p>
        </div>
        <div className="card-elevated p-4 text-center">
          <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mx-auto mb-2">
            <Leaf className="h-6 w-6 text-secondary" />
          </div>
          <p className={`text-2xl font-bold ${getFertilityColor(metrics?.fertility || 'Low')}`}>
            {metrics?.fertility}
          </p>
          <p className="text-xs text-muted-foreground">Fertility</p>
        </div>
        <div className="card-elevated p-4 text-center">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-2">
            <Gauge className="h-6 w-6 text-accent" />
          </div>
          <p className="text-2xl font-bold text-foreground">{metrics?.efficiency}%</p>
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

      {/* Fertilizer/Medicine Recommendations */}
      <div className="card-elevated p-5 animate-slide-up">
        <div className="flex items-center gap-2 mb-4">
          <Pill className="h-5 w-5 text-primary" />
          <h3 className="font-semibold text-foreground">Fertilizer Recommendations</h3>
        </div>
        <div className="space-y-3">
          {medicines.map((med, i) => (
            <div key={i} className="p-3 rounded-xl bg-primary/5 border border-primary/10">
              <div className="flex justify-between items-start mb-1">
                <span className="font-medium text-foreground">{med.name}</span>
                <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                  {med.dosage}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{med.purpose}</p>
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
        onClick={handleBack}
      >
        Analyze Another Sample
      </Button>
    </div>
  );
}
