import React from "react";

const labels = {
  current: "Current",
  forecast: "Forecast",
  historical: "Historical",
  marine: "Marine",
  locations: "Locations",
};

const descriptions = {
  current: "Live conditions for a single location.",
  forecast: "Multi-day forecast window for planning.",
  historical: "Replay a specific day or date range.",
  marine: "Sea state and marine conditions.",
  locations: "Autocomplete and location search metadata.",
};

export default function EndpointTabs({ endpoints, active, onChange }) {
  return (
    <div className="endpoint-tabs">
      {endpoints.map((id) => (
        <button
          key={id}
          type="button"
          className={
            "endpoint-tab" + (id === active ? " endpoint-tab-active" : "")
          }
          onClick={() => onChange(id)}
        >
          <span className="endpoint-label">{labels[id] ?? id}</span>
          <span className="endpoint-caption">{descriptions[id]}</span>
        </button>
      ))}
    </div>
  );
}
