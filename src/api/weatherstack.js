const BASE_URL = "https://api.weatherstack.com";

const apiKey = import.meta.env.VITE_WEATHERSTACK_KEY;

if (!apiKey) {
  // eslint-disable-next-line no-console
  console.warn(
    "[Weatherstack] Missing VITE_WEATHERSTACK_KEY. Configure it in a .env file."
  );
}

function withKey(params) {
  const search = new URLSearchParams({ access_key: apiKey ?? "", ...params });
  return search.toString();
}

async function request(path, params) {
  const url = `${BASE_URL}${path}?${withKey(params)}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const data = await res.json();
  if (data.error) {
    const msg =
      typeof data.error === "string"
        ? data.error
        : data.error.info || data.error.type || "Unknown Weatherstack error";
    throw new Error(msg);
  }
  return data;
}

export function getCurrent(query, options = {}) {
  return request("/current", {
    query,
    units: options.units ?? "m",
    language: options.language,
  });
}

export function getForecast(query, options = {}) {
  return request("/forecast", {
    query,
    forecast_days: options.days ?? 5,
    hourly: options.hourly ?? 0,
    units: options.units ?? "m",
    language: options.language,
  });
}

export function getHistorical(query, options = {}) {
  return request("/historical", {
    query,
    historical_date: options.date,
    historical_date_start: options.dateStart,
    historical_date_end: options.dateEnd,
    hourly: options.hourly ?? 0,
    units: options.units ?? "m",
    language: options.language,
  });
}

export function getMarine(query, options = {}) {
  // query can be "lat,lon" or location name per Weatherstack docs
  return request("/marine", {
    query,
    hourly: options.hourly ?? 0,
    units: options.units ?? "m",
  });
}

export function getLocations(query, options = {}) {
  // Autocomplete / location search endpoint
  return request("/locations", {
    query,
    limit: options.limit ?? 8,
    language: options.language,
  });
}
