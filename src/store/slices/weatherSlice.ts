import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { fetchWeatherData, fetchForecastData, fetchHourlyForecastData } from '../../services/weatherApi';
import { WeatherData, ForecastData, HourlyForecastData } from '../../types/weather';

interface WeatherState {
  current: Record<string, WeatherData & { timestamp: number }>;
  forecast: Record<string, ForecastData & { timestamp: number }>;
  hourly: Record<string, HourlyForecastData & { timestamp: number }>;
  loading: boolean;
  error: string | null;
}

const initialState: WeatherState = {
  current: {},
  forecast: {},
  hourly: {},
  loading: false,
  error: null,
};

export const fetchCurrentWeather = createAsyncThunk(
  'weather/fetchCurrent',
  async (cityName: string, { rejectWithValue }) => {
    try {
      const data = await fetchWeatherData(cityName);
      return { cityName, data, timestamp: Date.now() };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch weather data');
    }
  }
);

export const fetchWeatherForecast = createAsyncThunk(
  'weather/fetchForecast',
  async (cityName: string, { rejectWithValue }) => {
    try {
      const data = await fetchForecastData(cityName);
      return { cityName, data, timestamp: Date.now() };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch forecast data');
    }
  }
);

export const fetchHourlyForecast = createAsyncThunk(
  'weather/fetchHourly',
  async (cityName: string, { rejectWithValue }) => {
    try {
      const data = await fetchHourlyForecastData(cityName);
      return { cityName, data, timestamp: Date.now() };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch hourly forecast data');
    }
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrentWeather.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCurrentWeather.fulfilled, (state, action) => {
        state.loading = false;
        state.current[action.payload.cityName] = {
          ...action.payload.data,
          timestamp: action.payload.timestamp,
        };
      })
      .addCase(fetchCurrentWeather.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchWeatherForecast.fulfilled, (state, action) => {
        state.forecast[action.payload.cityName] = {
          ...action.payload.data,
          timestamp: action.payload.timestamp,
        };
      })
      .addCase(fetchHourlyForecast.fulfilled, (state, action) => {
        state.hourly[action.payload.cityName] = {
          ...action.payload.data,
          timestamp: action.payload.timestamp,
        };
      });
  },
});

export const { clearError } = weatherSlice.actions;
export default weatherSlice.reducer;

