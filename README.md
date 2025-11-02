# Weather Dashboard

A simple weather dashboard application built with React and Redux Toolkit. Shows weather data for multiple cities with charts and forecasts.

## Features

- Dashboard with weather cards for multiple cities
- Search for cities and add them to favorites
- Detailed weather view with hourly and daily forecasts
- Interactive charts showing temperature, precipitation, and wind data
- Settings to switch between Celsius and Fahrenheit
- Data caching to reduce API calls

## Tech Stack

- React with TypeScript
- Redux Toolkit for state management
- React Router for navigation
- Recharts for charts
- Hero UI components
- Tailwind CSS
- WeatherAPI.com for weather data

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory and add your WeatherAPI.com API key:
```env
REACT_APP_WEATHER_API_KEY=your_api_key_here
```

You can get a free API key from [WeatherAPI.com](https://www.weatherapi.com/signup.aspx)

3. Start the development server:
```bash
npm start
```

The app will run on http://localhost:3000

## Project Structure

```
weather-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   └── GoogleSignIn.tsx
│   │   ├── charts/
│   │   │   ├── TemperatureChart.tsx
│   │   │   ├── PrecipitationChart.tsx
│   │   │   └── WindChart.tsx
│   │   ├── Dashboard.tsx
│   │   ├── CityDetail.tsx
│   │   ├── Navigation.tsx
│   │   ├── SearchBar.tsx
│   │   └── Settings.tsx
│   ├── store/
│   │   ├── slices/
│   │   │   ├── weatherSlice.ts
│   │   │   ├── favoritesSlice.ts
│   │   │   └── settingsSlice.ts
│   │   ├── hooks.ts
│   │   └── index.ts
│   ├── services/
│   │   └── weatherApi.ts
│   ├── types/
│   │   └── weather.ts
│   ├── utils/
│   │   └── helpers.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.tsx
│   └── index.css
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## How to Use

- Use the search bar to find and add cities to your dashboard
- Click on a city card to view detailed weather information
- Go to Settings to change between Celsius and Fahrenheit
- Your favorite cities and preferences are saved in localStorage

## Notes

- The app caches weather data for 60 seconds to avoid making too many API requests
- Make sure to add your API key in the `.env` file or the app won't work
- Restart the dev server after adding the API key
