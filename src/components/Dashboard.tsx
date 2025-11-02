import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchCurrentWeather } from '../store/slices/weatherSlice';
import { convertTemperature, getTemperatureUnit, getWeatherIcon } from '../utils/helpers';
import { HeartIcon, ArrowPathIcon } from '@heroicons/react/24/solid';
import { HeartIcon as HeartOutlineIcon } from '@heroicons/react/24/outline';
import { addFavorite, removeFavorite } from '../store/slices/favoritesSlice';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { current, loading } = useAppSelector((state) => state.weather);
  const { cities: favoriteCities } = useAppSelector((state) => state.favorites);
  const { temperatureUnit } = useAppSelector((state) => state.settings);
  const [updatingCities, setUpdatingCities] = useState<Set<string>>(new Set());

  // Load favorite cities or default cities on mount
  useEffect(() => {
    const citiesToLoad = favoriteCities.length > 0 ? favoriteCities : ['London', 'New York', 'Tokyo'];
    
    citiesToLoad.forEach((city) => {
      const cityData = current[city];
      if (!cityData || !cityData.timestamp || Date.now() - cityData.timestamp > 60000) {
        setUpdatingCities((prev) => new Set(prev).add(city));
        dispatch(fetchCurrentWeather(city)).finally(() => {
          setUpdatingCities((prev) => {
            const next = new Set(prev);
            next.delete(city);
            return next;
          });
        });
      }
    });
  }, [dispatch, favoriteCities.length, current]);

  const handleRefresh = async (cityName: string) => {
    setUpdatingCities((prev) => new Set(prev).add(cityName));
    await dispatch(fetchCurrentWeather(cityName));
    setUpdatingCities((prev) => {
      const next = new Set(prev);
      next.delete(cityName);
      return next;
    });
  };

  const handleToggleFavorite = (cityName: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (favoriteCities.includes(cityName)) {
      dispatch(removeFavorite(cityName));
    } else {
      dispatch(addFavorite(cityName));
    }
  };

  const displayedCities = favoriteCities.length > 0 ? favoriteCities : ['London', 'New York', 'Tokyo'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Weather Dashboard</h1>
        <p className="text-gray-600 mb-6">Monitor weather conditions across multiple cities</p>

        {loading && favoriteCities.length === 0 && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            <p className="mt-4 text-gray-600">Loading weather data...</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedCities.map((cityName) => {
            const weather = current[cityName];
            const isFavorite = favoriteCities.includes(cityName);
            const isUpdating = updatingCities.has(cityName);

            return (
              <div
                key={cityName}
                onClick={() => navigate(`/city/${cityName}`)}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800">{cityName}</h2>
                      {weather && (
                        <p className="text-sm text-gray-500">
                          {weather.sys.country} • {new Date(weather.dt * 1000).toLocaleTimeString()}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => handleToggleFavorite(cityName, e)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                      >
                        {isFavorite ? (
                          <HeartIcon className="h-6 w-6 text-red-500" />
                        ) : (
                          <HeartOutlineIcon className="h-6 w-6 text-gray-400" />
                        )}
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRefresh(cityName);
                        }}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Refresh"
                      >
                        <ArrowPathIcon
                          className={`h-6 w-6 text-gray-600 ${isUpdating ? 'animate-spin' : ''}`}
                        />
                      </button>
                    </div>
                  </div>

                  {weather ? (
                    <>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center">
                          <img
                            src={getWeatherIcon(weather.weather[0].icon)}
                            alt={weather.weather[0].description}
                            className="w-16 h-16"
                          />
                          <div>
                            <p className="text-5xl font-bold text-gray-800">
                              {Math.round(convertTemperature(weather.main.temp, temperatureUnit))}
                              {getTemperatureUnit(temperatureUnit)}
                            </p>
                            <p className="text-gray-600 capitalize">{weather.weather[0].description}</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                        <div>
                          <p className="text-sm text-gray-500">Feels like</p>
                          <p className="text-lg font-semibold text-gray-800">
                            {Math.round(convertTemperature(weather.main.feels_like, temperatureUnit))}
                            {getTemperatureUnit(temperatureUnit)}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Humidity</p>
                          <p className="text-lg font-semibold text-gray-800">{weather.main.humidity}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Wind Speed</p>
                          <p className="text-lg font-semibold text-gray-800">
                            {weather.wind.speed.toFixed(1)} m/s
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Pressure</p>
                          <p className="text-lg font-semibold text-gray-800">{weather.main.pressure} hPa</p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8">
                      {isUpdating ? (
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                      ) : (
                        <p className="text-gray-500">Click to load weather data</p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {favoriteCities.length === 0 && (
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-800">
              <strong>Tip:</strong> Add cities to your favorites to see them on the dashboard. Use the search
              feature to find and add cities.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

