import { useState } from 'react';
import { Package, Pill, Sprout } from 'lucide-react';
import { Header } from '@/components/Header';
import { AssistantBot } from '@/components/AssistantBot';
import { FarmerListings } from '@/components/wholesaler/FarmerListings';
import { MedicineOrders } from '@/components/wholesaler/MedicineOrders';

type TabType = 'crops' | 'medicines';

export default function WholesalerDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('crops');

  const tabs = [
    { id: 'crops' as const, label: 'Crop Listings', icon: Sprout },
    { id: 'medicines' as const, label: 'Medicine Orders', icon: Pill },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      
      {/* Welcome Banner */}
      <div className="bg-secondary/10 border-b border-border">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-foreground">Welcome, Buyer!</h1>
              <p className="text-sm text-muted-foreground">
                {activeTab === 'crops' 
                  ? 'Browse fresh produce from nearby farmers' 
                  : 'Manage medicine orders from farmers'}
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
              <span className="text-2xl">{activeTab === 'crops' ? '🏪' : '💊'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="container py-4">
        <div className="flex gap-2 p-1 bg-muted/50 rounded-xl">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium transition-all ${
                  isActive 
                    ? 'bg-primary text-primary-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-sm">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <main className="container pb-6">
        {activeTab === 'crops' && <FarmerListings />}
        {activeTab === 'medicines' && <MedicineOrders />}
      </main>

      <AssistantBot />
    </div>
  );
}
