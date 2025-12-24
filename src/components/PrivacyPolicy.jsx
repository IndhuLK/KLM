import React from "react";
import SEO from "./SEO";

const PrivacyPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 leading-relaxed text-gray-800">
      <SEO
        title="Privacy Policy | Bulk Bridge"
        description="Learn how Bulk Bridge collects, uses, and protects your information as a B2B bulk apparel sourcing platform."
      />

      <h1 className="text-2xl sm:text-3xl font-bold mb-4">
        Privacy Policy – Bulk Bridge
      </h1>

      <p className="text-sm text-gray-500 mb-8">
        Last updated: 23.11.2025
      </p>

      {/* Introduction */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Introduction</h2>
        <p>
          Bulk Bridge (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is a B2B
          bulk sourcing and supply platform focused exclusively on physical
          products, primarily apparel such as corporate uniforms, institutional
          uniforms, workwear, and corporate gifting products. This Privacy Policy
          explains how we collect, use, disclose, and safeguard personal and
          business information when organizations, institutions, and business
          representatives interact with our website and submit bulk product
          requirements.
        </p>
      </section>

      {/* Scope */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Scope of This Policy</h2>
        <p>
          This policy applies to all users of the Bulk Bridge website, including
          corporate representatives, procurement officers, HR teams,
          institutional administrators, resellers, and other business users
          submitting bulk product enquiries or requests for quotation (RFQs).
        </p>
      </section>

      {/* Data Collected */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">
          Information We Collect
        </h2>
        <ul className="list-disc list-inside space-y-1">
          <li>
            <strong>Business & contact information:</strong> name, organization
            name, role/designation, email address, phone number.
          </li>
          <li>
            <strong>Bulk enquiry details:</strong> product category, quantity,
            specifications, customization notes, uploaded artwork/logos (if
            provided).
          </li>
          <li>
            <strong>Transaction & billing information:</strong> invoices,
            quotations, and order-related documentation after a deal is
            finalized.
          </li>
          <li>
            <strong>Website usage data:</strong> IP address, browser type,
            device information, and analytics data collected through cookies.
          </li>
        </ul>
      </section>

      {/* How Data is Used */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">
          How We Use the Information
        </h2>
        <ul className="list-disc list-inside space-y-1">
          <li>
            To evaluate and process bulk product enquiries and RFQs.
          </li>
          <li>
            To coordinate with manufacturers for pricing, production, and
            supply of apparel products.
          </li>
          <li>
            To communicate quotations, order confirmations, invoices, and
            delivery updates.
          </li>
          <li>
            To improve our platform, product categories, and user experience.
          </li>
          <li>
            To comply with applicable legal, regulatory, and accounting
            requirements.
          </li>
        </ul>
      </section>

      {/* Legal Basis */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">
          Legal Basis for Processing
        </h2>
        <p>
          We process information based on legitimate business interests,
          contractual necessity (to fulfil bulk product orders), and compliance
          with legal obligations. Marketing communications, if any, are sent
          only with appropriate consent.
        </p>
      </section>

      {/* Data Sharing */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">
          Data Sharing & Disclosure
        </h2>
        <ul className="list-disc list-inside space-y-1">
          <li>
            With manufacturers and suppliers for the purpose of fulfilling
            bulk product requirements.
          </li>
          <li>
            With logistics and delivery partners for order shipment.
          </li>
          <li>
            With financial institutions or payment processors for invoicing
            and transaction settlement.
          </li>
          <li>
            With legal or regulatory authorities if required by law.
          </li>
        </ul>
        <p className="mt-2">
          Bulk Bridge does not sell or rent personal or business data to third
          parties for marketing purposes.
        </p>
      </section>

      {/* Data Security */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">
          Data Security & Retention
        </h2>
        <p>
          We implement reasonable technical and organizational safeguards to
          protect data against unauthorized access, misuse, or loss. Data is
          retained only for as long as necessary to fulfil business and legal
          obligations. Enquiry and transaction records may be retained for a
          minimum period required under applicable laws.
        </p>
      </section>

      {/* Cookies */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">
          Cookies & Analytics
        </h2>
        <p>
          Our website uses cookies and analytics tools to understand user
          behaviour, measure performance, and improve functionality. Users may
          manage or disable cookies through browser settings, though some
          features may be affected.
        </p>
      </section>

      {/* User Rights */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Your Rights</h2>
        <p>
          You may request access, correction, or deletion of your personal or
          business information, subject to legal and contractual obligations.
          Requests can be submitted using the contact details below.
        </p>
      </section>

      {/* International Transfers */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">
          International Data Transfers
        </h2>
        <p>
          In cases where service providers or infrastructure are located
          outside India, appropriate safeguards are implemented to protect your
          data in accordance with applicable regulations.
        </p>
      </section>

      {/* Policy Updates */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">
          Changes to This Policy
        </h2>
        <p>
          Bulk Bridge may update this Privacy Policy periodically. Any changes
          will be posted on this page along with the updated revision date.
        </p>
      </section>

      {/* Contact */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Contact Information</h2>
        <p>
          For questions regarding this Privacy Policy or data handling
          practices, please contact us at{" "}
          <a
            href="mailto:info@bulkbridge.co.in"
            className="text-blue-600 underline"
          >
            info@bulkbridge.co.in
          </a>
          .
        </p>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
