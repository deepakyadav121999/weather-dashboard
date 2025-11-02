# Weather Analytics Dashboard - Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory by copying from the example:
```bash
cp .env.example .env
```

Then edit `.env` and add your API keys:
```env
REACT_APP_WEATHER_API_KEY=your_weatherapi_key_here
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id_here
```

**Important Notes:**
- The `REACT_APP_WEATHER_API_KEY` is **REQUIRED** for the app to function
- The `REACT_APP_GOOGLE_CLIENT_ID` is **OPTIONAL** (only needed for Google Sign-In feature)
- After editing `.env`, you must restart the development server
- **WeatherAPI.com offers 1 MILLION free API calls per month!** 🎉

### 3. Get Your API Keys

#### WeatherAPI.com API Key (Required - FREE!)
1. Visit [https://www.weatherapi.com/signup.aspx](https://www.weatherapi.com/signup.aspx)
2. Sign up for a **FREE** account (no credit card required!)
3. Verify your email address
4. Go to your dashboard at [https://www.weatherapi.com/my/](https://www.weatherapi.com/my/)
5. Copy your API key
6. Paste it in your `.env` file

**Why WeatherAPI.com?**
- ✅ **1 million free API calls per month** (much better than OpenWeatherMap!)
- ✅ Real-time weather data
- ✅ 14-day forecast
- ✅ Historical weather
- ✅ Autocomplete search
- ✅ No credit card required

#### Google OAuth Client ID (Optional - For User Authentication)

**Note:** This is completely optional! The app works without it.

If you want to enable Google Sign-In:

1. Visit [https://console.cloud.google.com/](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Configure OAuth consent screen
5. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
6. Select "Web application"
7. Add authorized JavaScript origin: `http://localhost:3000`
8. Copy the Client ID
9. Paste it in your `.env` file
10. Restart the development server

**📖 Need detailed help?** See [GOOGLE_SIGNIN_SETUP.md](GOOGLE_SIGNIN_SETUP.md) for a complete step-by-step guide.

**Without Google Sign-In:**
- The app shows a "Setup Google Sign-In" button
- Click it to see setup instructions in the app
- All weather features work normally

### 4. Start the Development Server
```bash
npm start
```

The app will open in your browser at [http://localhost:3000](http://localhost:3000)

### 5. Build for Production
```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Troubleshooting

### TypeScript Version Issue
✅ **FIXED**: TypeScript version has been set to 4.9.5 to be compatible with react-scripts.

### Common Issues

#### "Invalid API key" error
- Verify your WeatherAPI.com API key is correct
- Make sure the variable starts with `REACT_APP_`
- Restart the dev server after changing `.env`
- Check that you've verified your email on WeatherAPI.com

#### Rate limit errors
- WeatherAPI.com free tier offers **1 million calls/month**
- The app includes smart caching (60-second cache) to minimize calls
- You're unlikely to hit the limit with normal usage!

#### Google Sign-In not working
- Verify your Google Client ID is correct
- Check that `http://localhost:3000` is in authorized origins
- Make sure you're not blocking third-party cookies

## Feature Overview

✅ All core requirements implemented:
- Dashboard with weather cards
- Detailed city view with 5-7 day forecast
- Hour-by-hour forecast
- Search with autocomplete
- Favorites system (persists to localStorage)
- Temperature trends chart
- Precipitation patterns chart
- Wind speed & direction chart
- Settings panel (Celsius ↔ Fahrenheit toggle)
- Real-time data fetching (60s cache)
- Smart caching system

✅ Bonus features:
- Google Sign-In authentication
- Responsive design
- Loading states
- Error handling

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
├── .env.example
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Development

### Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from create-react-app (irreversible)

### Tech Stack

- **React 18** with TypeScript
- **Redux Toolkit** for state management
- **React Router** for navigation
- **Recharts** for data visualization
- **Hero UI** (Headless UI + Heroicons) for UI components
- **Tailwind CSS** for styling
- **Axios** for API calls

Enjoy exploring the weather dashboard! 🌦️

