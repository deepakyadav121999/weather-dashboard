import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HomeIcon, Cog6ToothIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import SearchBar from './SearchBar';

const Navigation: React.FC = () => {
  const location = useLocation();
  const [showSearch, setShowSearch] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link
              to="/"
              className="text-xl font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              Weather Dashboard
            </Link>

            <div className="hidden md:flex items-center gap-4">
              <Link
                to="/"
                className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                  location.pathname === '/'
                    ? 'bg-indigo-100 text-indigo-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <HomeIcon className="h-5 w-5" />
                Dashboard
              </Link>
              <Link
                to="/settings"
                className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                  location.pathname === '/settings'
                    ? 'bg-indigo-100 text-indigo-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Cog6ToothIcon className="h-5 w-5" />
                Settings
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {showSearch ? (
              <div className="w-64">
                <SearchBar />
              </div>
            ) : null}
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              title={showSearch ? "Hide Search" : "Search Cities"}
            >
              <MagnifyingGlassIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

