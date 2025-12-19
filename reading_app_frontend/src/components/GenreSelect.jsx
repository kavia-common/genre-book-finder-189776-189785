import React from "react";

const GENRES = [
  "Fiction",
  "Mystery",
  "Fantasy",
  "Science",
  "History",
  "Romance",
  "Thriller",
  "Young Adult",
  "Nonfiction",
];

/**
 * PUBLIC_INTERFACE
 * GenreSelect - Dropdown to select a genre. Emits onChange(genre).
 */
export default function GenreSelect({ value, onChange }) {
  return (
    <div className="controls" role="group" aria-label="Genre controls">
      <div className="select-wrapper">
        <label htmlFor="genre" className="kicker" style={{ display: "block", marginBottom: 6 }}>
          Genre
        </label>
        <select
          id="genre"
          className="select"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Select a genre"
        >
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
