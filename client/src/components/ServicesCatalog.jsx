import React from "react";
import { SERVICE_CATEGORIES } from "../data/fallbackData.js";

export default function ServicesCatalog({
  services,
  loading,
  category,
  search,
  onCategoryChange,
  onSearchChange,
  onViewService,
  onBookService,
}) {
  return (
    <section className="section section-white" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow eyebrow-purple">What We Solve</span>
            <h2 id="services-title" className="section-title">
              End-to-end software services built for real problems.
            </h2>
          </div>

          <div className="search-box">
            <label htmlFor="serviceSearch" className="sr-only">
              Search software services
            </label>
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              id="serviceSearch"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search bugs, AI, RAG, LLM, agents, cloud, security..."
              autoComplete="off"
            />
          </div>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter services by problem category">
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill${cat === category ? " is-active" : ""}`}
              aria-pressed={cat === category}
              onClick={() => onCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="services-grid" aria-live="polite">
          {loading ? (
            <div className="empty-state">
              <p>Loading services from API...</p>
            </div>
          ) : services.length === 0 ? (
            <div className="empty-state">
              <h3>No matching service found</h3>
              <p>
                Try clearing your search, or open a custom ticket &mdash; we handle unusual stacks every day.
              </p>
              <button
                type="button"
                className="nav-pill nav-pill-lime"
                onClick={() => {
                  onCategoryChange("All");
                  onSearchChange("");
                }}
              >
                Show All Services
              </button>
            </div>
          ) : (
            services.map((svc) => (
              <article className="service-card" key={svc.slug || svc._id}>
                <div className="service-top">
                  <span className="service-tag">{svc.category}</span>
                  <span className="service-sla">{svc.sla}</span>
                </div>
                <h3>{svc.title}</h3>
                <p>{svc.summary}</p>
                <ul className="service-bullets">
                  {svc.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="service-footer">
                  <div className="service-price">
                    <strong>{svc.price}</strong>
                    <small>{svc.unit}</small>
                  </div>
                  <div className="service-card-actions">
                    <button
                      type="button"
                      className="btn-text-purple"
                      onClick={() => onViewService(svc)}
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      className="nav-pill nav-pill-lime nav-pill-sm"
                      onClick={() => onBookService(svc)}
                    >
                      Fix This &rarr;
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
