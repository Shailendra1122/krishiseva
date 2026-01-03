import { useApp } from '@/contexts/AppContext';
import { translations } from '@/i18n/translations';

export function useTranslation() {
  const { language } = useApp();

  const t = (key: string): string => {
    return translations[language]?.[key] || translations['en'][key] || key;
  };

  return { t, language };
}
