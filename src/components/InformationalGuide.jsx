import React from "react";

export default function InformationalGuide({ onNavigate }) {
  return (
    <section
      aria-labelledby="site-guide-heading"
      style={{
        marginTop: 36,
        padding: "26px 20px",
        borderRadius: 16,
        background: "rgba(0, 0, 0, 0.34)",
        border: "1px solid rgba(255, 215, 0, 0.25)",
        color: "#f5f5f5",
      }}
    >
      <h2
        id="site-guide-heading"
        style={{ fontSize: 21, fontWeight: 800, color: "var(--gold-2)", margin: "0 0 12px" }}
      >
        📘 Historical Record Guide, Terminology &amp; FAQs
      </h2>
      <p style={{ fontSize: 14, lineHeight: 1.75, color: "rgba(255,255,255,0.84)", marginBottom: 14 }}>
        Matka Satta Site is designed as an easy-to-navigate informational reference for daily draw schedules, historical monthly calendars, and digital consumer-awareness journalism. Visitors can explore chronologically sorted archives for Desawar, Gali, Faridabad, Ghaziabad, Delhi Bazar, and Shree Ganesh alongside background notes on traditional Mumbai terminology.
      </p>
      <p style={{ fontSize: 14, lineHeight: 1.75, color: "rgba(255,255,255,0.84)", marginBottom: 18 }}>
        Unlike cluttered pages that repeat keywords without context, we focus on readable tables, transparent timestamps, and source-linked editorial articles. Learn more about our publishing standards on our{" "}
        <a
          href="/about"
          onClick={(e) => {
            e.preventDefault();
            if (onNavigate) onNavigate("about");
          }}
          style={{ color: "var(--gold-2)", textDecoration: "underline", fontWeight: 700 }}
        >
          About Us
        </a>{" "}
        page or browse recent reports in our{" "}
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            if (onNavigate) onNavigate("blog");
          }}
          style={{ color: "var(--gold-2)", textDecoration: "underline", fontWeight: 700 }}
        >
          Editorial Blog
        </a>
        .
      </p>

      <article style={{ marginBottom: 20 }}>
        <h3 style={{ fontSize: 17, fontWeight: 700, color: "var(--gold-2)", margin: "0 0 8px" }}>
          Common Historical Terms Explained
        </h3>
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: 14, lineHeight: 1.75, color: "rgba(255,255,255,0.82)" }}>
          <li><strong>Open &amp; Close:</strong> Traditional opening and closing entry labels used in archival logs.</li>
          <li><strong>Jodi:</strong> A two-digit combination recorded in historical daily charts.</li>
          <li><strong>Monthly Archive Chart:</strong> A date-ordered table organizing past entries from day 01 to day 31 for reference.</li>
          <li><strong>Verification Timestamp:</strong> Publication date and update log confirming when an editorial article or record was checked.</li>
        </ul>
      </article>

      <h3 style={{ fontSize: 18, fontWeight: 800, color: "var(--gold-2)", margin: "0 0 12px" }}>
        ❓ Frequently Asked Questions
      </h3>
      <div style={{ display: "grid", gap: 12 }}>
        <article style={{ padding: "14px 16px", borderRadius: 12, background: "rgba(0,0,0,0.32)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h4 style={{ fontSize: 15, fontWeight: 700, color: "#fff", margin: "0 0 6px" }}>
            How are monthly archive tables arranged on Matka Satta Site?
          </h4>
          <p style={{ fontSize: 13.5, lineHeight: 1.65, color: "rgba(255,255,255,0.8)", margin: 0 }}>
            Every monthly table is sorted sequentially from day 01 to the final day of the selected month. Use the previous/next month buttons or month and year dropdown menus to inspect archives from 2022 through 2026.
          </p>
        </article>
        <article style={{ padding: "14px 16px", borderRadius: 12, background: "rgba(0,0,0,0.32)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h4 style={{ fontSize: 15, fontWeight: 700, color: "#fff", margin: "0 0 6px" }}>
            Does this portal accept deposits or offer guaranteed number predictions?
          </h4>
          <p style={{ fontSize: 13.5, lineHeight: 1.65, color: "rgba(255,255,255,0.8)", margin: 0 }}>
            No. This platform is strictly an informational archive and educational publishing hub intended for adult readers (18+). Historical entries never guarantee future outcomes.
          </p>
        </article>
        <article style={{ padding: "14px 16px", borderRadius: 12, background: "rgba(0,0,0,0.32)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h4 style={{ fontSize: 15, fontWeight: 700, color: "#fff", margin: "0 0 6px" }}>
            Where can I read digital safety and regulatory news articles?
          </h4>
          <p style={{ fontSize: 13.5, lineHeight: 1.65, color: "rgba(255,255,255,0.8)", margin: 0 }}>
            Open our Editorial / Blog section for dated, source-linked explainers covering online safety, regulatory updates, and public awareness cases in India.
          </p>
        </article>
      </div>
    </section>
  );
}
