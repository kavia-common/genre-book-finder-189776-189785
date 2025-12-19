import React from "react";
import { coverUrl } from "../hooks/useBooks";

/**
 * PUBLIC_INTERFACE
 * BookCard - Renders a book item and emits onOpen(book) when clicking Details.
 */
export default function BookCard({ book, onOpen }) {
  const {
    title,
    authors,
    cover_id,
    first_publish_year,
  } = book || {};

  const authorNames = (authors || []).map((a) => a.name).filter(Boolean).join(", ");
  const img = coverUrl(cover_id, "M");

  return (
    <article className="card" aria-label={title}>
      {img ? (
        <img className="cover" src={img} alt={`Cover for ${title}`} loading="lazy" />
      ) : (
        <div className="cover" role="img" aria-label={`No cover for ${title}`} />
      )}
      <div className="card-body">
        <div className="title">{title || "Untitled"}</div>
        <div className="meta">
          {authorNames || "Unknown author"}
          {first_publish_year ? ` • ${first_publish_year}` : ""}
        </div>
        <button
          className="open-btn"
          onClick={() => onOpen(book)}
          aria-label={`View details for ${title}`}
        >
          View details
        </button>
      </div>
    </article>
  );
}
