import React, { useState, useEffect, useRef } from 'react';
import { useAppDispatch } from '../store/hooks';
import { addFavorite } from '../store/slices/favoritesSlice';
import { searchCities } from '../services/weatherApi';
import { CitySearchResult } from '../types/weather';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const SearchBar: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CitySearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.length >= 2) {
      setLoading(true);
      const timeoutId = setTimeout(async () => {
        const cities = await searchCities(query);
        setResults(cities);
        setLoading(false);
        setIsOpen(true);
      }, 300);

      return () => {
        clearTimeout(timeoutId);
        setLoading(false);
      };
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);

  const handleSelectCity = (city: CitySearchResult) => {
    const cityName = `${city.name}, ${city.country}`;
    dispatch(addFavorite(cityName));
    setQuery('');
    setResults([]);
    setIsOpen(false);
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      <div className="relative">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length >= 2 && setIsOpen(true)}
          placeholder="Search for a city..."
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
        />
        {loading && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-600"></div>
          </div>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute z-50 w-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 max-h-64 overflow-y-auto">
          {results.map((city, index) => (
            <button
              key={index}
              onClick={() => handleSelectCity(city)}
              className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg"
            >
              <div className="font-medium text-gray-800">{city.name}</div>
              <div className="text-sm text-gray-500">
                {city.state && `${city.state}, `}
                {city.country}
              </div>
            </button>
          ))}
        </div>
      )}

      {isOpen && query.length >= 2 && !loading && results.length === 0 && (
        <div className="absolute z-50 w-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 p-4 text-center text-gray-500">
          No cities found
        </div>
      )}
    </div>
  );
};

export default SearchBar;

