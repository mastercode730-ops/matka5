import React from "react";
import { SITE_NAME, SITE_DOMAIN, WHATSAPP_URL, WHATSAPP_NUMBER } from "../constants";

export default function AboutUs({ onBack }) {
  return (
    <main
      className="wrap"
      style={{
        maxWidth: 880,
        margin: "24px auto 40px",
        padding: "28px 22px",
        borderRadius: 16,
        background: "rgba(0, 0, 0, 0.35)",
        border: "1px solid rgba(255, 215, 0, 0.25)",
        color: "#f5f5f5",
      }}
    >
      <div style={{ marginBottom: 18 }}>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            if (onBack) onBack(e);
          }}
          className="mumbai-btn"
          style={{ textDecoration: "none", display: "inline-block" }}
        >
          ← Back to Home
        </a>
      </div>

      <h1 style={{ fontSize: 28, fontWeight: 900, color: "var(--gold-2)", margin: "0 0 12px" }}>
        About Us — {SITE_NAME}
      </h1>
      <p style={{ fontSize: 14.5, lineHeight: 1.75, color: "rgba(255,255,255,0.85)", marginBottom: 16 }}>
        <strong>{SITE_NAME}</strong> ({SITE_DOMAIN}) is an independent informational portal created to present structured daily timetables, chronological historical record charts, educational terminology guides, and public-interest consumer awareness articles for Indian readers.
      </p>

      <h2 style={{ fontSize: 20, fontWeight: 800, color: "var(--gold-2)", margin: "22px 0 8px" }}>
        Our Editorial Mission &amp; Verification Standards
      </h2>
      <p style={{ fontSize: 14.5, lineHeight: 1.75, color: "rgba(255,255,255,0.85)", marginBottom: 14 }}>
        We believe fast online reference portals should still uphold clarity, transparency, and responsible reporting. Every editorial article published on our blog cites public official notices, regulatory updates, or verified news reports, includes clear publication dates, and distinguishes factual journalism from unverified claims.
      </p>

      <h2 style={{ fontSize: 20, fontWeight: 800, color: "var(--gold-2)", margin: "22px 0 8px" }}>
        Informational Scope &amp; 18+ Compliance
      </h2>
      <p style={{ fontSize: 14.5, lineHeight: 1.75, color: "rgba(255,255,255,0.85)", marginBottom: 14 }}>
        {SITE_NAME} does not operate betting markets, collect deposits, facilitate financial wagering, or guarantee future number outcomes. All historical charts covering Desawar, Gali, Faridabad, Ghaziabad, Delhi Bazar, and Shree Ganesh are provided strictly for statistical reference and general reading for adults aged 18 and above.
      </p>

      <h2 style={{ fontSize: 20, fontWeight: 800, color: "var(--gold-2)", margin: "22px 0 8px" }}>
        Contact &amp; Corrections
      </h2>
      <p style={{ fontSize: 14.5, lineHeight: 1.75, color: "rgba(255,255,255,0.85)", marginBottom: 18 }}>
        If you spot an archive discrepancy or want to reach our support desk regarding an informational update, connect via our official WhatsApp desk:
      </p>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-wa-mumbai"
      >
        💬 Official Support ({WHATSAPP_NUMBER})
      </a>
    </main>
  );
}
