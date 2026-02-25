import React from "react";

export default function MarineSummary({ payload, units }) {
  const location = payload.location || payload.request || {};
  const marine = payload.marine || payload.data || payload;

  const points = Array.isArray(marine?.data)
    ? marine.data
    : marine?.points || [];

  return (
    <div className="panel">
      <header className="panel-header">
        <div>
          <h2>
            Marine conditions —{" "}
            {location.name || location.query || "target area"}
          </h2>
          <p className="panel-caption">
            Use this view to sanity-check offshore operations or coastal
            events.
          </p>
        </div>
        <div className="metric-pill">
          <span className="metric-label">Endpoint</span>
          <span className="metric-value">marine</span>
        </div>
      </header>

      <section className="metric-grid">
        {payload.current && (
          <article className="metric-card">
            <h3>Surface snapshot</h3>
            <div className="metric-main">
              {payload.current.wave_height ?? "—"}
              <span className="metric-unit"> m</span>
            </div>
            <p className="metric-sub">
              Wave period {payload.current.wave_period ?? "—"} s · Sea
              temp{" "}
              {payload.current.sea_temperature != null
                ? `${payload.current.sea_temperature}${
                    units === "f" ? "°F" : "°C"
                  }`
                : "—"}
            </p>
          </article>
        )}

        {payload.current && (
          <article className="metric-card">
            <h3>Wind over water</h3>
            <div className="metric-main">
              {payload.current.wind_speed ?? "—"}
              <span className="metric-unit">
                {units === "f" ? " mph" : " km/h"}
              </span>
            </div>
            <p className="metric-sub">
              Direction {payload.current.wind_dir ?? "—"} · Gusts{" "}
              {payload.current.gust ?? "—"}
            </p>
          </article>
        )}
      </section>

      {points.length > 0 && (
        <section className="timeline">
          <h3>Marine timeline</h3>
          <p className="panel-caption">
            Condensed series of marine datapoints along the requested
            window.
          </p>
          <div className="timeline-strip">
            {points.slice(0, 16).map((p, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-date">
                  {p.time || p.localtime || p.timestamp || `T+${idx * 3}h`}
                </div>
                <div className="timeline-temp">
                  {p.wave_height != null ? `${p.wave_height} m` : "—"}
                </div>
                <div className="timeline-meta">
                  Wind {p.wind_speed ?? "—"}
                  {units === "f" ? " mph" : " km/h"} · Dir{" "}
                  {p.wind_dir ?? "—"}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
