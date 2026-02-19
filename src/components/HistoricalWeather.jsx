import { useState } from 'react';
import './WeatherCard.css';

function formatDateForInput(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toISOString().slice(0, 10);
}

const today = formatDateForInput(new Date());
const defaultHistorical = formatDateForInput(new Date(Date.now() - 365 * 24 * 60 * 60 * 1000));

export default function HistoricalWeather({
  data,
  loading,
  error,
  onFetch,
  location,
}) {
  const [historicalDate, setHistoricalDate] = useState(defaultHistorical);

  const handleFetch = () => {
    if (historicalDate && location) {
      onFetch(historicalDate);
    }
  };

  if (!location) {
    return (
      <div className="weather-card historical">
        <p className="hint-text">Enter a location above to view historical weather</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="weather-card historical">
        <div className="date-picker-row">
          <input
            type="date"
            value={historicalDate}
            onChange={(e) => setHistoricalDate(e.target.value)}
            max={today}
            className="date-input"
          />
          <button onClick={handleFetch} className="fetch-btn" disabled>
            Loading...
          </button>
        </div>
        <div className="loading-spinner" />
        <p className="loading-text">Fetching historical data...</p>
      </div>
    );
  }

  const historicalData = data?.historical ? Object.values(data.historical)[0] : null;

  return (
    <div className="weather-card historical">
      <div className="card-header">
        <h2>Historical Weather</h2>
      </div>
      <div className="date-picker-row">
        <input
          type="date"
          value={historicalDate}
          onChange={(e) => setHistoricalDate(e.target.value)}
          max={today}
          className="date-input"
        />
        <button onClick={handleFetch} className="fetch-btn">
          Get Weather
        </button>
      </div>

      {error && (
        <div className="error-inline">
          <span className="error-icon">⚠️</span>
          <div>
            <p>{error}</p>
            {/rate|limit/i.test(error) && (
              <p className="error-hint">Try again in a few minutes. Cached data will be used when available.</p>
            )}
          </div>
        </div>
      )}

      {historicalData && !error && (
        <div className="historical-content">
          <span className="location-name">
            {data?.location?.name}, {data?.location?.country}
          </span>
          <div className="historical-stats">
            <div className="stat-box">
              <span className="stat-label">Min Temp</span>
              <span className="stat-value">{historicalData.mintemp}°C</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">Max Temp</span>
              <span className="stat-value">{historicalData.maxtemp}°C</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">Avg Temp</span>
              <span className="stat-value">{historicalData.avgtemp}°C</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">Sun Hours</span>
              <span className="stat-value">{historicalData.sunhour}h</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">UV Index</span>
              <span className="stat-value">{historicalData.uv_index}</span>
            </div>
            {historicalData.astro && (
              <div className="astro-section full-width">
                <h3>Astronomy - {historicalData.date}</h3>
                <div className="astro-grid">
                  <span>Sunrise: {historicalData.astro.sunrise}</span>
                  <span>Sunset: {historicalData.astro.sunset}</span>
                  <span>Moon: {historicalData.astro.moon_phase}</span>
                  <span>Illumination: {historicalData.astro.moon_illumination}%</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {!historicalData && !loading && !error && (
        <p className="hint-text">Select a date and click "Get Weather" to load historical data</p>
      )}
    </div>
  );
}
