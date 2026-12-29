import React, { useState } from "react";
import { PRICING_PLANS } from "../data/fallbackData.js";

export default function Pricing({ onSelectPlan }) {
  const [billing, setBilling] = useState("incident");
  const plans = PRICING_PLANS[billing];

  return (
    <section className="section section-lavender" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="section-center-head">
          <span className="eyebrow">Transparent Pricing</span>
          <h2 id="pricing-title" className="section-title">
            Predictable engineering help with zero hidden fees.
          </h2>

          <div className="billing-toggle" role="group" aria-label="Select billing cycle">
            <button
              type="button"
              className={`toggle-opt${billing === "incident" ? " is-active" : ""}`}
              aria-pressed={billing === "incident"}
              onClick={() => setBilling("incident")}
            >
              Per-Incident / Sprint
            </button>
            <button
              type="button"
              className={`toggle-opt${billing === "monthly" ? " is-active" : ""}`}
              aria-pressed={billing === "monthly"}
              onClick={() => setBilling("monthly")}
            >
              Monthly Care <span className="save-badge">-18%</span>
            </button>
          </div>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`price-card${plan.featured ? " is-featured" : ""}`}
            >
              <span className="price-badge">{plan.badge}</span>
              <h3>{plan.name}</h3>
              <div className="price-amount">
                <strong>{plan.price}</strong>
                <span>{plan.period}</span>
              </div>
              <p className="price-desc">{plan.desc}</p>
              <ul className="price-features">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <button
                type="button"
                className={`nav-pill ${plan.featured ? "nav-pill-lime" : "nav-pill-white"} price-cta`}
                style={plan.featured ? undefined : { border: "1.5px solid var(--charcoal)" }}
                onClick={() =>
                  onSelectPlan({
                    plan: `${plan.name} (${plan.price}${plan.period})`,
                    severity: plan.name.includes("Emergency") ? "P1 - Critical Outage" : "P3 - Normal",
                  })
                }
              >
                {plan.cta} &rarr;
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
