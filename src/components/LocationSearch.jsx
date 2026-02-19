import { useState, useEffect, useRef } from 'react';
import './LocationSearch.css';

const DEBOUNCE_MS = 500;

const PRESET_LOCATIONS = [
  'London',
  'New York',
  'Tokyo',
  'Sydney',
  'Mumbai',
  'Dubai',
  'Paris',
  'Singapore',
  'Cape Town',
  'Rio de Janeiro',
];

export default function LocationSearch({ value, onChange, placeholder = 'Enter city or coordinates (lat,lon)' }) {
  const [inputValue, setInputValue] = useState(value || '');
  const [showPresets, setShowPresets] = useState(false);
  const debounceRef = useRef(null);

  useEffect(() => {
    setInputValue(value || '');
  }, [value]);

  const commitLocation = (trimmed) => {
    if (trimmed) onChange(trimmed);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (debounceRef.current) clearTimeout(debounceRef.current);
    commitLocation(inputValue.trim());
  };

  const handlePresetClick = (location) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setInputValue(location);
    onChange(location);
    setShowPresets(false);
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setInputValue(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (val.trim()) {
      debounceRef.current = setTimeout(() => commitLocation(val.trim()), DEBOUNCE_MS);
    }
  };

  return (
    <form className="location-search" onSubmit={handleSubmit}>
      <div className="search-wrapper">
        <span className="search-icon">📍</span>
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onFocus={() => setShowPresets(true)}
          onBlur={() => setTimeout(() => setShowPresets(false), 200)}
          placeholder={placeholder}
          className="search-input"
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </div>
      {showPresets && (
        <div className="presets-dropdown">
          <span className="presets-label">Quick select:</span>
          <div className="presets-grid">
            {PRESET_LOCATIONS.map((loc) => (
              <button
                key={loc}
                type="button"
                className="preset-chip"
                onClick={() => handlePresetClick(loc)}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>
      )}
    </form>
  );
}
