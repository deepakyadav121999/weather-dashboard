import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  fetchCurrentWeather,
  fetchWeatherForecast,
  fetchHourlyForecast,
} from '../store/slices/weatherSlice';
import {
  convertTemperature,
  getTemperatureUnit,
  getWeatherIcon,
  formatDate,
  formatTime,
  formatWindSpeed,
} from '../utils/helpers';
import { ArrowLeftIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import TemperatureChart from './charts/TemperatureChart';
import PrecipitationChart from './charts/PrecipitationChart';
import WindChart from './charts/WindChart';

const CityDetail: React.FC = () => {
  const { cityName } = useParams<{ cityName: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { current, forecast, hourly, loading } = useAppSelector((state) => state.weather);
  const { temperatureUnit } = useAppSelector((state) => state.settings);
  const [refreshing, setRefreshing] = React.useState(false);

  const weather = cityName ? current[cityName] : null;
  const forecastData = cityName ? forecast[cityName] : null;
  const hourlyData = cityName ? hourly[cityName] : null;

  useEffect(() => {
    if (cityName) {
      const needsRefresh =
        !weather || !forecastData || !hourlyData || Date.now() - weather.timestamp > 60000;

      if (needsRefresh) {
        dispatch(fetchCurrentWeather(cityName));
        dispatch(fetchWeatherForecast(cityName));
        dispatch(fetchHourlyForecast(cityName));
      }
    }
  }, [cityName, dispatch]);

  const handleRefresh = async () => {
    if (cityName) {
      setRefreshing(true);
      await Promise.all([
        dispatch(fetchCurrentWeather(cityName)),
        dispatch(fetchWeatherForecast(cityName)),
        dispatch(fetchHourlyForecast(cityName)),
      ]);
      setRefreshing(false);
    }
  };

  if (!cityName) {
    return <div>City not found</div>;
  }

  if (loading && !weather) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-gray-600">Loading weather data...</p>
        </div>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Weather data not available</p>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Group forecast by day (5-7 days)
  const dailyForecast = forecastData
    ? forecastData.list
        .filter((item, index) => index % 8 === 0) // One per day (3-hourly data)
        .slice(0, 7)
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="p-2 hover:bg-white rounded-lg transition-colors"
          >
            <ArrowLeftIcon className="h-6 w-6 text-gray-600" />
          </button>
          <h1 className="text-4xl font-bold text-gray-800">{cityName}</h1>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="ml-auto p-2 hover:bg-white rounded-lg transition-colors disabled:opacity-50"
            title="Refresh"
          >
            <ArrowPathIcon className={`h-6 w-6 text-gray-600 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Current Weather Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-6 mb-4 md:mb-0">
              <img
                src={getWeatherIcon(weather.weather[0].icon)}
                alt={weather.weather[0].description}
                className="w-24 h-24"
              />
              <div>
                <h2 className="text-6xl font-bold text-gray-800">
                  {Math.round(convertTemperature(weather.main.temp, temperatureUnit))}
                  {getTemperatureUnit(temperatureUnit)}
                </h2>
                <p className="text-xl text-gray-600 capitalize">{weather.weather[0].description}</p>
                <p className="text-sm text-gray-500 mt-1">
                  Feels like {Math.round(convertTemperature(weather.main.feels_like, temperatureUnit))}
                  {getTemperatureUnit(temperatureUnit)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full md:w-auto">
              <div className="text-center md:text-left">
                <p className="text-sm text-gray-500">Humidity</p>
                <p className="text-2xl font-semibold text-gray-800">{weather.main.humidity}%</p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-sm text-gray-500">Wind Speed</p>
                <p className="text-2xl font-semibold text-gray-800">
                  {formatWindSpeed(weather.wind.speed, temperatureUnit)}
                </p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-sm text-gray-500">Pressure</p>
                <p className="text-2xl font-semibold text-gray-800">{weather.main.pressure} hPa</p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-sm text-gray-500">Visibility</p>
                <p className="text-2xl font-semibold text-gray-800">
                  {(weather.visibility / 1000).toFixed(1)} km
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {hourlyData && (
            <>
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Temperature Trend (24h)</h3>
                <TemperatureChart data={hourlyData.list} unit={temperatureUnit} />
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Precipitation (24h)</h3>
                <PrecipitationChart data={hourlyData.list} />
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6 lg:col-span-2">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Wind Speed & Direction (24h)</h3>
                <WindChart data={hourlyData.list} unit={temperatureUnit} />
              </div>
            </>
          )}
        </div>

        {/* Hourly Forecast */}
        {hourlyData && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Hourly Forecast</h3>
            <div className="overflow-x-auto">
              <div className="flex gap-4 pb-4">
                {hourlyData.list.map((item, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-24 text-center border-r border-gray-200 last:border-r-0 pr-4 last:pr-0"
                  >
                    <p className="text-sm text-gray-600 mb-2">{formatTime(item.dt)}</p>
                    <img
                      src={getWeatherIcon(item.weather[0].icon)}
                      alt={item.weather[0].description}
                      className="w-12 h-12 mx-auto mb-2"
                    />
                    <p className="text-lg font-semibold text-gray-800">
                      {Math.round(convertTemperature(item.main.temp, temperatureUnit))}
                      {getTemperatureUnit(temperatureUnit)}
                    </p>
                    {(item.rain || item.snow) && (
                      <p className="text-xs text-blue-600 mt-1">
                        {(item.rain?.['1h'] || item.snow?.['1h'] || 0).toFixed(1)} mm
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 5-7 Day Forecast */}
        {dailyForecast.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">5-7 Day Forecast</h3>
            <div className="space-y-4">
              {dailyForecast.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-24">
                      <p className="text-sm font-medium text-gray-800">{formatDate(item.dt)}</p>
                      <p className="text-xs text-gray-500">{formatTime(item.dt)}</p>
                    </div>
                    <img
                      src={getWeatherIcon(item.weather[0].icon)}
                      alt={item.weather[0].description}
                      className="w-12 h-12"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 capitalize">
                        {item.weather[0].description}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>Humidity: {item.main.humidity}%</span>
                        <span>Wind: {item.wind.speed.toFixed(1)} m/s</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-800">
                      {Math.round(convertTemperature(item.main.temp, temperatureUnit))}
                      {getTemperatureUnit(temperatureUnit)}
                    </p>
                    <p className="text-sm text-gray-600">
                      {Math.round(convertTemperature(item.main.temp_min, temperatureUnit))}° /{' '}
                      {Math.round(convertTemperature(item.main.temp_max, temperatureUnit))}°
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CityDetail;

