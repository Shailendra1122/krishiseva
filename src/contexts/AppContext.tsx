import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UserRole, Language, CropListing } from '@/types';

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  cropListings: CropListing[];
  addCropListing: (listing: Omit<CropListing, 'id' | 'createdAt'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const sampleListings: CropListing[] = [
  {
    id: '1',
    farmerId: 'f1',
    farmerName: 'Ramesh Kumar',
    cropType: 'Wheat',
    quantity: '50',
    unit: 'Quintals',
    location: 'Ludhiana, Punjab',
    healthStatus: 'healthy',
    createdAt: new Date(),
  },
  {
    id: '2',
    farmerId: 'f2',
    farmerName: 'Suresh Patel',
    cropType: 'Rice',
    quantity: '30',
    unit: 'Quintals',
    location: 'Amritsar, Punjab',
    healthStatus: 'mild-issue',
    createdAt: new Date(),
  },
  {
    id: '3',
    farmerId: 'f3',
    farmerName: 'Mohan Singh',
    cropType: 'Cotton',
    quantity: '25',
    unit: 'Quintals',
    location: 'Bathinda, Punjab',
    healthStatus: 'healthy',
    createdAt: new Date(),
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [cropListings, setCropListings] = useState<CropListing[]>(sampleListings);

  const addCropListing = (listing: Omit<CropListing, 'id' | 'createdAt'>) => {
    const newListing: CropListing = {
      ...listing,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    setCropListings(prev => [newListing, ...prev]);
  };

  return (
    <AppContext.Provider value={{ 
      role, 
      setRole, 
      language, 
      setLanguage,
      cropListings,
      addCropListing,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
