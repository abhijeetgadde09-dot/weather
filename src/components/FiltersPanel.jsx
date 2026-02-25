import React from "react";

export default function FiltersPanel({
  endpoint,
  units,
  onUnitsChange,
  language,
  onLanguageChange,
  days,
  onDaysChange,
  historicalRange,
  onHistoricalRangeChange,
}) {
  const showForecastControls = endpoint === "forecast";
  const showHistoricalControls = endpoint === "historical";

  return (
    <div className="panel">
      <h2>Query parameters</h2>
      <p className="panel-caption">
        Tweak how we call each Weatherstack endpoint. All changes stay client
        side.
      </p>

      <div className="field-grid">
        <div className="field-group">
          <label className="field-label">Units</label>
          <div className="chip-row">
            {[
              { id: "m", label: "Metric" },
              { id: "f", label: "Imperial" },
              { id: "s", label: "Scientific" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={
                  "chip" + (units === opt.id ? " chip-active" : "")
                }
                onClick={() => onUnitsChange(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="field-group">
          <label className="field-label">Language code</label>
          <input
            className="input"
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
            placeholder="en, fr, de, es…"
          />
          <p className="field-hint">
            Passes through to Weatherstack&apos;s language parameter.
          </p>
        </div>

        {showForecastControls && (
          <div className="field-group">
            <label className="field-label">Forecast horizon (days)</label>
            <input
              type="number"
              min={1}
              max={14}
              className="input"
              value={days}
              onChange={(e) =>
                onDaysChange(Math.max(1, Math.min(14, Number(e.target.value))))
              }
            />
            <p className="field-hint">
              Weatherstack supports up to 14 days on eligible plans.
            </p>
          </div>
        )}

        {showHistoricalControls && (
          <div className="field-group">
            <label className="field-label">Historical range</label>
            <div className="chip-row">
              {[
                { id: "single", label: "Single day" },
                { id: "range", label: "Date range" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={
                    "chip" +
                    (historicalRange.mode === opt.id ? " chip-active" : "")
                  }
                  onClick={() =>
                    onHistoricalRangeChange({ ...historicalRange, mode: opt.id })
                  }
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {historicalRange.mode === "single" && (
              <input
                type="date"
                className="input"
                value={historicalRange.date}
                onChange={(e) =>
                  onHistoricalRangeChange({
                    ...historicalRange,
                    date: e.target.value,
                  })
                }
              />
            )}

            {historicalRange.mode === "range" && (
              <div className="range-row">
                <input
                  type="date"
                  className="input"
                  value={historicalRange.start}
                  onChange={(e) =>
                    onHistoricalRangeChange({
                      ...historicalRange,
                      start: e.target.value,
                    })
                  }
                />
                <span className="range-separator">to</span>
                <input
                  type="date"
                  className="input"
                  value={historicalRange.end}
                  onChange={(e) =>
                    onHistoricalRangeChange({
                      ...historicalRange,
                      end: e.target.value,
                    })
                  }
                />
              </div>
            )}

            <p className="field-hint">
              Historical support depends on your Weatherstack plan tier.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
