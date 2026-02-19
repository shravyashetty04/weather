# WeatherStack Weather App

A React frontend app that fetches and displays weather data from the [Weatherstack API](https://weatherstack.com/), including current weather, historical weather, and marine weather with location filters.

## Features

- **Current Weather** – Real-time temperature, conditions, wind, humidity, UV index, and more
- **Historical Weather** – Past weather for any date (requires Standard plan or higher)
- **Marine Weather** – Wave height, sea temperature, wind conditions (requires Standard plan or higher; use coordinates for best results)
- **Location Filters** – Search by city name, coordinates (lat,lon), or ZIP code; quick-select preset locations

## Setup

1. Copy `.env.example` to `.env` and add your Weatherstack API key:
   ```
   VITE_WEATHER_API_KEY=your_api_key
   ```

2. Install dependencies and run:
   ```bash
   npm install
   npm run dev
   ```

3. Open http://localhost:5173 in your browser.

## API Plans

- **Current Weather**: Available on Free plan
- **Historical Weather**: Standard plan and above
- **Marine Weather**: Standard plan and above (use lat,lon coordinates for best results)

## Tech Stack

- React 19
- Vite 7
- Weatherstack API
