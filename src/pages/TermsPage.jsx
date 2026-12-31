import React from 'react';
import { Link } from 'react-router-dom';
import LandingSeo from '../components/LandingSeo';
import LandingNavbar from '../components/landing/LandingNavbar';
import LandingFooter from '../components/landing/LandingFooter';
import { ENTITY_INFO } from '../data/rxassureContent';

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <LandingSeo
        pageType="legal"
        path="/terms-and-conditions"
        title="Terms & Conditions (IT Act 2000 & UPFSDA Disclosure Norms) | RxAssure"
        description="Terms of service governing RxAssure pharmacy compliance websites, 5-step website draft requests, MSME Udyam & DPIIT entity ownership, and non-e-commerce compliance."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms-and-conditions' },
        ]}
      />
      <LandingNavbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-8">
        <header className="space-y-3 pb-6 border-b border-slate-200" data-speakable="summary">
          <p className="text-xs font-mono-code font-bold uppercase tracking-widest text-[#1D4ED8]">
            Legal Agreement · Indian Contract Act 1872 &amp; IT Act 2000
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Effective Date: {ENTITY_INFO.effectiveDateLabel} · Last Reviewed: {ENTITY_INFO.lastUpdatedLabel}
          </p>
        </header>

        <article className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-2 text-sm">
            <h2 className="text-base font-bold text-slate-950">
              1. Ownership &amp; Independent Service Status
            </h2>
            <p>
              <strong>RxAssure</strong> (<code>up.rxassure.store</code> and <code>ctrl.rxassure.store</code>) is a proprietary digital software and web-disclosure service owned and operated by{' '}
              <strong>{ENTITY_INFO.ownerName}</strong> ({ENTITY_INFO.legalClassification}). RxAssure is an independent private technology provider and is <strong>not</strong> a government portal, regulatory body, or affiliate of the Uttar Pradesh Food Safety and Drug Administration (UPFSDA).
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-slate-950">
              2. Strictly Disclosure-Only Scope (No E-Commerce / Drugs Act Compliance)
            </h2>
            <p>
              RxAssure builds public transparency portals aligned with UPFSDA Circular {ENTITY_INFO.circularId} and the Drugs and Cosmetics Act, 1940. Our websites strictly do <strong>not</strong> facilitate online sale, solicitation, prescription dispensing, cart checkout, or delivery of medicines—including Schedule H, H1, or X drugs. All medicine sales occur solely in person at licensed physical premises under supervision of a Registered Pharmacist.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-slate-950">
              3. Pharmacy &amp; Applicant Warranties
            </h2>
            <p>
              By submitting a Website Draft Request, onboarding a storefront, or updating weekly stock, the pharmacy owner or authorized representative warrants that:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm">
              <li>All Form 20 / Form 21 Drug Licence numbers, validity dates, premises addresses, and UPPC Registered Pharmacist details provided are accurate, authentic, and active.</li>
              <li>Uploaded storefront, interior, logo, and pharmacist photographs are genuine and free of third-party copyright infringement.</li>
              <li>Retail medical stores will not display wholesale PTR rates publicly, and hospital pharmacies disclosing PTR/PTC accept sole responsibility for pricing accuracy.</li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-slate-950">
              4. Intermediary Safe Harbour &amp; Prohibited Conduct (IT Act 2000)
            </h2>
            <p>
              In accordance with Section 79 of the Information Technology Act, 2000 and the IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, RxAssure acts strictly as a technical software host for pharmacy-supplied compliance information. Users must not upload unlawful, misleading, defamatory, or counterfeit drug material, nor attempt unauthorized scraping, automated abuse, or bypassing of access controls.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-slate-950">
              5. Draft Previews, Custom Quotes &amp; Intellectual Property
            </h2>
            <p>
              Requesting a free website draft creates no automatic payment obligation. Paid plans, custom software modules, and multi-branch deployments are governed by mutually agreed quotes. All RxAssure platform code, storefront template systems, and UI frameworks remain the intellectual property of {ENTITY_INFO.ownerName}, while pharmacy owners retain ownership of their business names, logos, and photographs.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-slate-950">
              6. Limitation of Liability &amp; Governing Law
            </h2>
            <p>
              RxAssure provides compliance-structured templates on an &quot;as-available&quot; basis and does not constitute formal legal or regulatory certification. Each pharmacy remains solely responsible for complying with UPFSDA, State Pharmacy Council, and local municipal directives prior to launch. These Terms are governed by the laws of India, with exclusive jurisdiction in the {ENTITY_INFO.jurisdiction}.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm space-y-2">
            <h2 className="text-base font-bold text-slate-950">7. Contact &amp; Related Policies</h2>
            <p>
              Questions or statutory notices may be sent to{' '}
              <a href={`mailto:${ENTITY_INFO.supportEmail}`} className="text-[#1D4ED8] underline">
                {ENTITY_INFO.supportEmail}
              </a>{' '}
              or{' '}
              <a href={`mailto:${ENTITY_INFO.grievanceEmail}`} className="text-[#1D4ED8] underline">
                {ENTITY_INFO.grievanceEmail}
              </a>
              . Review our{' '}
              <Link to="/privacy-policy" className="text-[#1D4ED8] underline">
                DPDP Privacy Policy
              </Link>{' '}
              and{' '}
              <Link to="/help-centre" className="text-[#1D4ED8] underline">
                Help Centre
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
