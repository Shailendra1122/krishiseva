import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LanguageSelector } from '@/components/LanguageSelector';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useApp } from '@/contexts/AppContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from '@/hooks/useTranslation';
import logo from '@/assets/logo.png';

export function Header() {
  const { role, setRole } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  
  const showBackButton = location.pathname !== '/';

  const handleBack = () => {
    if (role) {
      setRole(null);
      navigate('/');
    } else {
      navigate(-1);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          {showBackButton && (
            <Button 
              variant="ghost" 
              size="iconSm" 
              onClick={handleBack}
              className="mr-1"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}
          <div className="flex items-center gap-2">
            <img src={logo} alt="Krishi-seva Logo" className="w-10 h-10 rounded-xl object-contain" />
            <div>
              <h1 className="text-lg font-bold text-foreground leading-tight">{t('app.name')}</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">{t('app.tagline')}</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageSelector />
        </div>
      </div>
    </header>
  );
}
