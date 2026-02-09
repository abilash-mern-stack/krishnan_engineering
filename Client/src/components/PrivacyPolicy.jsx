import React from "react";

export default function PrivacyPolicy() {
  const COMPANY_NAME = "Krishna Engineering";
  const WEBSITE_NAME = "This Website";
  const EFFECTIVE_DATE = "DD MMM YYYY";

  const wrap = {
    maxWidth: 900,
    margin: "0 auto",
    padding: "28px 16px",
    lineHeight: 1.7,
    color: "#111827",
    fontFamily: "Inter, system-ui, Segoe UI, Roboto, Arial, sans-serif",
  };
  const h1 = { fontSize: 30, margin: "0 0 12px", fontWeight: 700 };
  const h2 = { fontSize: 18, margin: "22px 0 8px", fontWeight: 700 };
  const p = { margin: "8px 0" };
  const li = { margin: "6px 0" };
  const small = { color: "#6b7280", fontSize: 14 };

  return (
    <main style={wrap}>
      <p style={small}>Effective date: {EFFECTIVE_DATE}</p>
      <h1 style={h1}>Privacy Policy</h1>

      <p style={p}>
        This Privacy Policy explains how {COMPANY_NAME} handles information when visiting or using {WEBSITE_NAME}. Only general website practices are described here.
      </p>

      <h2 style={h2}>1) Information collected</h2>
      <ul>
        <li style={li}>Basic interaction data when forms are used (such as name and message content provided by the user).</li>
        <li style={li}>Technical information like pages viewed and general device/browser details for improving the site.</li>
        <li style={li}>No sensitive personal data is requested through this website.</li>
      </ul>

      <h2 style={h2}>2) How information is used</h2>
      <ul>
        <li style={li}>To respond to enquiries and provide information about products and services.</li>
        <li style={li}>To improve website performance, security, and user experience.</li>
        <li style={li}>To comply with legal requirements where applicable.</li>
      </ul>

      <h2 style={h2}>3) Cookies and analytics</h2>
      <ul>
        <li style={li}>The website may use essential cookies and basic analytics to understand visits and performance.</li>
        <li style={li}>Users can manage cookies through the browser settings.</li>
      </ul>

      <h2 style={h2}>4) Sharing</h2>
      <ul>
        <li style={li}>Information may be shared with service providers (hosting, analytics, logistics) under confidentiality obligations.</li>
        <li style={li}>Information may be shared if required by law or to protect rights and safety.</li>
      </ul>

      <h2 style={h2}>5) Data security and retention</h2>
      <ul>
        <li style={li}>Reasonable security measures are used, but no method is fully secure.</li>
        <li style={li}>Information is kept only as long as needed for the purposes in this Policy and legal requirements.</li>
      </ul>

      <h2 style={h2}>6) International transfers</h2>
      <ul>
        <li style={li}>If infrastructure or providers are located outside India, data may be transferred using reasonable safeguards.</li>
      </ul>

      <h2 style={h2}>7) Children</h2>
      <ul>
        <li style={li}>This website is not intended for users under 18. Data from minors is not knowingly collected.</li>
      </ul>

      <h2 style={h2}>8) Your choices</h2>
      <ul>
        <li style={li}>Users can request updates or deletion of form submissions, subject to verification and lawful limits.</li>
        <li style={li}>Marketing communications are sent only with consent and include a simple way to opt out.</li>
      </ul>

      <h2 style={h2}>9) Changes to this policy</h2>
      <ul>
        <li style={li}>{COMPANY_NAME} may update this Policy. Using {WEBSITE_NAME} after updates means acceptance of the latest version.</li>
      </ul>
    </main>
  );
}
