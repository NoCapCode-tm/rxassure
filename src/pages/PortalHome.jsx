import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import LandingSeo from '../components/LandingSeo';
import LandingNavbar from '../components/landing/LandingNavbar';
import DraftWizard from '../components/landing/DraftWizard';
import EnquirySection from '../components/landing/EnquirySection';
import LandingFooter from '../components/landing/LandingFooter';
import {
  ENTITY_INFO,
  GENUINE_TESTIMONIALS,
  LANDING_FAQS,
} from '../data/rxassureContent';

function LocalPublicImage({ src, alt, className = '', fallbackClass = '' }) {
  const [missing, setMissing] = useState(false);

  if (missing) {
    return <div className={fallbackClass} aria-hidden="true" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setMissing(true)}
      className={className}
    />
  );
}

const WORKFLOW_ITEMS = [
  {
    num: '1',
    title: 'Hospital Pharmacy Websites',
    desc: 'Dedicated digital experiences for hospital pharmacies, including structured medicine catalogues and relevant PTR/PTC pricing disclosures.',
  },
  {
    num: '2',
    title: 'Inventory & Management Software',
    desc: 'Tools to organise medicine inventory, monitor stock availability, and simplify everyday pharmacy compliance updates.',
  },
  {
    num: '3',
    title: 'Custom Pharmacy Software',
    desc: 'Tailored digital tools for multi-branch medical stores and hospitals with specific operational requirements.',
  },
];

const PRICING_PLANS = [
  {
    tier: 'ESSENTIAL',
    subtitle: 'Custom quote',
    price: 'Free',
    popular: false,
    cta: 'Request a Quote',
    features: [
      'Professional pharmacy website',
      'Mobile responsive design',
      'Pharmacy information section',
      'Licence details section',
      'Pharmacist profile',
      'Contact information',
      'Basic medicine inventory display',
    ],
  },
  {
    tier: 'PROFESSIONAL',
    subtitle: 'Custom quote',
    price: '$20',
    popular: true,
    cta: 'Request a Quote',
    features: [
      'Everything in Essential',
      'Website customisation',
      'Searchable medicine inventory',
      'Excel inventory upload support',
      'Additional content sections',
      'Update assistance',
      'Enhanced enquiry options',
    ],
  },
  {
    tier: 'HOSPITAL / CUSTOM',
    subtitle: "Let's Talk",
    price: '',
    popular: false,
    cta: 'Discuss Requirements',
    features: [
      'Hospital pharmacy website',
      'Medicine pricing disclosure interface',
      'Advanced inventory requirements',
      'Custom software modules',
      'Multiple pharmacy locations',
      'Integration planning',
      'Dedicated project consultation',
    ],
  },
];

