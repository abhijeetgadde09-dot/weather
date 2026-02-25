import React, { useState } from "react";
import {
  getCurrent,
  getForecast,
  getHistorical,
  getMarine,
  getLocations,
} from "./api/weatherstack";
import SearchBar from "./components/SearchBar";
import EndpointTabs from "./components/EndpointTabs";
import FiltersPanel from "./components/FiltersPanel";
import WeatherSummary from "./components/WeatherSummary";
import MarineSummary from "./components/MarineSummary";

const ENDPOINTS = ["current", "forecast", "historical", "marine", "locations"];

export default function App() {
  const [endpoint, setEndpoint] = useState("current");
  const [query, setQuery] = useState("London");
  const [units, setUnits] = useState("m");
  const [language, setLanguage] = useState("en");
  const [days, setDays] = useState(5);
  const [historicalRange, setHistoricalRange] = useState({
    mode: "single",
    date: "",
    start: "",
    end: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  const canSearch = query.trim().length > 0;

  async function handleLocationTypeahead(term) {
    setQuery(term);
    setError("");
    if (term.trim().length < 3) {
      setSuggestions([]);
      return;
    }
    try {
      const res = await getLocations(term, { limit: 6, language });
      const items = res?.locations || res?.data || res?.result || [];
      setSuggestions(
        items.map((loc, index) => ({
          id: loc.id ?? `${loc.name}-${loc.country}-${index}`,
          label:
            loc.name && loc.country
              ? `${loc.name}, ${loc.region || ""} ${loc.country}`.trim()
              : loc.label || loc.name || "",
          query:
            loc.query ||
            loc.name ||
            loc.city ||
            loc.country ||
            term,
        }))
      );
    } catch (e) {
      // Typeahead failures should not block main workflow
      // eslint-disable-next-line no-console
      console.warn("Location lookup failed", e);
    }
  }

  function handleSuggestionSelect(s) {
    setQuery(s.query);
    setSuggestions([]);
  }

  async function runQuery() {
    if (!canSearch || !endpoint) return;
    setLoading(true);
    setError("");
    setData(null);
    try {
      let res;
      if (endpoint === "current") {
        res = await getCurrent(query, { units, language });
      } else if (endpoint === "forecast") {
        res = await getForecast(query, { days, units, language, hourly: 1 });
      } else if (endpoint === "historical") {
        const opts = {
          units,
          language,
          hourly: 1,
        };
        if (historicalRange.mode === "single") {
          opts.date = historicalRange.date;
        } else {
          opts.dateStart = historicalRange.start;
          opts.dateEnd = historicalRange.end;
        }
        res = await getHistorical(query, opts);
      } else if (endpoint === "marine") {
        res = await getMarine(query, { units, hourly: 3 });
      } else if (endpoint === "locations") {
        res = await getLocations(query, { limit: 10, language });
      }
      setData(res);
    } catch (e) {
      setError(e.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <div className="background-gradient" />
      <header className="app-header glass">
        <div className="brand">
          <span className="brand-mark">CW</span>
          <div>
            <div className="brand-name">Cirrus Weatherdesk</div>
            <div className="brand-subtitle">
              Operational-grade weather intelligence on Weatherstack
            </div>
          </div>
        </div>
        <div className="header-meta">
          <span className="badge">Live</span>
          <span className="meta-separator" />
          <span className="meta-label">Data source</span>
          <span className="meta-value">Weatherstack API</span>
        </div>
      </header>

      <main className="app-main">
        <section className="layout glass">
          <div className="layout-left">
            <EndpointTabs
              endpoints={ENDPOINTS}
              active={endpoint}
              onChange={setEndpoint}
            />

            <SearchBar
              value={query}
              onChange={handleLocationTypeahead}
              onSubmit={runQuery}
              disabled={!canSearch || loading}
              suggestions={suggestions}
              onSuggestionSelect={handleSuggestionSelect}
            />

            <FiltersPanel
              endpoint={endpoint}
              units={units}
              onUnitsChange={setUnits}
              language={language}
              onLanguageChange={setLanguage}
              days={days}
              onDaysChange={setDays}
              historicalRange={historicalRange}
              onHistoricalRangeChange={setHistoricalRange}
            />

            <button
              className="primary-button"
              onClick={runQuery}
              disabled={!canSearch || loading}
            >
              {loading ? "Fetching live weather…" : "Run query"}
            </button>

            {error && <div className="toast toast-error">{error}</div>}
          </div>

          <div className="layout-right">
            {!data && !error && (
              <div className="empty-state">
                <h2>Weather, without the clutter</h2>
                <p>
                  Choose an endpoint, search a location, and we will surface
                  structured Weatherstack insight for your operations team.
                </p>
                <ul className="bullet-list">
                  <li>Monitor live conditions in key hubs</li>
                  <li>Inspect forecast bands before critical events</li>
                  <li>Replay past weather windows for audits</li>
                  <li>Track marine conditions for offshore assets</li>
                </ul>
              </div>
            )}

            {data && endpoint !== "marine" && endpoint !== "locations" && (
              <WeatherSummary
                endpoint={endpoint}
                payload={data}
                units={units}
              />
            )}

            {data && endpoint === "marine" && (
              <MarineSummary payload={data} units={units} />
            )}

            {data && endpoint === "locations" && (
              <div className="panel">
                <h2>Location matches</h2>
                <p className="panel-caption">
                  Autocomplete results served by the Weatherstack locations
                  endpoint.
                </p>
                <div className="location-grid">
                  {(data.locations || data.data || []).map((loc, idx) => (
                    <div className="location-card" key={loc.id ?? idx}>
                      <div className="location-main">
                        <div className="location-name">
                          {loc.name || loc.city || loc.label}
                        </div>
                        <div className="location-meta">
                          {[loc.region, loc.country, loc.postal_code]
                            .filter(Boolean)
                            .join(" · ")}
                        </div>
                      </div>
                      <div className="location-coords">
                        {loc.latitude != null && loc.longitude != null && (
                          <>
                            <span>Lat {loc.latitude}</span>
                            <span className="dot" />
                            <span>Lon {loc.longitude}</span>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <footer className="app-footer">
          <span>Powered by Weatherstack</span>
          <span className="meta-separator" />
          <span>Sample SaaS interface for evaluation and prototyping.</span>
        </footer>
      </main>
    </div>
  );
}
