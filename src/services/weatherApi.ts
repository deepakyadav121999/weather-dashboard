import axios from 'axios';
import { WeatherData, ForecastData, HourlyForecastData, CitySearchResult } from '../types/weather';

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY || '';
const BASE_URL = 'https://api.weatherapi.com/v1';

// Cache with timestamp
interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const cache = new Map<string, CacheEntry<any>>();
const CACHE_DURATION = 60000; // 60 seconds
const STALE_THRESHOLD = 60000; // Data should not be older than 60s

function isCacheValid<T>(entry: CacheEntry<T> | undefined): boolean {
  if (!entry) return false;
  const age = Date.now() - entry.timestamp;
  return age < CACHE_DURATION;
}

function isDataFresh(timestamp: number): boolean {
  const age = Date.now() - timestamp;
  return age < STALE_THRESHOLD;
}

function getCacheKey(endpoint: string, params: Record<string, any>): string {
  return `${endpoint}_${JSON.stringify(params)}`;
}

async function fetchWithCache<T>(
  url: string,
  params: Record<string, any>,
  cacheKey: string
): Promise<T> {
  // Check cache first
  const cached = cache.get(cacheKey);
  if (isCacheValid(cached)) {
    // Check if data is fresh (less than 60s old)
    if (cached && isDataFresh(cached.timestamp)) {
      return cached.data;
    }
  }

  // If cache is stale or invalid, fetch fresh data
  try {
    const response = await axios.get<T>(url, { params: { ...params, key: API_KEY } });
    cache.set(cacheKey, {
      data: response.data,
      timestamp: Date.now(),
    });
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 429) {
      throw new Error('Rate limit exceeded. Please try again later.');
    }
    if (error.response?.status === 401 || error.response?.status === 403) {
      throw new Error('Invalid API key. Please check your configuration.');
    }
    if (error.response?.data?.error?.message) {
      throw new Error(error.response.data.error.message);
    }
    throw error;
  }
}

// Transform WeatherAPI.com response to our internal format
function transformCurrentWeather(data: any): WeatherData {
  return {
    name: data.location.name,
    main: {
      temp: data.current.temp_c,
      feels_like: data.current.feelslike_c,
      temp_min: data.current.temp_c, // WeatherAPI doesn't provide min/max in current
      temp_max: data.current.temp_c,
      pressure: data.current.pressure_mb,
      humidity: data.current.humidity,
    },
    weather: [
      {
        id: data.current.condition.code,
        main: data.current.condition.text,
        description: data.current.condition.text,
        icon: getIconCode(data.current.condition.code, data.current.is_day),
      },
    ],
    wind: {
      speed: data.current.wind_kph / 3.6, // Convert to m/s
      deg: data.current.wind_degree,
    },
    visibility: data.current.vis_km * 1000, // Convert to meters
    clouds: {
      all: data.current.cloud,
    },
    coord: {
      lat: data.location.lat,
      lon: data.location.lon,
    },
    dt: new Date(data.location.localtime).getTime() / 1000,
    sys: {
      country: data.location.country,
      sunrise: 0, // Not provided in basic response
      sunset: 0,
    },
  };
}

// Map WeatherAPI condition codes to OpenWeatherMap-style icon codes
function getIconCode(conditionCode: number, isDay: number): string {
  // Sunny/Clear
  if (conditionCode === 1000) return isDay ? '01d' : '01n';
  // Partly cloudy
  if ([1003].includes(conditionCode)) return isDay ? '02d' : '02n';
  // Cloudy
  if ([1006, 1009].includes(conditionCode)) return isDay ? '03d' : '03n';
  // Overcast
  if ([1030, 1135, 1147].includes(conditionCode)) return isDay ? '04d' : '04n';
  // Rain
  if ([1063, 1150, 1153, 1168, 1171, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201, 1240, 1243, 1246].includes(conditionCode)) {
    return isDay ? '10d' : '10n';
  }
  // Snow
  if ([1066, 1114, 1117, 1210, 1213, 1216, 1219, 1222, 1225, 1255, 1258].includes(conditionCode)) {
    return isDay ? '13d' : '13n';
  }
  // Thunderstorm
  if ([1087, 1273, 1276, 1279, 1282].includes(conditionCode)) return isDay ? '11d' : '11n';
  // Mist/Fog
  if ([1030, 1135, 1147].includes(conditionCode)) return isDay ? '50d' : '50n';
  // Default
  return isDay ? '01d' : '01n';
}

