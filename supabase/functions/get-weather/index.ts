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

    let url: string;
    
    if (lat && lon) {
      url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
      console.log(`Fetching weather for coordinates: ${lat}, ${lon}`);
    } else if (city) {
      url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
      console.log(`Fetching weather for city: ${city}`);
    } else {
      // Default to a major city in India
      url = `https://api.openweathermap.org/data/2.5/weather?q=Delhi,IN&appid=${apiKey}&units=metric`;
      console.log('Fetching weather for default location: Delhi');
    }

    const response = await fetch(url);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`OpenWeather API error: ${response.status} - ${errorText}`);
      throw new Error(`Weather API returned ${response.status}`);
    }

    const weatherData = await response.json();
    console.log('Weather data fetched successfully:', weatherData.name);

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
