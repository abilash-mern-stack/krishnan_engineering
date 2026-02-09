import React from "react";

export default function TermsAndConditions() {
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
      <h1 style={h1}>Terms and Conditions</h1>

      <p style={p}>
        These Terms and Conditions explain how to use {WEBSITE_NAME} and how orders are handled by {COMPANY_NAME}. By using this website, these Terms are accepted. Please read them carefully.
      </p>

      <h2 style={h2}>1) About our products</h2>
      <ul>
        <li style={li}>We design and manufacture custom food kiosks, carts, and trucks based on approved drawings and scope.</li>
        <li style={li}>Information on the website is general. Final offers are issued through formal quotations and work orders.</li>
        <li style={li}>Images and specs on the site are indicative and may change during design finalization.</li>
      </ul>

      <h2 style={h2}>2) Quotes, pricing, taxes</h2>
      <ul>
        <li style={li}>Quotes are valid only for the period shown on the quote and may change with material or market conditions.</li>
        <li style={li}>Unless clearly stated, prices do not include taxes, permits, shipping, cranage, or installation.</li>
        <li style={li}>Any changes in scope after approval may lead to revised pricing and timelines.</li>
      </ul>

      <h2 style={h2}>3) Payments and stages</h2>
      <ul>
        <li style={li}>Typical payment stages: advance on order confirmation, progress payments at milestones, balance before dispatch/installation.</li>
        <li style={li}>Delays in payments can pause production or delivery and may incur interest as per the order terms.</li>
      </ul>

      <h2 style={h2}>4) Design approvals</h2>
      <ul>
        <li style={li}>Work starts after design freeze and receipt of the scheduled payment.</li>
        <li style={li}>Customer is responsible for timely approvals to avoid delays.</li>
      </ul>

      <h2 style={h2}>5) Production and lead time</h2>
      <ul>
        <li style={li}>Lead times are estimates and depend on approvals, payments, and material availability.</li>
        <li style={li}>Events outside control (e.g., supply issues, transport, force majeure) may extend timelines.</li>
      </ul>

      <h2 style={h2}>6) Delivery and site readiness</h2>
      <ul>
        <li style={li}>Risk generally passes on dispatch unless otherwise agreed in writing (terms like EXW/FOB/DDP may apply).</li>
        <li style={li}>Site readiness, access, permits, power, water, and safety arrangements are the customer’s responsibility.</li>
        <li style={li}>Any wait time or repeat visits due to site issues may be charged extra.</li>
      </ul>

      <h2 style={h2}>7) Installation and commissioning</h2>
      <ul>
        <li style={li}>If included, installation follows agreed scope. Work outside the scope will be quoted separately.</li>
        <li style={li}>Customer must ensure safe working conditions and required permissions during installation.</li>
      </ul>

      <h2 style={h2}>8) Compliance and safety</h2>
      <ul>
        <li style={li}>Customer must obtain and maintain all local licenses and approvals (e.g., food safety, fire, electrical, gas) as required by law.</li>
        <li style={li}>Use equipment as per manuals and capacity limits. Unauthorized changes may be unsafe and void warranty.</li>
      </ul>

      <h2 style={h2}>9) Warranty</h2>
      <ul>
        <li style={li}>Manufacturing warranty covers workmanship for a limited period stated in the order (e.g., 6–12 months).</li>
        <li style={li}>Excludes normal wear, consumables, misuse, overloading, and unauthorized repair or modification.</li>
        <li style={li}>Warranty service may require inspection and proof of purchase.</li>
      </ul>

      <h2 style={h2}>10) Returns and cancellations</h2>
      <ul>
        <li style={li}>Custom builds are not returnable. Cancellations, if allowed, will include actual costs incurred and restocking where applicable.</li>
        <li style={li}>Transit damage must be reported promptly with photos and delivery documents as per the order terms.</li>
      </ul>

      <h2 style={h2}>11) Intellectual property</h2>
      <ul>
        <li style={li}>Designs, drawings, 3D models, images, and brand assets on this site or in proposals remain the property of {COMPANY_NAME}.</li>
        <li style={li}>Do not copy, distribute, or reuse without written permission.</li>
      </ul>

      <h2 style={h2}>12) Limitation of liability</h2>
      <ul>
        <li style={li}>To the extent permitted by law, {COMPANY_NAME} is not liable for indirect, incidental, or consequential losses.</li>
        <li style={li}>Total liability is limited to the amount paid for the specific product or service related to the claim.</li>
      </ul>

      <h2 style={h2}>13) Third-party links</h2>
      <ul>
        <li style={li}>External links, if any, are for convenience only. {COMPANY_NAME} does not control their content or policies.</li>
      </ul>

      <h2 style={h2}>14) Governing law and disputes</h2>
      <ul>
        <li style={li}>These Terms follow the laws of India. Courts with suitable jurisdiction in Tamil Nadu may be preferred unless agreed otherwise.</li>
        <li style={li}>Parties will first attempt to resolve disputes through discussion and mediation before litigation.</li>
      </ul>

      <h2 style={h2}>15) Changes to terms</h2>
      <ul>
        <li style={li}>{COMPANY_NAME} may update these Terms. Continued use of {WEBSITE_NAME} means acceptance of the latest Terms.</li>
      </ul>
    </main>
  );
}
