import React from "react";

function formatTemperature(value, units) {
  if (value == null || Number.isNaN(Number(value))) return "—";
  const symbol = units === "f" ? "°F" : "°C";
  return `${value}${symbol}`;
}

export default function WeatherSummary({ endpoint, payload, units }) {
  const location = payload.location || payload.request || {};
  const current = payload.current || {};
  const forecast = payload.forecast || payload.daily || {};
  const historical = payload.historical || payload.history || {};

  const description =
    (current.weather_descriptions &&
      current.weather_descriptions[0]) ||
    current.summary ||
    "";

  return (
    <div className="panel">
      <header className="panel-header">
        <div>
          <h2>
            {location.name || location.query || "Weather insight"}
          </h2>
          <p className="panel-caption">
            {location.region && location.country
              ? `${location.region}, ${location.country}`
              : location.country || location.timezone_id || ""}
          </p>
        </div>
        <div className="metric-pill">
          <span className="metric-label">Endpoint</span>
          <span className="metric-value">{endpoint}</span>
        </div>
      </header>

      <section className="metric-grid">
        {current.temperature != null && (
          <article className="metric-card">
            <h3>Headline temperature</h3>
            <div className="metric-main">
              {formatTemperature(current.temperature, units)}
            </div>
            <p className="metric-sub">
              Feels like{" "}
              {formatTemperature(current.feelslike, units)} ·{" "}
              {description}
            </p>
          </article>
        )}

        {current.wind_speed != null && (
          <article className="metric-card">
            <h3>Wind profile</h3>
            <div className="metric-main">
              {current.wind_speed}
              <span className="metric-unit">
                {units === "f" ? " mph" : " km/h"}
              </span>
            </div>
            <p className="metric-sub">
              Direction {current.wind_dir} · Bearing{" "}
              {current.wind_degree}°
            </p>
          </article>
        )}

        {current.humidity != null && (
          <article className="metric-card">
            <h3>Humidity &amp; cloud cover</h3>
            <div className="metric-main">
              {current.humidity}
              <span className="metric-unit"> %</span>
            </div>
            <p className="metric-sub">
              Cloud cover {current.cloudcover}% · UV index{" "}
              {current.uv_index}
            </p>
          </article>
        )}

        {current.pressure != null && (
          <article className="metric-card">
            <h3>Pressure &amp; visibility</h3>
            <div className="metric-main">
              {current.pressure}
              <span className="metric-unit"> hPa</span>
            </div>
            <p className="metric-sub">
              Visibility {current.visibility} km
            </p>
          </article>
        )}
      </section>

      {endpoint === "forecast" && (
        <section className="timeline">
          <h3>Forecast band</h3>
          <p className="panel-caption">
            Compact multi-day strip from Weatherstack&apos;s forecast
            output.
          </p>
          <div className="timeline-strip">
            {Object.entries(forecast).map(([date, value]) => (
              <div key={date} className="timeline-item">
                <div className="timeline-date">{date}</div>
                <div className="timeline-temp">
                  {formatTemperature(
                    value.avgtemp ?? value.avgtemp_c ?? value.maxtemp,
                    units
                  )}
                </div>
                <div className="timeline-meta">
                  {value.condition?.text ||
                    (value.weather_descriptions &&
                      value.weather_descriptions[0])}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {endpoint === "historical" && (
        <section className="timeline">
          <h3>Historical window</h3>
          <p className="panel-caption">
            Reconstructed daily slices for audit and analysis.
          </p>
          <div className="timeline-strip">
            {Object.entries(historical).map(([date, value]) => (
              <div key={date} className="timeline-item">
                <div className="timeline-date">{date}</div>
                <div className="timeline-temp">
                  {formatTemperature(
                    value.avgtemp ?? value.avgtemp_c ?? value.maxtemp,
                    units
                  )}
                </div>
                <div className="timeline-meta">
                  {value.condition?.text ||
                    (value.weather_descriptions &&
                      value.weather_descriptions[0])}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