export async function fetchWeatherData(cityName: string): Promise<WeatherData> {
  const cacheKey = getCacheKey('current', { q: cityName });
  const url = `${BASE_URL}/current.json`;
  const data = await fetchWithCache<any>(url, { q: cityName, aqi: 'no' }, cacheKey);
  return transformCurrentWeather(data);
}

export async function fetchForecastData(cityName: string): Promise<ForecastData> {
  const cacheKey = getCacheKey('forecast', { q: cityName });
  const url = `${BASE_URL}/forecast.json`;
  const data = await fetchWithCache<any>(url, { q: cityName, days: 7, aqi: 'no', alerts: 'no' }, cacheKey);
  
  // Transform WeatherAPI forecast to our format
  const forecastList = data.forecast.forecastday.flatMap((day: any) => 
    day.hour.map((hour: any) => ({
      dt: new Date(hour.time).getTime() / 1000,
      main: {
        temp: hour.temp_c,
        feels_like: hour.feelslike_c,
        temp_min: hour.temp_c,
        temp_max: hour.temp_c,
        pressure: hour.pressure_mb,
        humidity: hour.humidity,
      },
      weather: [
        {
          id: hour.condition.code,
          main: hour.condition.text,
          description: hour.condition.text,
          icon: getIconCode(hour.condition.code, hour.is_day),
        },
      ],
      wind: {
        speed: hour.wind_kph / 3.6, // Convert to m/s
        deg: hour.wind_degree,
      },
      clouds: {
        all: hour.cloud,
      },
      dt_txt: hour.time,
    }))
  );

  return {
    list: forecastList,
    city: {
      name: data.location.name,
      country: data.location.country,
      coord: {
        lat: data.location.lat,
        lon: data.location.lon,
      },
    },
  };
}

export async function fetchHourlyForecastData(cityName: string): Promise<HourlyForecastData> {
  const cacheKey = getCacheKey('hourly', { q: cityName });
  const url = `${BASE_URL}/forecast.json`;
  const data = await fetchWithCache<any>(url, { q: cityName, days: 1, aqi: 'no', alerts: 'no' }, cacheKey);
  
  // Get hourly data for next 24 hours
  const hourlyList = data.forecast.forecastday[0].hour.map((hour: any) => ({
    dt: new Date(hour.time).getTime() / 1000,
    main: {
      temp: hour.temp_c,
      feels_like: hour.feelslike_c,
      humidity: hour.humidity,
      pressure: hour.pressure_mb,
    },
    weather: [
      {
        id: hour.condition.code,
        main: hour.condition.text,
        description: hour.condition.text,
        icon: getIconCode(hour.condition.code, hour.is_day),
      },
    ],
    wind: {
      speed: hour.wind_kph / 3.6, // Convert to m/s
      deg: hour.wind_degree,
    },
    rain: hour.will_it_rain ? { '1h': hour.precip_mm } : undefined,
    snow: hour.will_it_snow ? { '1h': hour.precip_mm } : undefined,
    visibility: hour.vis_km * 1000, // Convert to meters
  }));

  return {
    list: hourlyList,
    city: {
      name: data.location.name,
      country: data.location.country,
      coord: {
        lat: data.location.lat,
        lon: data.location.lon,
      },
    },
  };
}

export async function searchCities(query: string): Promise<CitySearchResult[]> {
  if (!query || query.length < 2) return [];
  
  try {
    const response = await axios.get<any[]>(`${BASE_URL}/search.json`, {
      params: {
        q: query,
        key: API_KEY,
      },
    });
    
    // Transform WeatherAPI search results to our format
    return response.data.map((city: any) => ({
      name: city.name,
      country: city.country,
      state: city.region,
      lat: city.lat,
      lon: city.lon,
    }));
  } catch (error: any) {
    console.error('Error searching cities:', error);
    return [];
  }
}

export function clearCache(): void {
  cache.clear();
}
