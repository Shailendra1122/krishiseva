import { useState } from 'react';
import { Home, Camera, Sprout, Store, ArrowLeft, BarChart3, Pill } from 'lucide-react';
import { Header } from '@/components/Header';
import { AssistantBot } from '@/components/AssistantBot';
import { DashboardHome } from '@/components/farmer/DashboardHome';
import { CropUpload } from '@/components/farmer/CropUpload';
import { SoilAnalysis } from '@/components/farmer/SoilAnalysis';
import { MarketAccess } from '@/components/farmer/MarketAccess';
import { Analytics } from '@/components/farmer/Analytics';
import { MedicineMarketplace } from '@/components/farmer/MedicineMarketplace';
import { Button } from '@/components/ui/button';

type Tab = 'home' | 'disease' | 'soil' | 'market' | 'analytics' | 'medicines';

const tabs = [
  { id: 'home' as Tab, label: 'Home', icon: Home },
  { id: 'disease' as Tab, label: 'Scan', icon: Camera },
  { id: 'medicines' as Tab, label: 'Meds', icon: Pill },
  { id: 'market' as Tab, label: 'Market', icon: Store },
  { id: 'analytics' as Tab, label: 'Stats', icon: BarChart3 },
];

export default function FarmerDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  const handleNavigate = (tab: 'disease' | 'soil' | 'market' | 'analytics' | 'medicines') => {
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-b border-border">
        <div className="container py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {activeTab !== 'home' && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0"
                  onClick={() => setActiveTab('home')}
                >
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              )}
              <div>
                <h1 className="text-xl font-bold text-foreground">
                  {activeTab === 'home' && 'Welcome, Farmer! 👨‍🌾'}
                  {activeTab === 'disease' && 'Crop Health Scanner'}
                  {activeTab === 'soil' && 'Soil Analysis'}
                  {activeTab === 'market' && 'Market Access'}
                  {activeTab === 'analytics' && 'Farm Analytics'}
                  {activeTab === 'medicines' && 'Medicine Store'}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {activeTab === 'home' && 'What would you like to do today?'}
                  {activeTab === 'disease' && 'Upload a photo to detect diseases'}
                  {activeTab === 'soil' && 'Analyze your soil for best crops'}
                  {activeTab === 'market' && 'Connect with buyers and sell crops'}
                  {activeTab === 'analytics' && 'Insights, predictions & trends'}
                  {activeTab === 'medicines' && 'Buy quality agri-medicines'}
                </p>
              </div>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <span className="text-3xl">
                {activeTab === 'home' && '🏠'}
                {activeTab === 'disease' && '📷'}
                {activeTab === 'soil' && '🌱'}
                {activeTab === 'market' && '🏪'}
                {activeTab === 'analytics' && '📊'}
                {activeTab === 'medicines' && '💊'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="container py-6 pb-24">
        {activeTab === 'home' && <DashboardHome onNavigate={handleNavigate} />}
        {activeTab === 'disease' && <CropUpload onNavigateToMedicines={() => setActiveTab('medicines')} />}
        {activeTab === 'soil' && <SoilAnalysis />}
        {activeTab === 'market' && <MarketAccess />}
        {activeTab === 'analytics' && <Analytics />}
        {activeTab === 'medicines' && <MedicineMarketplace />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur border-t border-border z-40">
        <div className="container">
          <div className="flex items-center justify-around py-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                    isActive 
                      ? 'text-primary' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <div className={`p-2 rounded-xl transition-all ${
                    isActive ? 'bg-primary/10' : ''
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <AssistantBot />
    </div>
  );
}
