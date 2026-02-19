import { useState, useEffect, useCallback } from 'react';
import LocationSearch from './components/LocationSearch';
import CurrentWeather from './components/CurrentWeather';
import HistoricalWeather from './components/HistoricalWeather';
import MarineWeather from './components/MarineWeather';
import {
  fetchCurrentWeather,
  fetchHistoricalWeather,
  fetchMarineWeather,
} from './services/weatherApi';
import './App.css';

const TABS = [
  { id: 'current', label: 'Current', icon: '☀️' },
  { id: 'historical', label: 'Historical', icon: '📅' },
  { id: 'marine', label: 'Marine', icon: '🌊' },
];

export default function App() {
  const [location, setLocation] = useState('London');
  const [activeTab, setActiveTab] = useState('current');

  const [currentData, setCurrentData] = useState(null);
  const [currentLoading, setCurrentLoading] = useState(false);
  const [currentError, setCurrentError] = useState(null);

  const [historicalData, setHistoricalData] = useState(null);
  const [historicalLoading, setHistoricalLoading] = useState(false);
  const [historicalError, setHistoricalError] = useState(null);

  const [marineData, setMarineData] = useState(null);
  const [marineLoading, setMarineLoading] = useState(false);
  const [marineError, setMarineError] = useState(null);

  const loadCurrent = useCallback(async () => {
    if (!location?.trim()) return;
    setCurrentLoading(true);
    setCurrentError(null);
    try {
      const data = await fetchCurrentWeather(location.trim());
      setCurrentData(data);
    } catch (err) {
      setCurrentError(err.message);
      setCurrentData(null);
    } finally {
      setCurrentLoading(false);
    }
  }, [location]);

  const loadHistorical = useCallback(async (date) => {
    if (!location?.trim() || !date) return;
    setHistoricalLoading(true);
    setHistoricalError(null);
    try {
      const data = await fetchHistoricalWeather(location.trim(), date);
      setHistoricalData(data);
    } catch (err) {
      setHistoricalError(err.message);
      setHistoricalData(null);
    } finally {
      setHistoricalLoading(false);
    }
  }, [location]);

  const getMarineQuery = useCallback(() => {
    if (currentData?.location?.lat != null && currentData?.location?.lon != null) {
      return `${currentData.location.lat},${currentData.location.lon}`;
    }
    return location?.trim() || '';
  }, [currentData, location]);

  const loadMarine = useCallback(async () => {
    const query = getMarineQuery();
    if (!query) return;
    setMarineLoading(true);
    setMarineError(null);
    try {
      const data = await fetchMarineWeather(query);
      setMarineData(data);
    } catch (err) {
      setMarineError(err.message);
      setMarineData(null);
    } finally {
      setMarineLoading(false);
    }
  }, [getMarineQuery]);

  useEffect(() => {
    loadCurrent();
  }, [loadCurrent]);

  useEffect(() => {
    if (activeTab === 'marine' && getMarineQuery()) {
      loadMarine();
    }
  }, [activeTab, loadMarine, getMarineQuery]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>WeatherStack</h1>
        <p className="tagline">Real-time, historical & marine weather</p>
        <LocationSearch
          value={location}
          onChange={setLocation}
          placeholder="City, coordinates (lat,lon), or ZIP"
        />
        <nav className="tabs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-icon">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="app-main">
        {activeTab === 'current' && (
          <CurrentWeather
            data={currentData}
            loading={currentLoading}
            error={currentError}
          />
        )}
        {activeTab === 'historical' && (
          <HistoricalWeather
            data={historicalData}
            loading={historicalLoading}
            error={historicalError}
            onFetch={loadHistorical}
            location={location}
          />
        )}
        {activeTab === 'marine' && (
          <MarineWeather
            data={marineData}
            loading={marineLoading}
            error={marineError}
          />
        )}
      </main>
    </div>
  );
}
