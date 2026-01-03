import { Cloud, Sun, Droplets, Wind, ThermometerSun, CloudRain, Loader2, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';

interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  description: string;
  icon: string;
  windSpeed: number;
}

const forecastDays = [
  { day: 'Today', icon: Sun, temp: 32, condition: 'Sunny', isToday: true },
  { day: 'Tue', icon: Cloud, temp: 28, condition: 'Cloudy' },
  { day: 'Wed', icon: CloudRain, temp: 26, condition: 'Rain' },
  { day: 'Thu', icon: Sun, temp: 30, condition: 'Sunny' },
  { day: 'Fri', icon: Cloud, temp: 29, condition: 'Partly Cloudy' },
];

export function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [locationLoading, setLocationLoading] = useState(false);

  const fetchWeatherByCoords = async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fnError } = await supabase.functions.invoke('get-weather', {
        body: { lat, lon }
      });

      if (fnError) throw fnError;
      if (data.error) throw new Error(data.error);

      setWeather(data);
      if (data.temperature) {
        forecastDays[0].temp = data.temperature;
      }
    } catch (err) {
      console.error('Failed to fetch weather:', err);
      setError('Could not load weather');
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCity = async (city: string) => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fnError } = await supabase.functions.invoke('get-weather', {
        body: { city }
      });

      if (fnError) throw fnError;
      if (data.error) throw new Error(data.error);

      setWeather(data);
      if (data.temperature) {
        forecastDays[0].temp = data.temperature;
      }
    } catch (err) {
      console.error('Failed to fetch weather:', err);
      setError('Could not load weather');
    } finally {
      setLoading(false);
    }
  };

  const handleGetLiveLocation = async () => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      return;
    }

    setLocationLoading(true);
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, { 
          timeout: 10000,
          enableHighAccuracy: true 
        });
      });
      await fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
    } catch (err) {
      console.error('Location error:', err);
      setError('Could not get location');
    } finally {
      setLocationLoading(false);
    }
  };

  useEffect(() => {
    // Load default city on mount
    fetchWeatherByCity('Delhi,IN');
  }, []);

  const getWeatherIcon = (iconCode?: string) => {
    if (!iconCode) return Sun;
    if (iconCode.includes('01')) return Sun;
    if (iconCode.includes('02') || iconCode.includes('03') || iconCode.includes('04')) return Cloud;
    if (iconCode.includes('09') || iconCode.includes('10')) return CloudRain;
    return Sun;
  };

  const getFarmingCondition = (temp?: number, description?: string) => {
    if (!temp) return { text: 'Loading...', emoji: '⏳' };
    if (temp > 35) return { text: 'Too hot - water crops', emoji: '🌡️' };
    if (temp < 15) return { text: 'Cold weather alert', emoji: '❄️' };
    if (description?.includes('rain')) return { text: 'Rain expected', emoji: '🌧️' };
    return { text: 'Perfect for farming', emoji: '☀️' };
  };

  const WeatherIcon = weather ? getWeatherIcon(weather.icon) : Sun;
  const condition = getFarmingCondition(weather?.temperature, weather?.description);

  return (
    <div className="card-elevated overflow-hidden animate-fade-in">
      {/* Hero Weather Section */}
      <div className="relative bg-gradient-to-br from-warning/20 via-warning/10 to-transparent p-6">
        <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-warning/20 flex items-center justify-center animate-pulse-soft">
          {loading ? (
            <Loader2 className="h-12 w-12 text-warning animate-spin" />
          ) : (
            <WeatherIcon className="h-12 w-12 text-warning drop-shadow-lg" />
          )}
        </div>
        
        <div className="relative z-10 max-w-[65%]">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium text-warning bg-warning/20 px-2 py-0.5 rounded-full">
              {condition.emoji} {condition.text}
            </span>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <p className="text-sm text-muted-foreground">
              📍 {weather?.city || 'Loading...'}{weather?.country ? `, ${weather.country}` : ''}
            </p>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleGetLiveLocation}
              disabled={locationLoading}
              className="gap-1 text-xs h-6 px-2 text-primary hover:text-primary"
            >
              {locationLoading ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <MapPin className="h-3 w-3" />
              )}
              Use GPS
            </Button>
          </div>
          
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-extrabold text-foreground tracking-tight">
              {loading ? '--' : `${weather?.temperature || 0}°`}
            </span>
            <span className="text-lg text-muted-foreground capitalize">
              {weather?.description || 'Loading...'}
            </span>
          </div>
          {error && <p className="text-xs text-destructive mt-2">{error}</p>}
        </div>
      </div>

      {/* Weather Details */}
      <div className="p-5">
        <div className="grid grid-cols-3 gap-4 mb-5">
          <div className="text-center p-3 rounded-xl bg-info/5 border border-info/10">
            <Droplets className="h-5 w-5 text-info mx-auto mb-1" />
            <p className="text-lg font-bold text-foreground">{weather?.humidity || '--'}%</p>
            <p className="text-xs text-muted-foreground">Humidity</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-muted/50 border border-border">
            <Wind className="h-5 w-5 text-muted-foreground mx-auto mb-1" />
            <p className="text-lg font-bold text-foreground">{weather?.windSpeed ? Math.round(weather.windSpeed * 3.6) : '--'}</p>
            <p className="text-xs text-muted-foreground">km/h Wind</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-accent/5 border border-accent/10">
            <ThermometerSun className="h-5 w-5 text-accent mx-auto mb-1" />
            <p className="text-lg font-bold text-foreground">{weather?.feelsLike || '--'}°</p>
            <p className="text-xs text-muted-foreground">Feels Like</p>
          </div>
        </div>

        {/* 5-Day Forecast */}
        <div className="pt-4 border-t border-border">
          <p className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">5-Day Forecast</p>
          <div className="flex justify-between gap-2">
            {forecastDays.map((day) => {
              const Icon = day.icon;
              return (
                <div 
                  key={day.day} 
                  className={`flex-1 text-center p-2 rounded-xl transition-all ${
                    day.isToday 
                      ? 'bg-primary/10 border border-primary/20' 
                      : 'hover:bg-muted/50'
                  }`}
                >
                  <p className={`text-xs mb-2 ${day.isToday ? 'font-semibold text-primary' : 'text-muted-foreground'}`}>
                    {day.day}
                  </p>
                  <div className={`w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center ${
                    day.isToday ? 'bg-warning/20' : 'bg-muted/50'
                  }`}>
                    <Icon className={`h-4 w-4 ${day.isToday ? 'text-warning' : 'text-muted-foreground'}`} />
                  </div>
                  <p className={`text-sm font-bold ${day.isToday ? 'text-primary' : 'text-foreground'}`}>
                    {day.temp}°
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
