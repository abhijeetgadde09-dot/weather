import React from "react";

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  disabled,
  suggestions,
  onSuggestionSelect,
}) {
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      onSubmit();
    }
  }

  return (
    <div className="field-group">
      <label className="field-label">Location</label>
      <div className="search-shell">
        <input
          className="input"
          placeholder="Search by city, region, IP, or coordinates"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          type="button"
          className="ghost-button"
          disabled={disabled}
          onClick={onSubmit}
        >
          Query
        </button>
      </div>
      {suggestions.length > 0 && (
        <div className="suggestion-list glass">
          {suggestions.map((s) => (
            <button
              key={s.id}
              type="button"
              className="suggestion-item"
              onClick={() => onSuggestionSelect(s)}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
      <p className="field-hint">
        Backed by the Weatherstack locations endpoint for rich autocomplete.
      </p>
    </div>
  );
}
