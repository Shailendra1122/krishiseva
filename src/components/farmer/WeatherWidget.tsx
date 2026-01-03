import { Cloud, Sun, Droplets, Wind, ThermometerSun, CloudRain } from 'lucide-react';

const forecastDays = [
  { day: 'Today', icon: Sun, temp: 32, condition: 'Sunny', isToday: true },
  { day: 'Tue', icon: Cloud, temp: 28, condition: 'Cloudy' },
  { day: 'Wed', icon: CloudRain, temp: 26, condition: 'Rain' },
  { day: 'Thu', icon: Sun, temp: 30, condition: 'Sunny' },
  { day: 'Fri', icon: Cloud, temp: 29, condition: 'Partly Cloudy' },
];

export function WeatherWidget() {
  return (
    <div className="card-elevated overflow-hidden animate-fade-in">
      {/* Hero Weather Section */}
      <div className="relative bg-gradient-to-br from-warning/20 via-warning/10 to-transparent p-6">
        <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-warning/20 flex items-center justify-center animate-pulse-soft">
          <Sun className="h-12 w-12 text-warning drop-shadow-lg" />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium text-warning bg-warning/20 px-2 py-0.5 rounded-full">
              ☀️ Perfect for farming
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-2">📍 Ludhiana, Punjab</p>
          
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-extrabold text-foreground tracking-tight">32°</span>
            <span className="text-lg text-muted-foreground">Sunny</span>
          </div>
        </div>
      </div>

      {/* Weather Details */}
      <div className="p-5">
        <div className="grid grid-cols-3 gap-4 mb-5">
          <div className="text-center p-3 rounded-xl bg-info/5 border border-info/10">
            <Droplets className="h-5 w-5 text-info mx-auto mb-1" />
            <p className="text-lg font-bold text-foreground">65%</p>
            <p className="text-xs text-muted-foreground">Humidity</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-muted/50 border border-border">
            <Wind className="h-5 w-5 text-muted-foreground mx-auto mb-1" />
            <p className="text-lg font-bold text-foreground">12</p>
            <p className="text-xs text-muted-foreground">km/h Wind</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-accent/5 border border-accent/10">
            <ThermometerSun className="h-5 w-5 text-accent mx-auto mb-1" />
            <p className="text-lg font-bold text-foreground">34°</p>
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
