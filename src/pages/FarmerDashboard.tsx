import { useState } from 'react';
import { Home, Camera, Sprout, Store, ArrowLeft, BarChart3, Pill, Tractor, Landmark, Cloud } from 'lucide-react';
import { Header } from '@/components/Header';
import { AssistantBot } from '@/components/AssistantBot';
import { DashboardHome } from '@/components/farmer/DashboardHome';
import { CropUpload } from '@/components/farmer/CropUpload';
import { SoilAnalysis } from '@/components/farmer/SoilAnalysis';
import { MarketAccess } from '@/components/farmer/MarketAccess';
import { Analytics } from '@/components/farmer/Analytics';
import { MedicineMarketplace } from '@/components/farmer/MedicineMarketplace';
import { RentalServicesPage } from '@/components/farmer/RentalServicesPage';
import { GovernmentSchemesPage } from '@/components/farmer/GovernmentSchemesPage';
import { WeatherWidget } from '@/components/farmer/WeatherWidget';
import { Button } from '@/components/ui/button';

type Tab = 'home' | 'disease' | 'soil' | 'market' | 'analytics' | 'medicines' | 'rentals' | 'schemes' | 'weather';

const tabs = [
  { id: 'home' as Tab, label: 'Home', icon: Home },
  { id: 'disease' as Tab, label: 'Scan', icon: Camera },
  { id: 'medicines' as Tab, label: 'Meds', icon: Pill },
  { id: 'rentals' as Tab, label: 'Rentals', icon: Tractor },
  { id: 'schemes' as Tab, label: 'Schemes', icon: Landmark },
];

const tabInfo: Record<Tab, { title: string; subtitle: string; emoji: string }> = {
  home: { title: 'Welcome, Farmer! 👨‍🌾', subtitle: 'What would you like to do today?', emoji: '🏠' },
  disease: { title: 'Crop Health Scanner', subtitle: 'Upload a photo to detect diseases', emoji: '📷' },
  soil: { title: 'Soil Analysis', subtitle: 'Analyze your soil for best crops', emoji: '🌱' },
  market: { title: 'Market Access', subtitle: 'Connect with buyers and sell crops', emoji: '🏪' },
  analytics: { title: 'Farm Analytics', subtitle: 'Insights, predictions & trends', emoji: '📊' },
  medicines: { title: 'Medicine Store', subtitle: 'Buy quality agri-medicines', emoji: '💊' },
  rentals: { title: 'Equipment Rental', subtitle: 'Rent farming equipment easily', emoji: '🚜' },
  schemes: { title: 'Government Schemes', subtitle: 'Explore subsidies & benefits', emoji: '🏛️' },
  weather: { title: 'Weather Advisory', subtitle: 'Hyperlocal weather forecasts', emoji: '☁️' },
};

export default function FarmerDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  const handleNavigate = (tab: Tab) => {
    setActiveTab(tab);
  };

  const currentTabInfo = tabInfo[activeTab];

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
                  {currentTabInfo.title}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {currentTabInfo.subtitle}
                </p>
              </div>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <span className="text-3xl">{currentTabInfo.emoji}</span>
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
        {activeTab === 'rentals' && <RentalServicesPage />}
        {activeTab === 'schemes' && <GovernmentSchemesPage />}
        {activeTab === 'weather' && (
          <div className="space-y-6">
            <WeatherWidget />
          </div>
        )}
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
                  className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all ${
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
                  <span className="text-[10px] md:text-xs font-medium">{tab.label}</span>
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
