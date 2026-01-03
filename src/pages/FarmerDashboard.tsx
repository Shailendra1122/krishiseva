import { useState } from 'react';
import { Camera, Sprout, Store, ChevronRight } from 'lucide-react';
import { Header } from '@/components/Header';
import { AssistantBot } from '@/components/AssistantBot';
import { CropUpload } from '@/components/farmer/CropUpload';
import { SoilIntelligence } from '@/components/farmer/SoilIntelligence';
import { MarketAccess } from '@/components/farmer/MarketAccess';

type Tab = 'disease' | 'soil' | 'market';

const tabs = [
  { id: 'disease' as Tab, label: 'Crop Health', icon: Camera },
  { id: 'soil' as Tab, label: 'Soil', icon: Sprout },
  { id: 'market' as Tab, label: 'Market', icon: Store },
];

export default function FarmerDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('disease');

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Welcome Banner */}
      <div className="bg-primary/5 border-b border-border">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-foreground">Welcome, Farmer!</h1>
              <p className="text-sm text-muted-foreground">What would you like to do today?</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-2xl">👨‍🌾</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="sticky top-16 z-30 bg-background border-b border-border">
        <div className="container">
          <nav className="flex gap-1 py-2 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm whitespace-nowrap transition-all ${
                    isActive 
                      ? 'bg-primary text-primary-foreground shadow-md' 
                      : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Content */}
      <main className="container py-6">
        {activeTab === 'disease' && <CropUpload />}
        {activeTab === 'soil' && <SoilIntelligence />}
        {activeTab === 'market' && <MarketAccess />}
      </main>

      <AssistantBot />
    </div>
  );
}
