import { User, Store, Leaf, Sprout } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { useNavigate } from 'react-router-dom';

export function RoleSelector() {
  const { setRole } = useApp();
  const navigate = useNavigate();

  const handleRoleSelect = (role: 'farmer' | 'wholesaler') => {
    setRole(role);
    navigate(role === 'farmer' ? '/farmer' : '/wholesaler');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section with Role Selection integrated */}
      <section className="hero-section min-h-[70vh] flex flex-col justify-center relative pb-12">
        <div className="container py-12 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm border border-secondary/30 rounded-full px-4 py-2 mb-6 animate-fade-in">
            <Sprout className="h-4 w-4 text-secondary" />
            <span className="text-sm font-medium text-white/90">AI-Powered Farming Decisions</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 animate-slide-up drop-shadow-lg">
            Kissan-Mitra
          </h1>
          <p className="text-lg sm:text-xl text-white/85 max-w-2xl mx-auto animate-slide-up drop-shadow-md" style={{ animationDelay: '0.1s' }}>
            Empowering farmers with AI-driven crop disease detection, soil intelligence, and direct market access
          </p>
          
          {/* Decorative elements */}
          <div className="absolute top-10 left-10 opacity-20">
            <Leaf className="h-24 w-24 text-secondary animate-float" />
          </div>
          <div className="absolute bottom-10 right-10 opacity-20">
            <Leaf className="h-16 w-16 text-secondary animate-float" style={{ animationDelay: '1s' }} />
          </div>
        </div>

        {/* Who are you? - Now inside hero */}
        <div className="container relative z-20 mt-6">
          <h2 className="text-xl font-semibold text-center text-white mb-8 drop-shadow-md">
            Who are you?
          </h2>
          
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Farmer Card */}
            <button
              onClick={() => handleRoleSelect('farmer')}
              className="card-interactive p-8 text-left group bg-card/95 dark:bg-card/80 backdrop-blur-md border-border/50"
            >
              <div className="icon-circle-primary mb-6 group-hover:scale-110 transition-transform">
                <User className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Farmer</h3>
              <p className="text-muted-foreground">
                Upload crop images, detect diseases, get treatment advice, and list your produce
              </p>
              <div className="mt-6 flex items-center gap-2 text-primary font-medium">
                <span>Continue as Farmer</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </button>

            {/* Wholesaler Card */}
            <button
              onClick={() => handleRoleSelect('wholesaler')}
              className="card-interactive p-8 text-left group bg-card/95 dark:bg-card/80 backdrop-blur-md border-border/50"
            >
              <div className="icon-circle-secondary mb-6 group-hover:scale-110 transition-transform">
                <Store className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Mandi / Wholesaler</h3>
              <p className="text-muted-foreground">
                Browse farmer listings, check AI-verified crop health, and connect directly
              </p>
              <div className="mt-6 flex items-center gap-2 text-secondary font-medium">
                <span>Continue as Wholesaler</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="container py-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            <div className="p-6">
              <div className="w-12 h-12 rounded-xl bg-success/10 text-success flex items-center justify-center mx-auto mb-4">
                <Leaf className="h-6 w-6" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Disease Detection</h4>
              <p className="text-sm text-muted-foreground">AI-powered crop health analysis from photos</p>
            </div>
            <div className="p-6">
              <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mx-auto mb-4">
                <Sprout className="h-6 w-6" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Soil Intelligence</h4>
              <p className="text-sm text-muted-foreground">Coming soon: Smart crop recommendations</p>
            </div>
            <div className="p-6">
              <div className="w-12 h-12 rounded-xl bg-info/10 text-info flex items-center justify-center mx-auto mb-4">
                <Store className="h-6 w-6" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Market Access</h4>
              <p className="text-sm text-muted-foreground">Direct connection to buyers</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
