import React from "react";
import { FAQ_ITEMS } from "../data/fallbackData.js";

export default function FaqSection() {
  return (
    <section className="section section-white" id="faq" aria-labelledby="faq-title">
      <div className="container faq-container">
        <div className="section-center-head">
          <span className="eyebrow eyebrow-purple">FAQ</span>
          <h2 id="faq-title" className="section-title">
            Common questions answered clearly.
          </h2>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => (
            <details className="faq-item" key={item.q} open={idx === 0}>
              <summary>
                <span>{item.q}</span>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <div className="faq-body">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
