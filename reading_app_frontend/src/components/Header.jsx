import React from "react";

/**
 * PUBLIC_INTERFACE
 * Header - App header with Rainbow Burst branding.
 */
export default function Header() {
  return (
    <header className="header" role="banner">
      <div className="header-inner">
        <div className="brand" aria-label="Rainbow Burst Reading App">
          <div className="brand-burst" aria-hidden="true" />
          <div>
            <div className="brand-title">Rainbow Burst Reader</div>
            <div className="subtitle">Discover books by genre</div>
          </div>
        </div>
      </div>
    </header>
  );
}
