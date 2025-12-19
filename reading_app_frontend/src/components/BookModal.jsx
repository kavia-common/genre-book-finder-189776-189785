import React, { useEffect, useRef, useState } from "react";
import { coverUrl, fetchWorkDetails } from "../hooks/useBooks";

/**
 * PUBLIC_INTERFACE
 * BookModal - Accessible modal to show book details.
 */
export default function BookModal({ book, onClose }) {
  const [details, setDetails] = useState(null);
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    // Focus the close button for accessibility when modal opens
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    let mounted = true;
    const run = async () => {
      setLoading(true);
      try {
        const d = await fetchWorkDetails(book?.key || "");
        if (!mounted) return;
        setDetails(d || {});
        let description = "";
        if (d?.description) {
          description = typeof d.description === "string" ? d.description : d.description?.value || "";
        }
        setDesc(description);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    run();
    return () => {
      mounted = false;
    };
  }, [book]);

  const title = book?.title || "Untitled";
  const authorNames = (book?.authors || []).map((a) => a.name).filter(Boolean).join(", ");
  const img = coverUrl(book?.cover_id, "L");
  const subjects = details?.subjects || [];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal" onKeyDown={(e) => e.key === "Escape" && onClose()}>
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">{title}</h2>
          <button
            ref={closeRef}
            className="close"
            onClick={onClose}
            aria-label="Close details"
          >
            ×
          </button>
        </div>
        <div className="modal-content">
          <div>
            {img ? (
              <img className="modal-cover" src={img} alt={`Cover for ${title}`} />
            ) : (
              <div className="modal-cover" aria-label={`No cover for ${title}`} />
            )}
          </div>
          <div>
            <div className="kicker">Authors</div>
            <p className="meta" style={{ marginTop: 6 }}>
              {authorNames || "Unknown author"}
            </p>

            <div className="kicker" style={{ marginTop: 16 }}>Description</div>
            <p className="meta" style={{ marginTop: 6 }}>
              {loading ? "Loading description..." : (desc || "No description available.")}
            </p>

            <div className="kicker" style={{ marginTop: 16 }}>Subjects</div>
            <div className="badges" style={{ marginTop: 8 }}>
              {Array.isArray(subjects) && subjects.length > 0 ? (
                subjects.slice(0, 20).map((s) => (
                  <span key={s} className="badge">{s}</span>
                ))
              ) : (
                <span className="meta">No subjects available.</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
