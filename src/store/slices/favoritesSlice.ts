import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FavoritesState {
  cities: string[];
}

const loadFavoritesFromStorage = (): string[] => {
  try {
    const favorites = localStorage.getItem('favoriteCities');
    return favorites ? JSON.parse(favorites) : [];
  } catch {
    return [];
  }
};

const saveFavoritesToStorage = (cities: string[]) => {
  try {
    localStorage.setItem('favoriteCities', JSON.stringify(cities));
  } catch (error) {
    console.error('Failed to save favorites to localStorage:', error);
  }
};

const initialState: FavoritesState = {
  cities: loadFavoritesFromStorage(),
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<string>) => {
      if (!state.cities.includes(action.payload)) {
        state.cities.push(action.payload);
        saveFavoritesToStorage(state.cities);
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.cities = state.cities.filter((city) => city !== action.payload);
      saveFavoritesToStorage(state.cities);
    },
    setFavorites: (state, action: PayloadAction<string[]>) => {
      state.cities = action.payload;
      saveFavoritesToStorage(state.cities);
    },
  },
});

export const { addFavorite, removeFavorite, setFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;

