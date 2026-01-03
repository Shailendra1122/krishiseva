import { Cloud, Sun, Droplets, Wind, ThermometerSun } from 'lucide-react';

const forecastDays = [
  { day: 'Today', icon: Sun, temp: 32, condition: 'Sunny' },
  { day: 'Tue', icon: Cloud, temp: 28, condition: 'Cloudy' },
  { day: 'Wed', icon: Droplets, temp: 26, condition: 'Rain' },
  { day: 'Thu', icon: Sun, temp: 30, condition: 'Sunny' },
  { day: 'Fri', icon: Cloud, temp: 29, condition: 'Partly Cloudy' },
];

export function WeatherWidget() {
  return (
    <div className="card-elevated p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-foreground mb-1">Weather</h3>
          <p className="text-xs text-muted-foreground">Ludhiana, Punjab</p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
          <Sun className="h-5 w-5 text-warning" />
        </div>
      </div>

      <div className="flex items-end gap-2 mb-4">
        <span className="text-4xl font-bold text-foreground">32°</span>
        <span className="text-muted-foreground text-sm mb-1">Sunny</span>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <Droplets className="h-4 w-4 text-info" />
          <span className="text-muted-foreground">65%</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Wind className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">12 km/h</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <ThermometerSun className="h-4 w-4 text-accent" />
          <span className="text-muted-foreground">Feels 34°</span>
        </div>
      </div>

      {/* Forecast */}
      <div className="border-t border-border pt-4">
        <div className="flex justify-between">
          {forecastDays.slice(0, 5).map((day) => {
            const Icon = day.icon;
            return (
              <div key={day.day} className="text-center">
                <p className="text-xs text-muted-foreground mb-1">{day.day}</p>
                <Icon className="h-4 w-4 mx-auto text-muted-foreground mb-1" />
                <p className="text-sm font-medium text-foreground">{day.temp}°</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
