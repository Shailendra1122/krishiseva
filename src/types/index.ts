export type UserRole = 'farmer' | 'wholesaler' | null;

export type Language = 'en' | 'hi' | 'mr' | 'pa' | 'te' | 'ta';

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
}

export interface CropListing {
  id: string;
  farmerId: string;
  farmerName: string;
  cropType: string;
  quantity: string;
  unit: string;
  location: string;
  healthStatus: 'healthy' | 'mild-issue' | 'severe-issue';
  imageUrl?: string;
  createdAt: Date;
}

export interface DiseaseResult {
  diseaseName: string;
  severity: 'low' | 'medium' | 'high';
  confidence: number;
  treatment: string[];
  prevention: string[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
