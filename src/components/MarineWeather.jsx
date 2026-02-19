import './WeatherCard.css';

export default function MarineWeather({ data, loading, error }) {
  if (loading) {
    return (
      <div className="weather-card marine">
        <div className="loading-spinner" />
        <p className="loading-text">Fetching marine weather...</p>
      </div>
    );
  }

  if (error) {
    const isRateLimit = /rate|limit/i.test(error);
    return (
      <div className="weather-card marine error">
        <span className="error-icon">⚠️</span>
        <p className="error-text">{error}</p>
        {isRateLimit && (
          <p className="error-hint">Try again in a few minutes. Cached data will be used when available.</p>
        )}
        <p className="marine-hint">
          Marine weather requires coordinates. Try format: <code>51.5074,-0.1278</code> (London) or use a coastal city name.
        </p>
      </div>
    );
  }

  const marine = data?.marine?.marine ?? data?.marine?.[0] ?? data?.marine;
  if (!marine || typeof marine !== 'object') {
    if (!data && !loading) return null;
    return (
      <div className="weather-card marine">
        <p className="hint-text">Enter coordinates (lat,lon) or coastal location to view marine weather</p>
      </div>
    );
  }
  const location = data.location;

  return (
    <div className="weather-card marine">
      <div className="card-header">
        <h2>Marine Weather</h2>
        {location && (
          <span className="location-name">
            {location.lat}°N, {location.lon}°E
            {location.name && ` • ${location.name}`}
          </span>
        )}
      </div>
      <div className="marine-grid">
        {(marine.wave_height_m ?? marine.wave_height) != null && (
          <div className="marine-stat">
            <span className="marine-label">Wave Height</span>
            <span className="marine-value">{marine.wave_height_m ?? marine.wave_height}m</span>
          </div>
        )}
        {marine.wave_direction && (
          <div className="marine-stat">
            <span className="marine-label">Wave Direction</span>
            <span className="marine-value">{marine.wave_direction}</span>
          </div>
        )}
        {(marine.wave_period_secs ?? marine.wave_period) != null && (
          <div className="marine-stat">
            <span className="marine-label">Wave Period</span>
            <span className="marine-value">{marine.wave_period_secs ?? marine.wave_period}s</span>
          </div>
        )}
        {(marine.sea_temp_c ?? marine.sea_temp ?? marine.water_temp_c ?? marine.water_temp) != null && (
          <div className="marine-stat">
            <span className="marine-label">Sea Temperature</span>
            <span className="marine-value">{marine.sea_temp_c ?? marine.sea_temp ?? marine.water_temp_c ?? marine.water_temp}°C</span>
          </div>
        )}
        {(marine.wind_speed_kmph ?? marine.wind_speed) != null && (
          <div className="marine-stat">
            <span className="marine-label">Wind Speed</span>
            <span className="marine-value">{marine.wind_speed_kmph ?? marine.wind_speed} km/h</span>
          </div>
        )}
        {marine.wind_direction && (
          <div className="marine-stat">
            <span className="marine-label">Wind Direction</span>
            <span className="marine-value">{marine.wind_direction}</span>
          </div>
        )}
        {(marine.swell_height_m ?? marine.swell_height) != null && (
          <div className="marine-stat">
            <span className="marine-label">Swell Height</span>
            <span className="marine-value">{marine.swell_height_m ?? marine.swell_height}m</span>
          </div>
        )}
      </div>
      <p className="marine-note">
        Marine data is available for coastal coordinates. Use lat,lon format (e.g. 51.5074,-0.1278) for best results.
      </p>
    </div>
  );
}
