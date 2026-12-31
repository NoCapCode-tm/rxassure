import React from 'react';
import { Link } from 'react-router-dom';
import LandingSeo from '../components/LandingSeo';
import LandingNavbar from '../components/landing/LandingNavbar';
import LandingFooter from '../components/landing/LandingFooter';
import { ENTITY_INFO } from '../data/rxassureContent';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <LandingSeo
        pageType="legal"
        path="/privacy-policy"
        title="Privacy Policy (DPDP Act 2023 & IT Act 2000) | RxAssure"
        description="RxAssure Privacy Policy aligned with India’s Digital Personal Data Protection Act, 2023 and Information Technology Act, 2000. Operated by an MSME Udyam Registered Enterprise & DPIIT-Recognised Startup Initiative."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ]}
      />
      <LandingNavbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-8">
        <header className="space-y-3 pb-6 border-b border-slate-200" data-speakable="summary">
          <p className="text-xs font-mono-code font-bold uppercase tracking-widest text-[#1D4ED8]">
            Statutory Notice · DPDP Act 2023 &amp; IT Act 2000
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Effective Date: {ENTITY_INFO.effectiveDateLabel} · Last Reviewed: {ENTITY_INFO.lastUpdatedLabel}
          </p>
        </header>

        <article className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-2 text-sm">
            <h2 className="text-base font-bold text-slate-950">
              1. Data Fiduciary Identity &amp; MSME / DPIIT Ownership
            </h2>
            <p>
              This platform (<strong>RxAssure</strong>, operating across{' '}
              <code>up.rxassure.store</code> and <code>ctrl.rxassure.store</code>) is owned and operated by{' '}
              <strong>{ENTITY_INFO.ownerName}</strong>, an{' '}
              <strong>{ENTITY_INFO.legalClassification}</strong> based in{' '}
              {ENTITY_INFO.location}.
            </p>
            {ENTITY_INFO.msmeUdyamNo ? (
              <p className="font-mono-code text-xs text-slate-800">
                MSME Udyam Registration No.: {ENTITY_INFO.msmeUdyamNo}
              </p>
            ) : null}
            {ENTITY_INFO.dpiitNumber ? (
              <p className="font-mono-code text-xs text-slate-800">
                DPIIT Startup Recognition No.: {ENTITY_INFO.dpiitNumber}
              </p>
            ) : null}
            <p>
              RxAssure functions as a <strong>Data Fiduciary</strong> under the{' '}
              <strong>Digital Personal Data Protection Act, 2023 (&quot;DPDP Act&quot;)</strong> and complies with applicable provisions of the{' '}
              <strong>Information Technology Act, 2000 (&quot;IT Act&quot;)</strong> and the{' '}
              <strong>Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011</strong>.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-slate-950">
              2. Notice &amp; Consent Under Sections 5 &amp; 6 of the DPDP Act, 2023
            </h2>
            <p>
              We collect only minimal business and contact information submitted voluntarily by pharmacy owners, hospital representatives, or prospective clients:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm">
              <li>
                <strong>Website Draft Request Form (5-Step Wizard):</strong> Owner full name, mobile number, optional WhatsApp number and email, pharmacy/hospital name, type, city, state, address, optional Drug Licence number, optional storefront/interior/logo/pharmacist photographs, preferred delivery channel, and custom notes.
              </li>
              <li>
                <strong>General Enquiry Form:</strong> Name, phone or email contact, pharmacy/hospital name, service selected, and message.
              </li>
              <li>
                <strong>Statutory Storefront Publication:</strong> Only approved store identity, Drug Licence (Form 20/21), UPPC Registered Pharmacist details, and weekly medicine availability disclosed under UPFSDA Circular {ENTITY_INFO.circularId}.
              </li>
            </ul>
            <p className="text-sm">
              Every submission requires explicit affirmative consent. Draft requests and uploaded preview photos are <strong>never published publicly</strong> until reviewed and approved by the pharmacy owner.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-slate-950">
              3. Zero Patient Clinical Data &amp; Non-E-Commerce Safeguard
            </h2>
            <p>
              RxAssure strictly does <strong>not</strong> collect, process, or store patient medical prescriptions, diagnostic reports, Aadhaar numbers, payment card credentials, or sensitive personal health records of end consumers. Storefronts provide disclosure-only lookup without online ordering or delivery.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-slate-950">
              4. Security Practices (Section 43A &amp; Section 72A, IT Act 2000)
            </h2>
            <p>
              We enforce HTTPS/TLS encryption in transit, role-restricted JWT authentication with salted bcrypt password hashing for administrative portals, Cloudinary HTTPS media storage (never raw Base64 blobs in database rows), strict CORS allowlisting, and request rate limiting. We never sell, rent, or trade submitted contact data to third-party telemarketers or data brokers.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-slate-950">
              5. Your Rights as a Data Principal (Sections 11–14, DPDP Act 2023)
            </h2>
            <ul className="list-disc pl-6 space-y-1.5 text-sm">
              <li><strong>Right to Access Information:</strong> Request a summary of personal data and processing activities held under your reference ID.</li>
              <li><strong>Right to Correction &amp; Erasure:</strong> Request correction of inaccurate business/contact records or erasure of draft/enquiry data once purpose is fulfilled, subject to statutory retention obligations.</li>
              <li><strong>Right to Withdraw Consent:</strong> Withdraw consent for future communications at any time by writing to our Grievance Officer.</li>
              <li><strong>Right to Nominate:</strong> Nominate another individual to exercise Data Principal rights in the event of incapacity or death.</li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-slate-950">
              6. Data Retention &amp; Cross-Border Infrastructure
            </h2>
            <p>
              Draft requests and enquiry submissions are retained only for as long as necessary to deliver requested website previews, maintain active storefront compliance records, or satisfy statutory audits under Indian law. Cloud database and media hosting providers operate under standard contractual security safeguards.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-2 text-sm">
            <h2 className="text-base font-bold text-slate-950">
              7. Grievance Officer &amp; Statutory Redressal (Section 13 DPDP Act &amp; IT Rules 2021)
            </h2>
            <p>
              For data access, correction, erasure, consent withdrawal, or IT Act intermediary takedown requests, contact our designated Grievance Officer:
            </p>
            <p>
              <strong>Entity:</strong> {ENTITY_INFO.ownerName} ({ENTITY_INFO.legalClassification})
              <br />
              <strong>Grievance Email:</strong>{' '}
              <a href={`mailto:${ENTITY_INFO.grievanceEmail}`} className="text-[#1D4ED8] underline">
                {ENTITY_INFO.grievanceEmail}
              </a>
              <br />
              <strong>General Support:</strong>{' '}
              <a href={`mailto:${ENTITY_INFO.supportEmail}`} className="text-[#1D4ED8] underline">
                {ENTITY_INFO.supportEmail}
              </a>
              <br />
              <strong>Jurisdiction:</strong> {ENTITY_INFO.location}
            </p>
            <p className="text-xs text-slate-500 pt-1">
              Complaints are acknowledged within 48 hours and resolved within statutory timelines under Indian law. Also review our{' '}
              <Link to="/terms-and-conditions" className="text-[#1D4ED8] underline">
                Terms &amp; Conditions
              </Link>
              .
            </p>
          </section>
        </article>
      </main>

      <LandingFooter />
    </div>
  );
}
