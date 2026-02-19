import './WeatherCard.css';

export default function CurrentWeather({ data, loading, error }) {
  if (loading) {
    return (
      <div className="weather-card current">
        <div className="loading-spinner" />
        <p className="loading-text">Fetching current weather...</p>
      </div>
    );
  }

  if (error) {
    const isRateLimit = /rate|limit/i.test(error);
    return (
      <div className="weather-card current error">
        <span className="error-icon">⚠️</span>
        <p className="error-text">{error}</p>
        {isRateLimit && (
          <p className="error-hint">Try again in a few minutes. Cached data will be used when available.</p>
        )}
      </div>
    );
  }

  if (!data?.location) return null;

  const { location, current } = data;
  const tempUnit = data.request?.unit === 'f' ? '°F' : '°C';
  const speedUnit = data.request?.unit === 'f' ? 'mph' : 'km/h';

  return (
    <div className="weather-card current">
      <div className="card-header">
        <h2>Current Weather</h2>
        <span className="location-name">
          {location.name}, {location.region && `${location.region}, `}{location.country}
        </span>
      </div>
      <div className="weather-main">
        <div className="temp-block">
          <img
            src={current.weather_icons?.[0]}
            alt={current.weather_descriptions?.[0]}
            className="weather-icon"
          />
          <div className="temp-value">
            <span className="temp-num">{current.temperature}</span>
            <span className="temp-unit">{tempUnit}</span>
          </div>
          <p className="weather-desc">{current.weather_descriptions?.[0]}</p>
          <p className="feels-like">Feels like {current.feelslike}{tempUnit}</p>
        </div>
        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">Wind</span>
            <span className="detail-value">{current.wind_speed} {speedUnit} {current.wind_dir}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Humidity</span>
            <span className="detail-value">{current.humidity}%</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Pressure</span>
            <span className="detail-value">{current.pressure} mb</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">UV Index</span>
            <span className="detail-value">{current.uv_index}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Visibility</span>
            <span className="detail-value">{current.visibility} km</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Cloud Cover</span>
            <span className="detail-value">{current.cloudcover}%</span>
          </div>
        </div>
      </div>
      {current.astro && (
        <div className="astro-section">
          <h3>Sun & Moon</h3>
          <div className="astro-grid">
            <span>Sunrise: {current.astro.sunrise}</span>
            <span>Sunset: {current.astro.sunset}</span>
            <span>Moon: {current.astro.moon_phase}</span>
          </div>
        </div>
      )}
    </div>
  );
}
