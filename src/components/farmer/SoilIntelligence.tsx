import { Sprout, Lock, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function SoilIntelligence() {
  return (
    <div className="card-elevated p-6 relative overflow-hidden">
      {/* Coming Soon Badge */}
      <div className="absolute top-4 right-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-secondary/20 text-secondary-foreground">
          <Lock className="h-3 w-3" />
          Coming Soon
        </span>
      </div>

      <div className="text-center py-8">
        <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
          <Sprout className="h-10 w-10 text-accent" />
        </div>
        
        <h2 className="text-xl font-bold text-foreground mb-2">Soil Intelligence</h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-6">
          Get personalized crop recommendations based on your soil health, pH levels, and nutrient content
        </p>

        <div className="grid sm:grid-cols-3 gap-4 mb-8 max-w-lg mx-auto">
          <div className="p-4 rounded-xl bg-muted/50">
            <p className="text-2xl font-bold text-foreground">📊</p>
            <p className="text-sm text-muted-foreground mt-1">Soil Analysis</p>
          </div>
          <div className="p-4 rounded-xl bg-muted/50">
            <p className="text-2xl font-bold text-foreground">🌾</p>
            <p className="text-sm text-muted-foreground mt-1">Crop Matching</p>
          </div>
          <div className="p-4 rounded-xl bg-muted/50">
            <p className="text-2xl font-bold text-foreground">💧</p>
            <p className="text-sm text-muted-foreground mt-1">Irrigation Tips</p>
          </div>
        </div>

        <Button variant="secondary" className="gap-2">
          <Bell className="h-4 w-4" />
          Notify Me When Available
        </Button>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="soil-pattern" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="1" fill="currentColor" />
          </pattern>
          <rect width="100" height="100" fill="url(#soil-pattern)" />
        </svg>
      </div>
    </div>
  );
}