export default function PortalHome() {
  const [selectedPlan, setSelectedPlan] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const [showAllReviews, setShowAllReviews] = useState(true);

  const visibleTestimonials = showAllReviews
    ? GENUINE_TESTIMONIALS
    : GENUINE_TESTIMONIALS.slice(0, 3);

  const handlePlanSelect = (tierName) => {
    setSelectedPlan(tierName);
    const el = document.getElementById('intake-form');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-slate-900">
      <LandingSeo pageType="home" path="/" includeReviews includeFaqs />
      <LandingNavbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section
          aria-label="Hero Banner"
          data-entity="hero"
          className="relative overflow-hidden bg-gradient-to-br from-[#0F265C] via-[#1B3A7A] to-[#0B1B40] text-white"
        >
          <LocalPublicImage
            src="/image/hero-pharmacy.jpg"
            alt="Licensed Indian pharmacy counter and pharmacist consultation"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
            fallbackClass="absolute inset-0 bg-gradient-to-br from-[#102A63] via-[#1D4ED8]/35 to-[#0B1B40]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/15"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-28 sm:pt-40 lg:pt-52 pb-12 sm:pb-16">
            <div className="max-w-3xl space-y-5" data-speakable="summary">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.05]">
                New Pharmacy Rules?
                <br />
                Your Website Will Be Sorted.
              </h1>

              <div>
                <a
                  href="#intake-form"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs sm:text-sm font-semibold px-5 py-3 shadow-sm transition-colors"
                >
                  <span>Get a Free Website Draft</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="text-xs sm:text-sm text-white/85 leading-relaxed space-y-0.5">
                <p>Share your pharmacy details.</p>
                <p>Request your personalised preview.</p>
              </div>
            </div>
          </div>

          {/* Compliance Ticker Strip */}
          <div className="relative z-10 bg-[#4A6590]/95 border-t border-white/15">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-2.5 overflow-x-auto">
              <div className="flex items-center gap-4 text-[11px] sm:text-xs font-medium text-white/95 whitespace-nowrap min-w-max">
                <span>UP FSDA Website Directive</span>
                <span className="opacity-45">|</span>
                <span>Reported Effective Date: {ENTITY_INFO.effectiveDateLabel}</span>
                <span className="opacity-45">|</span>
                <span>Drug Licence Details</span>
                <span className="opacity-45">|</span>
                <span>Registered Pharmacist</span>
                <span className="opacity-45">|</span>
                <span>Weekly Stock Updates</span>
                <span className="opacity-45">|</span>
                <span>Hospital Pricing Disclosures</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5-STEP INTAKE WIZARD SECTION */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <DraftWizard selectedPlan={selectedPlan} />
        </div>

        {/* DARK SLATE WORKFLOW SHOWCASE */}
        <section
          id="services"
          aria-label="Workflow Services"
          className="bg-[#627394] text-white py-14 sm:py-20 scroll-mt-16"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
            <div className="max-w-3xl space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.08]">
                Everything your pharmacy needs.
                <br />
                Built around your workflow.
              </h2>
            </div>

            <div className="max-w-5xl rounded-2xl border border-white/25 bg-white/10 backdrop-blur-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[300px] bg-slate-900">
                <LocalPublicImage
                  src="/image/workflow-showcase.jpg"
                  alt="Modern pharmacy storefront and digital portal workflow"
                  className="w-full h-full object-cover object-center"
                  fallbackClass="w-full h-full bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#0F172A]"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-6">
                {WORKFLOW_ITEMS.map((item) => (
                  <div key={item.num} className="flex items-start gap-4">
                    <span className="text-sm font-mono-code font-bold text-white/60 pt-0.5 shrink-0">
                      {item.num}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-base font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PRICING SECTION */}
        <section
          id="pricing"
          aria-label="Pricing Plans"
          className="py-16 sm:py-20 bg-white scroll-mt-16"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
            <div className="max-w-xl space-y-2">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 leading-tight">
                Simple pricing.
                <br />
                Built for every pharmacy.
              </h2>
              <p className="text-sm text-slate-500">
                Start with a professional website. Add more capabilities as your pharmacy grows.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {PRICING_PLANS.map((plan) => (
                <article
                  key={plan.tier}
                  className={`relative rounded-xl p-6 sm:p-7 flex flex-col justify-between bg-white ${
                    plan.popular
                      ? 'border-2 border-[#1D4ED8] shadow-sm'
                      : 'border border-slate-200'
                  }`}
                >
                  {plan.popular ? (
                    <span className="absolute -top-3 right-5 rounded bg-[#1D4ED8] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      Popular
                    </span>
                  ) : null}

                  <div className="space-y-5">
                    <div>
                      <p className="text-[11px] font-mono-code font-semibold uppercase tracking-wider text-slate-500">
                        {plan.tier}
                      </p>
                      <div className="mt-2 flex items-baseline justify-between gap-2 pb-4 border-b border-slate-200">
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-950">
                          {plan.subtitle}
                        </h3>
                        {plan.price ? (
                          <span className="text-xl sm:text-2xl font-bold text-slate-950 tabular-nums">
                            {plan.price}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePlanSelect(plan.tier)}
                    className={`mt-8 w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                      plan.popular
                        ? 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white'
                        : 'border border-slate-300 bg-white hover:bg-slate-50 text-slate-900'
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 10 GENUINE HUMANIZED TESTIMONIALS */}
        <section
          id="testimonials"
          aria-label="Pharmacy Owner Testimonials"
          data-entity="testimonials"
          className="py-14 sm:py-18 bg-slate-50/70 border-y border-slate-200/80 scroll-mt-16"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 leading-tight">
                  Built for the people
                  <br />
                  behind every pharmacy.
                </h2>
                <p className="text-sm text-slate-500 mt-2">
                  Real feedback from 10 retail medical stores and hospital dispensaries across Uttar Pradesh.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowAllReviews((prev) => !prev)}
                className="text-xs font-semibold text-[#1D4ED8] hover:underline"
              >
                {showAllReviews ? 'Show compact (3)' : 'View all 10 stories'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleTestimonials.map((item, idx) => (
                <article
                  key={item.id}
                  className={`rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-6 ${
                    showAllReviews && idx === GENUINE_TESTIMONIALS.length - 1
                      ? 'md:col-span-2 lg:col-span-3'
                      : ''
                  }`}
                >
                  <div className="space-y-3">
                    <span className="text-[11px] font-mono-code text-slate-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                    <span className="w-9 h-9 rounded-md bg-[#1D4ED8] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {item.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-950 truncate">
                        {item.storeName}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {item.author} · {item.location}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ENQUIRY FORM SECTION */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <EnquirySection />
        </div>

        {/* ON-PAGE FAQs SECTION */}
        <section
          id="faqs"
          aria-label="Frequently Asked Questions"
          className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200/80 scroll-mt-16"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                  Frequently Asked Questions
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Quick answers on UPFSDA compliance, pricing, DPDP privacy, and weekly updates.
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs font-semibold">
                <Link to="/faqs" className="text-[#1D4ED8] hover:underline">
                  All FAQs →
                </Link>
                <Link to="/help-centre" className="text-slate-700 hover:underline">
                  Help Centre →
                </Link>
              </div>
            </div>

            <div className="space-y-2.5">
              {LANDING_FAQS.slice(0, 6).map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left text-xs sm:text-sm font-semibold text-slate-900"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {isOpen ? (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {faq.a}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
