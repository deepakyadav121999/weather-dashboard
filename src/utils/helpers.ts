import { TemperatureUnit } from '../store/slices/settingsSlice';

export function convertTemperature(temp: number, unit: TemperatureUnit): number {
  if (unit === 'fahrenheit') {
    return (temp * 9) / 5 + 32;
  }
  return temp;
}

export function getTemperatureUnit(unit: TemperatureUnit): string {
  return unit === 'fahrenheit' ? '°F' : '°C';
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function formatTime(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export function formatDateTime(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export function getWeatherIcon(iconCode: string): string {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

export function getWindDirection(deg: number): string {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return directions[Math.round(deg / 22.5) % 16];
}

export function metersPerSecondToKmh(mps: number): number {
  return mps * 3.6;
}

export function metersPerSecondToMph(mps: number): number {
  return mps * 2.237;
}

export function formatWindSpeed(speed: number, unit: TemperatureUnit): string {
  const value = unit === 'fahrenheit' ? metersPerSecondToMph(speed) : metersPerSecondToKmh(speed);
  const unitStr = unit === 'fahrenheit' ? 'mph' : 'km/h';
  return `${value.toFixed(1)} ${unitStr}`;
}

