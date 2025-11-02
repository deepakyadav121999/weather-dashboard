import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type TemperatureUnit = 'celsius' | 'fahrenheit';

interface SettingsState {
  temperatureUnit: TemperatureUnit;
}

const loadSettingsFromStorage = (): SettingsState => {
  try {
    const settings = localStorage.getItem('weatherSettings');
    if (settings) {
      return JSON.parse(settings);
    }
  } catch {
    // Use defaults if parsing fails
  }
  return { temperatureUnit: 'celsius' };
};

const saveSettingsToStorage = (settings: SettingsState) => {
  try {
    localStorage.setItem('weatherSettings', JSON.stringify(settings));
  } catch (error) {
    console.error('Failed to save settings to localStorage:', error);
  }
};

const initialState: SettingsState = loadSettingsFromStorage();

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setTemperatureUnit: (state, action: PayloadAction<TemperatureUnit>) => {
      state.temperatureUnit = action.payload;
      saveSettingsToStorage(state);
    },
    toggleTemperatureUnit: (state) => {
      state.temperatureUnit = state.temperatureUnit === 'celsius' ? 'fahrenheit' : 'celsius';
      saveSettingsToStorage(state);
    },
  },
});

export const { setTemperatureUnit, toggleTemperatureUnit } = settingsSlice.actions;
export default settingsSlice.reducer;

