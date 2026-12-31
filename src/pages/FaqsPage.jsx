import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import LandingSeo from '../components/LandingSeo';
import LandingNavbar from '../components/landing/LandingNavbar';
import LandingFooter from '../components/landing/LandingFooter';
import { LANDING_FAQS } from '../data/rxassureContent';

export default function FaqsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [openIdx, setOpenIdx] = useState(0);

  const categories = useMemo(
    () => ['All', ...new Set(LANDING_FAQS.map((f) => f.category))],
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LANDING_FAQS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.q.toLowerCase().includes(q) ||
        item.a.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <LandingSeo
        pageType="faq"
        path="/faqs"
        title="Frequently Asked Questions (FAQs) — UPFSDA Pharmacy Websites | RxAssure"
        description="Answers on UPFSDA Circular FSDA/OC/2026-27/3208 compliance, Retail vs Hospital PTR/PTC pricing rules, Free Website Draft intake, DPDP Act 2023 privacy, and QR standees."
        includeFaqs
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'FAQs', path: '/faqs' },
        ]}
      />
      <LandingNavbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-8">
        <header className="space-y-3" data-speakable="summary">
          <p className="text-xs font-mono-code font-bold uppercase tracking-widest text-[#1D4ED8]">
            Knowledge Base &amp; Compliance FAQs
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Clear answers for medical store owners, hospital pharmacists, and compliance teams across Uttar Pradesh.
          </p>
        </header>

        {/* Search & Category Filter */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions about Form 20/21, PTR/PTC, QR codes, or DPDP Act..."
              className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  category === cat
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Questions List */}
        <section aria-label="FAQ Accordion List" className="space-y-3">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
              No matching FAQs found. Try another keyword or visit our{' '}
              <Link to="/help-centre" className="text-[#1D4ED8] underline">
                Help Centre
              </Link>
              .
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <article
                  key={item.q}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <div>
                      <span className="text-[10px] font-mono-code font-bold uppercase tracking-wider text-[#1D4ED8]">
                        {item.category}
                      </span>
                      <h2 className="text-sm sm:text-base font-bold text-slate-950 mt-0.5">
                        {item.q}
                      </h2>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen ? (
                    <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  ) : null}
                </article>
              );
            })
          )}
        </section>

        <div className="rounded-2xl bg-[#111317] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold">Still have questions?</h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Visit the Help Centre or send us a direct enquiry for your pharmacy.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/help-centre"
              className="rounded-lg border border-white/25 px-4 py-2.5 text-xs font-semibold hover:bg-white/10"
            >
              Open Help Centre
            </Link>
            <a
              href="/#contact"
              className="rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] px-4 py-2.5 text-xs font-semibold text-white"
            >
              Send Enquiry
            </a>
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
