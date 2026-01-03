import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { lat, lon, city } = await req.json();
    const apiKey = Deno.env.get('OPEN_WEATHER_API_KEY');

    if (!apiKey) {
      console.error('OpenWeather API key not configured');
      throw new Error('Weather API key not configured');
    }

    let currentUrl: string;
    let forecastUrl: string;
    
    if (lat && lon) {
      currentUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
      forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
      console.log(`Fetching weather for coordinates: ${lat}, ${lon}`);
    } else if (city) {
      currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
      forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
      console.log(`Fetching weather for city: ${city}`);
    } else {
      currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=Delhi,IN&appid=${apiKey}&units=metric`;
      forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=Delhi,IN&appid=${apiKey}&units=metric`;
      console.log('Fetching weather for default location: Delhi');
    }

    // Fetch current weather and forecast in parallel
    const [currentResponse, forecastResponse] = await Promise.all([
      fetch(currentUrl),
      fetch(forecastUrl)
    ]);
    
    if (!currentResponse.ok) {
      const errorText = await currentResponse.text();
      console.error(`OpenWeather API error: ${currentResponse.status} - ${errorText}`);
      throw new Error(`Weather API returned ${currentResponse.status}`);
    }

    const weatherData = await currentResponse.json();
    console.log('Weather data fetched successfully:', weatherData.name);

    // Process forecast data
    let forecast: Array<{ day: string; temp: number; icon: string; description: string }> = [];
    
    if (forecastResponse.ok) {
      const forecastData = await forecastResponse.json();
      console.log('Forecast data fetched successfully');
      
      // Get one forecast per day (around noon for each day)
      const dailyForecasts = new Map<string, typeof forecastData.list[0]>();
      
      for (const item of forecastData.list) {
        const date = new Date(item.dt * 1000);
        const dateKey = date.toISOString().split('T')[0];
        const hour = date.getHours();
        
        // Prefer forecasts around noon (12:00)
        if (!dailyForecasts.has(dateKey) || (hour >= 11 && hour <= 14)) {
          dailyForecasts.set(dateKey, item);
        }
      }
      
      // Convert to array and take first 5 days
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      let count = 0;
      
      for (const [dateKey, item] of dailyForecasts) {
        if (count >= 5) break;
        
        const date = new Date(dateKey);
        const dayName = count === 0 ? 'Today' : days[date.getDay()];
        
        forecast.push({
          day: dayName,
          temp: Math.round(item.main.temp),
          icon: item.weather[0].icon,
          description: item.weather[0].description
        });
        
        count++;
      }
    }

    // Transform to a simpler format
    const result = {
      city: weatherData.name,
      country: weatherData.sys?.country,
      temperature: Math.round(weatherData.main?.temp),
      feelsLike: Math.round(weatherData.main?.feels_like),
      humidity: weatherData.main?.humidity,
      description: weatherData.weather?.[0]?.description,
      icon: weatherData.weather?.[0]?.icon,
      windSpeed: weatherData.wind?.speed,
      visibility: weatherData.visibility,
      pressure: weatherData.main?.pressure,
      sunrise: weatherData.sys?.sunrise,
      sunset: weatherData.sys?.sunset,
      forecast,
    };

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch weather data';
    console.error('Error in get-weather function:', errorMessage);
    return new Response(
      JSON.stringify({ error: errorMessage }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
