import React from "react";
import "./GharFixPreloader.css";

export default function GharFixPreloader({ isLoading = true }) {
  if (!isLoading) return null;

  return (
    <div className="gharfix-loader" role="status" aria-label="Loading GharFix">
      <div className="loader-content">
        <div className="loader-logo">
          <div className="loader-ring"></div>

          <div className="loader-icon">
            <img
              src="/images/gharfix-emblem.png"
              alt="GharFix Logo"
              className="loader-logo-img"
            />
          </div>
        </div>

        <h1 className="loader-brand">
          Ghar<span>Fix</span>
        </h1>

        <p>Preparing Your Home Services Experience...</p>

        <div className="loader-progress">
          <div className="loader-progress-fill"></div>
        </div>

        <span className="loader-caption">
          Trusted Services. Better Living.
        </span>
      </div>
    </div>
  );
}
