import { useState, useRef } from 'react';
import { Upload, Camera, X, AlertTriangle, CheckCircle, Info, Loader2, Pill, ShoppingCart, ExternalLink, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DiseaseResult } from '@/types';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useTranslation } from '@/hooks/useTranslation';
import { CropSelection } from './CropSelection';

interface MedicineSuggestion {
  name: string;
  brand: string;
  dosage: string;
  price: number;
  icon: string;
  organic: boolean;
}

interface ExtendedDiseaseResult extends DiseaseResult {
  medicines: MedicineSuggestion[];
}

interface CropUploadProps {
  onNavigateToMedicines?: () => void;
}

interface SelectedCrop {
  name: string;
  icon: string;
  category: 'plant' | 'vegetable';
  season?: string;
}

export function CropUpload({ onNavigateToMedicines }: CropUploadProps) {
  const { t } = useTranslation();
  const [step, setStep] = useState<'select' | 'scan'>('select');
  const [selectedCrop, setSelectedCrop] = useState<SelectedCrop | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<ExtendedDiseaseResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCropSelect = (crop: SelectedCrop) => {
    setSelectedCrop(crop);
  };

  const handleConfirmCrop = () => {
    if (selectedCrop) {
      setStep('scan');
    }
  };

  const handleBackToSelection = () => {
    setStep('select');
    setSelectedImage(null);
    setResult(null);
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('analyze-crop', {
        body: { imageBase64: selectedImage }
      });

      if (error) {
        console.error('Analysis error:', error);
        toast.error('Failed to analyze image. Please try again.');
        return;
      }

      if (data.error) {
        toast.error(data.error);
        return;
      }

      setResult(data as ExtendedDiseaseResult);
      toast.success('Analysis complete!');
    } catch (err) {
      console.error('Error analyzing image:', err);
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getSeverityConfig = (severity: DiseaseResult['severity']) => {
    switch (severity) {
      case 'low':
        return { 
          class: 'status-low', 
          icon: CheckCircle, 
          label: 'Low Severity',
          bg: 'bg-success/10'
        };
      case 'medium':
        return { 
          class: 'status-medium', 
          icon: Info, 
          label: 'Medium Severity',
          bg: 'bg-warning/10'
        };
      case 'high':
        return { 
          class: 'status-high', 
          icon: AlertTriangle, 
          label: 'High Severity',
          bg: 'bg-destructive/10'
        };
    }
  };

  // Step 1: Crop Selection
  if (step === 'select') {
    return (
      <div className="space-y-6">
        <CropSelection onSelect={handleCropSelect} />
        
        {selectedCrop && (
          <Button 
            onClick={handleConfirmCrop} 
            className="w-full"
            size="lg"
          >
            <CheckCircle className="h-5 w-5 mr-2" />
            Continue with {selectedCrop.icon} {selectedCrop.name}
          </Button>
        )}
      </div>
    );
  }

  // Step 2: Scan/Upload
  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button 
        variant="ghost" 
        onClick={handleBackToSelection}
        className="gap-2 text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to crop selection
      </Button>

      {/* Selected Crop Badge */}
      <div className="flex items-center gap-2 p-3 rounded-xl bg-primary/10 border border-primary/20">
        <span className="text-2xl">{selectedCrop?.icon}</span>
        <div>
          <p className="font-semibold text-foreground">{selectedCrop?.name}</p>
          <p className="text-xs text-muted-foreground">Scanning for diseases</p>
        </div>
      </div>

      {/* Upload Section */}
      <div className="card-elevated p-6">
        <h2 className="text-xl font-bold text-foreground mb-4">{t('tabInfo.disease.title')}</h2>
        <p className="text-sm text-muted-foreground mb-4">Upload a photo of your {selectedCrop?.name.toLowerCase()} plant</p>
        {!selectedImage ? (
          <div className="upload-zone" onClick={() => fileInputRef.current?.click()}>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageSelect}
              accept="image/*"
              className="hidden"
            />
            <div className="space-y-4">
              <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
                <Upload className="h-10 w-10 text-primary" />
              </div>
              <div>
                <p className="text-lg font-semibold text-foreground">Tap to upload photo</p>
                <p className="text-sm text-muted-foreground mt-1">Take a clear photo of the affected crop area</p>
              </div>
              <div className="flex items-center justify-center gap-4">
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
              <img 
                src={selectedImage} 
                alt="Selected crop" 
                className="w-full h-64 object-cover"
              />
              <button
                onClick={clearImage}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-background/90 backdrop-blur flex items-center justify-center shadow-lg hover:bg-background transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            {!result && (
              <Button 
                onClick={analyzeImage} 
                disabled={isAnalyzing}
                className="w-full"
                size="lg"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Analyzing with AI...
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-5 w-5" />
                    Analyze Crop Health
                  </>
                )}
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Results Section */}
      {result && (
        <div className="card-elevated p-6 animate-slide-up">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-foreground">{result.diseaseName}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                AI Confidence: {result.confidence}%
              </p>
            </div>
            {(() => {
              const config = getSeverityConfig(result.severity);
              const Icon = config.icon;
              return (
                <span className={`status-badge ${config.class}`}>
                  <Icon className="h-4 w-4" />
                  {config.label}
                </span>
              );
            })()}
          </div>

          {/* Treatment */}
          <div className="mb-6">
            <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded bg-destructive/10 text-destructive flex items-center justify-center text-sm">💊</span>
              Treatment
            </h4>
            <ul className="space-y-2">
              {result.treatment.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="w-5 h-5 rounded-full bg-muted flex items-center justify-center shrink-0 mt-0.5 text-xs font-medium">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Prevention */}
          <div>
            <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded bg-success/10 text-success flex items-center justify-center text-sm">🛡️</span>
              Prevention Tips
            </h4>
            <ul className="space-y-2">
              {result.prevention.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-success shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Medicine Suggestions */}
          {result.medicines && result.medicines.length > 0 && (
            <div className="mt-6 pt-6 border-t border-border">
              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded bg-primary/10 text-primary flex items-center justify-center text-sm">
                  <Pill className="h-4 w-4" />
                </span>
                Recommended Medicines
              </h4>
              <div className="space-y-3">
                {result.medicines.map((medicine, i) => (
                  <Card key={i} className="border-border/50">
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{medicine.icon}</span>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-medium text-foreground">{medicine.name}</p>
                              {medicine.organic && (
                                <span className="px-1.5 py-0.5 bg-success/10 text-success text-[10px] rounded-full">
                                  Organic
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground">{medicine.brand} • {medicine.dosage}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-primary">₹{medicine.price}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {onNavigateToMedicines && (
                <Button 
                  variant="outline" 
                  className="w-full mt-4 gap-2"
                  onClick={onNavigateToMedicines}
                >
                  <ShoppingCart className="h-4 w-4" />
                  Browse Medicine Store
                  <ExternalLink className="h-3 w-3" />
                </Button>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="mt-6 pt-6 border-t border-border flex gap-3">
            <Button variant="outline" onClick={clearImage} className="flex-1">
              Analyze Another
            </Button>
            <Button variant="default" className="flex-1">
              Save Report
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
