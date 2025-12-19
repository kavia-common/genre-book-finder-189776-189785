import React from "react";
import BookCard from "./BookCard";

/**
 * PUBLIC_INTERFACE
 * BookGrid - Displays a grid of books.
 */
export default function BookGrid({ items, onOpen }) {
  if (!items?.length) {
    return (
      <div className="empty" role="status" aria-live="polite">
        No books found. Try a different genre.
      </div>
    );
  }

  return (
    <section className="grid" aria-label="Books list">
      {items.map((b) => (
        <BookCard key={b.key} book={b} onOpen={onOpen} />
      ))}
    </section>
  );
}
