// Weather API Service - Track weather's impact on mood
// Using OpenWeatherMap free tier: 1,000 calls/day

export interface WeatherData {
  location: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  description: string;
  humidity: number;
  pressure: number;
  icon: string;
  timestamp: string;
}

export interface WeatherConfig {
  apiKey: string;
  units: "metric" | "imperial";
  location?: {
    lat: number;
    lon: number;
  };
}

const WEATHER_API_ENDPOINT = "https://api.openweathermap.org/data/2.5/weather";

const getEnvWeatherApiKey = (): string | undefined => {
  const env = import.meta.env as Record<string, string | undefined>;
  return env.APIKEY || env.VITE_WEATHER_API_KEY;
};

const getWeatherFallbackCity = (): string => {
  const env = import.meta.env as Record<string, string | undefined>;
  return env.WEATHER_CITY || env.VITE_WEATHER_CITY || "Rexburg, US";
};

const initializeWeatherConfigFromEnv = (): void => {
  const apiKey = getEnvWeatherApiKey();

  if (!apiKey) {
    return;
  }

  const currentConfig = getWeatherConfig();

  if (currentConfig?.apiKey) {
    return;
  }

  saveWeatherConfig({
    apiKey,
    units: "metric",
  });
};

// Get weather configuration
export const getWeatherConfig = (): WeatherConfig | null => {
  try {
    const config = localStorage.getItem("weatherConfig");
    return config ? JSON.parse(config) : null;
  } catch {
    return null;
  }
};

// Save weather configuration
export const saveWeatherConfig = (config: WeatherConfig): void => {
  localStorage.setItem("weatherConfig", JSON.stringify(config));
};

// Check if weather API is configured
export const isWeatherConfigured = (): boolean => {
  const config = getWeatherConfig();
  return !!config?.apiKey;
};

// Fetch current weather by coordinates
export const fetchWeatherByCoordinates = async (
  lat: number,
  lon: number,
): Promise<WeatherData> => {
  const config = getWeatherConfig();

  if (!config?.apiKey) {
    throw new Error("Weather API key not configured");
  }

  const url = `${WEATHER_API_ENDPOINT}?lat=${lat}&lon=${lon}&appid=${config.apiKey}&units=${config.units || "metric"}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to fetch weather");
    }

    const data = await response.json();

    return {
      location: data.name,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      condition: data.weather[0].main,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      icon: data.weather[0].icon,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Weather API Error:", error);
    throw error;
  }
};

// Fetch current weather by city name
export const fetchWeatherByCity = async (
  city: string,
): Promise<WeatherData> => {
  const config = getWeatherConfig();

  if (!config?.apiKey) {
    throw new Error("Weather API key not configured");
  }

  const url = `${WEATHER_API_ENDPOINT}?q=${encodeURIComponent(city)}&appid=${config.apiKey}&units=${config.units || "metric"}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to fetch weather");
    }

    const data = await response.json();

    return {
      location: data.name,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      condition: data.weather[0].main,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      icon: data.weather[0].icon,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Weather API Error:", error);
    throw error;
  }
};

// Get user's location and fetch weather
export const fetchCurrentWeather = async (): Promise<WeatherData> => {
  const config = getWeatherConfig();
  const fallbackCity = getWeatherFallbackCity();

  // If location is saved, use it
  if (config?.location) {
    return fetchWeatherByCoordinates(config.location.lat, config.location.lon);
  }

  // Otherwise, request geolocation
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      fetchWeatherByCity(fallbackCity).then(resolve).catch(reject);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const weather = await fetchWeatherByCoordinates(
            position.coords.latitude,
            position.coords.longitude,
          );

          // Save location for future use
          if (config) {
            saveWeatherConfig({
              ...config,
              location: {
                lat: position.coords.latitude,
                lon: position.coords.longitude,
              },
            });
          }

          resolve(weather);
        } catch (error) {
          reject(error);
        }
      },
      () => {
        fetchWeatherByCity(fallbackCity)
          .then(resolve)
          .catch((error) => {
            reject(
              error instanceof Error
                ? error
                : new Error("Location permission denied"),
            );
          });
      },
    );
  });
};

// Get weather icon URL
export const getWeatherIconUrl = (icon: string): string => {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
};

// Get mood correlation message
export const getWeatherMoodMessage = (condition: string): string => {
  const messages: Record<string, string> = {
    Clear:
      "Beautiful sunny weather! Perfect for outdoor activities and boosting your mood.",
    Clouds: "Cloudy skies today. Remember to find your own sunshine within.",
    Rain: "Rainy day ahead. It's okay to slow down and practice self-care.",
    Drizzle:
      "Light rain today. A good time for cozy indoor activities and reflection.",
    Thunderstorm:
      "Stormy weather. Stay safe and take extra care of your emotional well-being.",
    Snow: "Snowy conditions. Bundle up and find warmth in small comforts.",
    Mist: "Misty weather. Take your time and move mindfully today.",
    Fog: "Foggy conditions. Practice clarity through mindfulness and deep breathing.",
  };

  return (
    messages[condition] ||
    "Weather can affect our mood. Notice how you're feeling today."
  );
};

// Cache weather data (to avoid excessive API calls)
const WEATHER_CACHE_KEY = "weatherCache";
const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

export const getCachedWeather = (): WeatherData | null => {
  try {
    const cached = localStorage.getItem(WEATHER_CACHE_KEY);
    if (!cached) return null;

    const { data, timestamp } = JSON.parse(cached);
    const age = Date.now() - timestamp;

    if (age < CACHE_DURATION) {
      return data;
    }

    return null;
  } catch {
    return null;
  }
};

export const cacheWeather = (data: WeatherData): void => {
  localStorage.setItem(
    WEATHER_CACHE_KEY,
    JSON.stringify({
      data,
      timestamp: Date.now(),
    }),
  );
};

// Fetch with caching
export const fetchWeatherWithCache = async (): Promise<WeatherData> => {
  const cached = getCachedWeather();
  if (cached) return cached;

  const weather = await fetchCurrentWeather();
  cacheWeather(weather);
  return weather;
};

initializeWeatherConfigFromEnv();
