const API_BASE = import.meta.env.DEV ? '/api/weatherstack' : 'https://api.weatherstack.com';
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const CACHE_TTL_MS = {
  current: 5 * 60 * 1000,      // 5 minutes
  historical: 60 * 60 * 1000,  // 1 hour (past data doesn't change)
  marine: 10 * 60 * 1000,      // 10 minutes
};

const MIN_REQUEST_INTERVAL_MS = 2000; // 2 seconds between API calls
let lastRequestTime = 0;

const cache = new Map();

function getCacheKey(endpoint, ...parts) {
  const normalized = parts.map((p) => String(p || '').toLowerCase().trim()).join(':');
  return `${endpoint}:${normalized}`;
}

function getCached(key, ttlMs) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > ttlMs) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}

function setCached(key, data, ttlMs) {
  cache.set(key, { data, timestamp: Date.now() });
}

async function throttle() {
  const elapsed = Date.now() - lastRequestTime;
  if (elapsed < MIN_REQUEST_INTERVAL_MS) {
    await new Promise((r) => setTimeout(r, MIN_REQUEST_INTERVAL_MS - elapsed));
  }
  lastRequestTime = Date.now();
}

const buildUrl = (endpoint, params) => {
  const searchParams = new URLSearchParams({
    access_key: API_KEY,
    units: 'm',
    ...params,
  });
  return `${API_BASE}/${endpoint}?${searchParams.toString()}`;
};

const handleResponse = (data) => {
  if (!data.success && data.error) {
    throw new Error(data.error.info || 'Weather request failed');
  }
  return data;
};

export const fetchCurrentWeather = async (query) => {
  const key = getCacheKey('current', query);
  const cached = getCached(key, CACHE_TTL_MS.current);
  if (cached) return cached;

  await throttle();
  const url = buildUrl('current', { query });
  const res = await fetch(url);
  const data = await res.json();
  const result = handleResponse(data);
  setCached(key, result, CACHE_TTL_MS.current);
  return result;
};

export const fetchHistoricalWeather = async (query, historicalDate) => {
  const key = getCacheKey('historical', query, historicalDate);
  const cached = getCached(key, CACHE_TTL_MS.historical);
  if (cached) return cached;

  await throttle();
  const url = buildUrl('historical', {
    query,
    historical_date: historicalDate,
    hourly: 0,
  });
  const res = await fetch(url);
  const data = await res.json();
  const result = handleResponse(data);
  setCached(key, result, CACHE_TTL_MS.historical);
  return result;
};

export const fetchMarineWeather = async (query) => {
  const key = getCacheKey('marine', query);
  const cached = getCached(key, CACHE_TTL_MS.marine);
  if (cached) return cached;

  await throttle();
  const url = buildUrl('marine', { query });
  const res = await fetch(url);
  const data = await res.json();
  const result = handleResponse(data);
  setCached(key, result, CACHE_TTL_MS.marine);
  return result;
};
