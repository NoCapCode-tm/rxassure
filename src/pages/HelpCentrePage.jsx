import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  LifeBuoy,
  Mail,
  Search,
  ShieldCheck,
} from 'lucide-react';
import LandingSeo from '../components/LandingSeo';
import LandingNavbar from '../components/landing/LandingNavbar';
import LandingFooter from '../components/landing/LandingFooter';
import { ENTITY_INFO, HELP_CENTRE_TOPICS } from '../data/rxassureContent';

export default function HelpCentrePage() {
  const [query, setQuery] = useState('');

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HELP_CENTRE_TOPICS;
    return HELP_CENTRE_TOPICS.filter(
      (topic) =>
        topic.title.toLowerCase().includes(q) ||
        topic.summary.toLowerCase().includes(q) ||
        topic.steps.some((s) => s.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <LandingSeo
        pageType="help"
        path="/help-centre"
        title="Help Centre & Support Desk — RxAssure UPFSDA Portal"
        description="Get onboarding help, UPFSDA Circular FSDA/OC/2026-27/3208 checklists, template guides, and DPDP Act 2023 grievance support from RxAssure."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Help Centre', path: '/help-centre' },
        ]}
      />
      <LandingNavbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-10">
        <header className="space-y-4" data-speakable="summary">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 text-[#1D4ED8] px-3 py-1 text-xs font-semibold">
            <LifeBuoy className="w-3.5 h-3.5" />
            <span>RxAssure Help Centre &amp; Compliance Guides</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
            How can we help your pharmacy?
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Step-by-step documentation for requesting your website draft, verifying Form 20/21 licence fields, updating weekly stock, and reaching our DPDP Grievance Officer.
          </p>

          <div className="relative max-w-xl pt-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-[calc(50%+4px)] -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search help guides (e.g. Form 20, WhatsApp draft, QR code, grievance)..."
              className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>
        </header>

        {/* Guides Grid */}
        <section aria-label="Support Guides" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTopics.map((topic) => (
            <article
              key={topic.id}
              className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 space-y-4"
            >
              <div className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
                <div>
                  <h2 className="text-lg font-bold text-slate-950">{topic.title}</h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">{topic.summary}</p>
                </div>
              </div>

              <ul className="space-y-2.5 pt-2 border-t border-slate-200 text-xs sm:text-sm text-slate-700">
                {topic.steps.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        {/* Support & Statutory Grievance Desk */}
        <section
          aria-label="Direct Support and Grievance Officer"
          className="rounded-2xl bg-[#111317] text-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono-code font-semibold uppercase tracking-wider text-blue-300">
              <ShieldCheck className="w-4 h-4" />
              <span>IT Act 2000 &amp; DPDP Act 2023 Support Desk</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Direct Assistance &amp; Grievance Redressal
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Operated by <strong>{ENTITY_INFO.ownerName}</strong> ({ENTITY_INFO.legalClassification}). All onboarding requests, data correction notices, and compliance queries are acknowledged within 24–48 business hours.
            </p>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-white/10 border border-white/15 p-5 space-y-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-blue-300 shrink-0" />
              <div>
                <p className="text-[11px] text-slate-400">General Support</p>
                <a href={`mailto:${ENTITY_INFO.supportEmail}`} className="font-semibold hover:underline">
                  {ENTITY_INFO.supportEmail}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
              <div>
                <p className="text-[11px] text-slate-400">Grievance Officer (DPDP / IT Rules)</p>
                <a href={`mailto:${ENTITY_INFO.grievanceEmail}`} className="font-semibold hover:underline">
                  {ENTITY_INFO.grievanceEmail}
                </a>
              </div>
            </div>
            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href="/#contact"
                className="rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white"
              >
                Send Online Enquiry
              </a>
              <Link
                to="/privacy-policy"
                className="rounded-lg border border-white/25 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
              >
                DPDP Privacy Policy
              </Link>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
