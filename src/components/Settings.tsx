import React from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleTemperatureUnit } from '../store/slices/settingsSlice';
import { Cog6ToothIcon } from '@heroicons/react/24/outline';

const Settings: React.FC = () => {
  const dispatch = useAppDispatch();
  const { temperatureUnit } = useAppSelector((state) => state.settings);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <Cog6ToothIcon className="h-6 w-6 text-gray-600" />
        <h2 className="text-2xl font-bold text-gray-800">Settings</h2>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <h3 className="font-semibold text-gray-800">Temperature Unit</h3>
            <p className="text-sm text-gray-600">Choose between Celsius and Fahrenheit</p>
          </div>
          <button
            onClick={() => dispatch(toggleTemperatureUnit())}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
          >
            {temperatureUnit === 'celsius' ? 'Switch to °F' : 'Switch to °C'}
          </button>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            Current unit: <span className="font-semibold">{temperatureUnit === 'celsius' ? 'Celsius (°C)' : 'Fahrenheit (°F)'}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;

