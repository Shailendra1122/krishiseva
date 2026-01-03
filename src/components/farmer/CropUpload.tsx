import { useState, useRef } from 'react';
import { Upload, Camera, X, AlertTriangle, CheckCircle, Info, Loader2, Pill, ShoppingCart, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DiseaseResult } from '@/types';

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

// Simulated AI results with medicine suggestions
const mockDiseaseResults: ExtendedDiseaseResult[] = [
  {
    diseaseName: "Leaf Rust (Puccinia triticina)",
    severity: 'medium',
    confidence: 87,
    treatment: [
      "Apply fungicide containing propiconazole or tebuconazole",
      "Remove heavily infected leaves",
      "Ensure proper plant spacing for air circulation"
    ],
    prevention: [
      "Use rust-resistant wheat varieties",
      "Apply preventive fungicide before symptoms appear",
      "Avoid excessive nitrogen fertilization"
    ],
    medicines: [
      { name: 'Propiconazole 25% EC', brand: 'Tilt', dosage: '1ml/L', price: 450, icon: '🧪', organic: false },
      { name: 'Tebuconazole 25.9% EC', brand: 'Folicur', dosage: '1.5ml/L', price: 520, icon: '💊', organic: false },
      { name: 'Mancozeb 75% WP', brand: 'Dithane M-45', dosage: '2.5g/L', price: 350, icon: '🟤', organic: false }
    ]
  },
  {
    diseaseName: "Powdery Mildew",
    severity: 'low',
    confidence: 92,
    treatment: [
      "Apply sulfur-based fungicide",
      "Increase air circulation around plants",
      "Remove affected leaves carefully"
    ],
    prevention: [
      "Plant resistant varieties",
      "Avoid overhead watering",
      "Maintain proper spacing"
    ],
    medicines: [
      { name: 'Sulfur 80% WDG', brand: 'Sulfex', dosage: '2g/L', price: 180, icon: '🟡', organic: true },
      { name: 'Neem Oil 10000 PPM', brand: 'NeemGuard', dosage: '3ml/L', price: 320, icon: '🌿', organic: true },
      { name: 'Propiconazole 25% EC', brand: 'Tilt', dosage: '1ml/L', price: 450, icon: '🧪', organic: false }
    ]
  },
  {
    diseaseName: "Brown Spot Disease",
    severity: 'high',
    confidence: 78,
    treatment: [
      "Apply copper-based fungicide immediately",
      "Remove and destroy infected plant parts",
      "Avoid working with wet plants"
    ],
    prevention: [
      "Use disease-free seeds",
      "Practice crop rotation",
      "Maintain field sanitation"
    ],
    medicines: [
      { name: 'Copper Oxychloride 50% WP', brand: 'Blitox', dosage: '3g/L', price: 280, icon: '🔵', organic: true },
      { name: 'Tebuconazole 25.9% EC', brand: 'Folicur', dosage: '1.5ml/L', price: 520, icon: '💊', organic: false },
      { name: 'Trichoderma Viride', brand: 'BioShield', dosage: '5g/L', price: 250, icon: '🦠', organic: true }
    ]
  }
];

interface CropUploadProps {
  onNavigateToMedicines?: () => void;
}

export function CropUpload({ onNavigateToMedicines }: CropUploadProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<ExtendedDiseaseResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const analyzeImage = () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      const randomResult = mockDiseaseResults[Math.floor(Math.random() * mockDiseaseResults.length)];
      setResult(randomResult);
      setIsAnalyzing(false);
    }, 2500);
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

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <div className="card-elevated p-6">
        <h2 className="text-xl font-bold text-foreground mb-4">Upload Crop Image</h2>
        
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
              Scan Another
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
