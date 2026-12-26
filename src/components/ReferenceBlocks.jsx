import React, { useState } from 'react';
import {
  Phone,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  FileBadge2,
  ShieldCheck,
  UserCheck,
  PackageCheck,
  Clock,
  Building2,
  Menu,
  X,
  HeartPulse,
  Quote,
} from 'lucide-react';
import StorePhoto from './StorePhoto';
import PharmacistPhoto from './PharmacistPhoto';
import {
  VerifiedLicensePill,
  StockUpdatedBadge,
  LegalDisclaimerNotice,
  CircularBadge,
} from './ComplianceBadges';
import {
  buildMapsUrl,
  buildTelHref,
  formatStockDate,
  formatValidityDate,
} from '../utils/formatters';
import { UPFSDA_CIRCULAR_ID } from '../config/api';

/* ==========================================================================
   1. Floating Pill Navigation Bar
   ========================================================================== */
export function PillNavbar({ store, bilingual = false }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#overview', label: bilingual ? 'अवलोकन / Overview' : 'Overview', active: true },
    { href: '#licences', label: bilingual ? 'लाइसेंस / Licences' : 'Licences' },
    { href: '#pharmacist', label: bilingual ? 'फार्मासिस्ट / Pharmacist' : 'Pharmacist' },
    { href: '#stock', label: bilingual ? 'स्टॉक / Stock' : 'Medicine Stock' },
    { href: '#faq', label: bilingual ? 'प्रश्न / FAQ' : 'FAQ' },
  ];

  return (
    <div className="sticky top-0 z-40 bg-[var(--bg-page)]/90 backdrop-blur-md border-b border-[var(--hairline)]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-3">
        {/* Brand Wordmark + UP Superscript Pill */}
        <a
          href="#top"
          className="inline-flex items-baseline gap-1 font-extrabold tracking-tight text-[var(--text-main)] text-base sm:text-lg min-w-0"
        >
          <span className="truncate max-w-[180px] sm:max-w-[260px]">
            {store.storeName.split(' ').slice(0, 2).join(' ').toUpperCase()}
          </span>
          <sup className="text-[10px] font-mono-code font-bold text-[var(--primary)]">
            UP
          </sup>
        </a>

        {/* Desktop Floating Pill Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full bg-[var(--bg-surface)] border border-[var(--hairline)] p-1 shadow-xs"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                item.active
                  ? 'bg-[var(--primary)] text-[var(--ink-on-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-muted)]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={buildTelHref(store.phone)}
            data-field="store-phone"
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold bg-[var(--primary)] text-[var(--ink-on-primary)] hover:bg-[var(--primary-hover)] transition-colors"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">
              {bilingual ? 'फ़ोन करें' : 'Call Store'}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-surface)] text-[var(--text-main)]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-[var(--bg-surface)] border-t border-[var(--hairline)] px-4 py-3 flex flex-wrap gap-2"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--bg-muted)] text-[var(--text-main)]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </div>
  );
}

/* ==========================================================================
   2. Oversized Dark Pharmacy Hero Banner + Foreground Pharmacist & CTA
   ========================================================================== */
export function PharmacyHeroBanner({ store, bilingual = false }) {
  const isHospital = store.storeType === 'hospital';

  return (
    <header
      id="top"
      data-entity="store-identity"
      className="rounded-3xl bg-[var(--dark-band-bg)] text-white overflow-hidden relative px-5 sm:px-8 lg:px-12 pt-8 sm:pt-10 pb-8 sm:pb-10"
    >
      {/* Giant Translucent Display Wordmark */}
      <div aria-hidden="true" className="text-center overflow-hidden select-none">
        <p className="text-[clamp(3.2rem,13vw,9.5rem)] font-extrabold tracking-tighter text-white/90 leading-[0.88]">
          {bilingual ? 'फार्मेसी' : isHospital ? 'Dispensary' : 'Pharmacy'}
        </p>
      </div>

      {/* Layered Foreground Grid: Left Summary | Center Pharmacist Portrait | Right Accent CTA */}
      <div className="mt-4 sm:-mt-6 lg:-mt-10 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        {/* Left Identity Summary */}
        <div className="lg:col-span-4 space-y-3 order-2 lg:order-1" data-speakable="summary">
          <VerifiedLicensePill
            label={
              bilingual
                ? isHospital
                  ? 'सत्यापित अस्पताल फार्मेसी'
                  : 'सत्यापित मेडिकल स्टोर'
                : isHospital
                ? 'Verified Hospital Pharmacy'
                : 'Verified Retail Pharmacy'
            }
          />
          <h1
            data-field="store-name"
            className="text-xl sm:text-2xl font-bold text-white leading-snug"
          >
            {store.storeName}
          </h1>
          <p
            data-field="store-address"
            className="text-xs sm:text-sm text-[var(--dark-band-muted)] leading-relaxed flex items-start gap-2"
          >
            <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-white/80" aria-hidden="true" />
            <span>{store.address}</span>
          </p>
        </div>

        {/* Center Foreground Pharmacist Cutout Card */}
        <div className="lg:col-span-4 flex justify-center order-1 lg:order-2">
          <div className="relative rounded-3xl overflow-hidden border-2 border-white/25 bg-white/10 shadow-xl w-52 h-64 sm:w-64 sm:h-72">
            <PharmacistPhoto
              photoUrl={store.pharmacist?.photoUrl}
              name={store.pharmacist?.name}
              uppcRegNo={store.pharmacist?.uppcRegNo}
              className="w-full h-full border-0"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3.5 text-center">
              <p className="text-xs font-bold text-white truncate">
                {store.pharmacist?.name}
              </p>
              <p className="text-[10px] font-mono-code text-white/80">
                {store.pharmacist?.uppcRegNo}
              </p>
            </div>
          </div>
        </div>

        {/* Right Accent Pill CTA Pair (Exact Reference Silhouette) */}
        <div className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-2.5 order-3">
          <a
            href="#stock"
            className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs sm:text-sm font-bold shadow-sm transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--accent-pill)',
              color: 'var(--accent-pill-text)',
            }}
          >
            <span>{bilingual ? 'दवा स्टॉक देखें' : 'Check Medicine Stock'}</span>
          </a>
          <a
            href={buildTelHref(store.phone)}
            aria-label={`Call ${store.storeName}`}
            className="w-11 h-11 rounded-full flex items-center justify-center transition-transform hover:-translate-y-0.5 shadow-sm"
            style={{
              backgroundColor: 'var(--accent-pill)',
              color: 'var(--accent-pill-text)',
            }}
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}

/* ==========================================================================
   3. Four Pastel Compliance Cards + Interactive Indicator Bar
   ========================================================================== */
export function PastelComplianceStrip({ store, stock = [], bilingual = false }) {
  const [activeCard, setActiveCard] = useState(0);

  const cards = [
    {
      bg: 'var(--pastel-1)',
      title: bilingual ? 'ड्रग लाइसेंस (Form 20)' : 'Drug Licence Form 20',
      desc: `${store.drugLicense?.form20} • Holder: ${store.drugLicense?.holderName}`,
      Icon: FileBadge2,
      entity: 'drug-license',
      field: 'form-20',
    },
    {
      bg: 'var(--pastel-2)',
      title: bilingual ? 'ड्रग लाइसेंस (Form 21)' : 'Drug Licence Form 21',
      desc: `${store.drugLicense?.form21} • Valid till ${formatValidityDate(
        store.drugLicense?.validUntil
      )}`,
      Icon: ShieldCheck,
      field: 'form-21',
    },
    {
      bg: 'var(--pastel-3)',
      title: bilingual ? 'पंजीकृत फार्मासिस्ट' : 'Registered Pharmacist',
      desc: `${store.pharmacist?.name} (${store.pharmacist?.uppcRegNo})`,
      Icon: UserCheck,
      field: 'pharmacist-name',
    },
    {
      bg: 'var(--pastel-4)',
      title: bilingual ? 'साप्ताहिक स्टॉक स्थिति' : 'Weekly Stock Disclosure',
      desc: `${stock.length} medicines listed • Updated ${formatStockDate(
        store.lastStockUpdatedAt
      )}`,
      Icon: PackageCheck,
    },
  ];

  return (
    <section
      id="licences"
      aria-label="UPFSDA Key Compliance Summary"
      data-entity="drug-license"
      className="scroll-mt-20 rounded-3xl bg-[var(--bg-surface)] border border-[var(--hairline)] p-4 sm:p-6 shadow-xs space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card, idx) => {
          const Icon = card.Icon;
          const isFocused = activeCard === idx;
          return (
            <article
              key={card.title}
              data-entity={card.entity}
              onClick={() => setActiveCard(idx)}
              className={`relative overflow-hidden rounded-2xl p-5 min-h-[168px] flex flex-col justify-between cursor-pointer transition-all ${
                isFocused ? 'ring-2 ring-[var(--primary)] ring-offset-2' : 'hover:opacity-95'
              }`}
              style={{ backgroundColor: card.bg, color: '#0F172A' }}
            >
              <div className="relative z-10 space-y-2 pr-4">
                <h2 className="text-base font-extrabold leading-snug text-slate-900">
                  {card.title}
                </h2>
                <p
                  data-field={card.field}
                  className="text-xs font-medium text-slate-800/90 leading-relaxed break-words"
                >
                  {card.desc}
                </p>
              </div>

              <Icon
                className="w-16 h-16 text-slate-900/15 self-end mt-2 pointer-events-none"
                strokeWidth={1.4}
                aria-hidden="true"
              />
            </article>
          );
        })}
      </div>

      {/* Bottom Slider Indicators */}
      <div className="flex items-center justify-between gap-4 pt-1">
        <CircularBadge />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCard((prev) => (prev - 1 + 4) % 4)}
            aria-label="Previous compliance card"
            className="w-7 h-7 rounded-full border border-[var(--hairline-strong)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-muted)]"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-1" aria-hidden="true">
            {cards.map((c, i) => (
              <span
                key={c.title}
                className={`h-1.5 rounded-full transition-all ${
                  activeCard === i ? 'w-5 bg-[var(--primary)]' : 'w-1.5 bg-[var(--hairline-strong)]'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setActiveCard((prev) => (prev + 1) % 4)}
            aria-label="Next compliance card"
            className="w-7 h-7 rounded-full border border-[var(--hairline-strong)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-muted)]"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   4. Split Storefront Overview (Left Store Photo | Right Store Intro)
   ========================================================================== */
export function StorefrontOverviewSplit({ store, bilingual = false }) {
  return (
    <section
      id="overview"
      aria-label="Storefront Premises Overview"
      className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-4"
    >
      <div className="lg:col-span-5">
        <StorePhoto
          store={store}
          priority
          className="w-full aspect-[4/3] rounded-3xl shadow-xs"
        />
      </div>

      <div className="lg:col-span-7 space-y-4">
        <div className="inline-flex items-center gap-2 text-[11px] font-mono-code font-bold uppercase tracking-widest text-[var(--primary)]">
          <span className="w-1 h-4 bg-[var(--primary)] rounded-full inline-block" />
          <span>
            {bilingual ? 'सत्यापित फार्मेसी परिसर • LICENSED PREMISES' : 'LICENSED PREMISES'}
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--text-main)] tracking-tight leading-tight">
          {bilingual
            ? `${store.storeName} — पारदर्शी लाइसेंस एवं स्टॉक विवरण`
            : `${store.storeName} — Verified UPFSDA Transparency`}
        </h2>

        <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
          {bilingual
            ? `${store.locality}, ${store.city} में स्थित यह लाइसेंस प्राप्त फार्मेसी ${store.drugLicense?.holderName} के नाम पर पंजीकृत है और ${store.timings} खुली रहती है।`
            : `Operating in ${store.locality}, ${store.city} under licence holder ${store.drugLicense?.holderName} (${store.drugLicense?.issuedBy || 'FSDA Uttar Pradesh'}). Open ${store.timings || 'daily'} for verified in-person dispensing under ${store.pharmacist?.name}.`}
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <a
            href={buildTelHref(store.phone)}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold bg-[var(--primary)] text-[var(--ink-on-primary)] hover:bg-[var(--primary-hover)] transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{store.phone}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <a
            href={buildMapsUrl(store)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold border border-[var(--hairline-strong)] bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[var(--bg-muted)] transition-colors"
          >
            <span>{bilingual ? 'मानचित्र खोलें' : 'Google Maps'}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   5. Dark Interactive Compliance Standards List (Exact Reference Band)
   ========================================================================== */
export function DarkInteractiveStandards({ store, stock = [], bilingual = false }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const isHospital = store.storeType === 'hospital';

  const items = [
    {
      title: bilingual ? 'फ़ॉर्म 20 और फ़ॉर्म 21 ड्रग लाइसेंस' : 'Form 20 & Form 21 Drug Licence Verification',
      summary: `Form 20: ${store.drugLicense?.form20} • Form 21: ${store.drugLicense?.form21} (Valid until ${formatValidityDate(store.drugLicense?.validUntil)})`,
      useStorePhoto: true,
    },
    {
      title: bilingual ? 'UPPC पंजीकृत फार्मासिस्ट निरीक्षण' : 'UPPC Registered Pharmacist Supervision',
      summary: `${store.pharmacist?.name} • Reg No: ${store.pharmacist?.uppcRegNo}`,
      useStorePhoto: false,
    },
    {
      title: bilingual ? 'साप्ताहिक दवा स्टॉक पारदर्शिता' : 'Weekly Disclosed Medicine Stock Ledger',
      summary: `${stock.length} medicines disclosed • Last updated ${formatStockDate(store.lastStockUpdatedAt)}`,
      useStorePhoto: true,
    },
    {
      title: isHospital
        ? bilingual ? 'अस्पताल PTR और PTC मूल्य प्रकटीकरण' : 'Hospital PTR & PTC Formulary Pricing'
        : bilingual ? 'खुदरा MRP एवं उपलब्धता प्रकटीकरण' : 'Retail Availability & MRP Disclosure',
      summary: isHospital
        ? 'Discloses Price to Retailer (PTR) and Price to Consumer (PTC) per hospital rules.'
        : 'Retail disclosure displays verified availability status and optional consumer MRP.',
      useStorePhoto: true,
    },
    {
      title: bilingual ? 'भौतिक पता एवं संपर्क विवरण' : 'Licensed Premises & Direct Contact',
      summary: `${store.address} • ${store.phone}`,
      useStorePhoto: true,
    },
    {
      title: bilingual ? 'UPFSDA परिपत्र FSDA/OC/2026-27/3208' : `UPFSDA Circular ${UPFSDA_CIRCULAR_ID} Compliance`,
      summary: 'Public transparency portal strictly for licence & stock verification — zero online sale or delivery.',
      useStorePhoto: false,
    },
  ];

  return (
    <section
      aria-label="Pharmacy Regulatory Compliance Standards"
      className="rounded-3xl bg-[var(--dark-band-bg)] text-white p-6 sm:p-10 lg:p-12 space-y-6"
    >
      <div className="max-w-2xl space-y-2">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          {bilingual
            ? 'UPFSDA अनुपालन एवं सार्वजनिक पारदर्शिता मानक'
            : 'Verified Compliance & Disclosure Standards'}
        </h2>
        <p className="text-xs sm:text-sm text-[var(--dark-band-muted)] leading-relaxed">
          {bilingual
            ? 'प्रत्येक अनुभाग पर क्लिक करके फार्मेसी के प्रमाणित विवरण की जांच करें।'
            : 'Select any compliance record below to inspect live store credentials and verification details.'}
        </p>
      </div>

      <div className="divide-y divide-white/15 border-t border-b border-white/15">
        {items.map((item, idx) => {
          const isActive = selectedIndex === idx;
          return (
            <div key={item.title}>
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="w-full py-4 sm:py-5 text-left flex flex-col sm:flex-row sm:items-center gap-4 group"
              >
                {isActive ? (
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-24 h-16 rounded-xl overflow-hidden shrink-0 border border-white/25">
                      {item.useStorePhoto ? (
                        <StorePhoto store={store} className="w-full h-full border-0" />
                      ) : (
                        <PharmacistPhoto
                          photoUrl={store.pharmacist?.photoUrl}
                          name={store.pharmacist?.name}
                          className="w-full h-full border-0"
                        />
                      )}
                    </div>
                    <div>
                      <p className="text-base sm:text-xl font-bold text-[var(--accent-pill)]">
                        {item.title}
                      </p>
                      <p className="text-xs sm:text-sm text-[var(--dark-band-muted)] mt-0.5">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                ) : (
                  <span className="text-base sm:text-lg font-medium text-white/75 group-hover:text-white transition-colors">
                    {item.title}
                  </span>
                )}
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex justify-end">
        <a
          href="#stock"
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] transition-colors"
        >
          <span>{bilingual ? 'दवाइयों का स्टॉक देखें' : 'Inspect Medicine Stock'}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

/* ==========================================================================
   6. Light Rounded Tabbed Pharmacist & Storefront Showcase
   ========================================================================== */
export function TabbedPharmacistShowcase({ store, bilingual = false }) {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      label: bilingual ? 'पंजीकृत फार्मासिस्ट' : 'Registered Pharmacist',
      Icon: UserCheck,
      text: `${store.pharmacist?.name} (${store.pharmacist?.qualification || 'Registered Pharmacist'}) oversees prescription verification and stock custody under UPPC Registration ${store.pharmacist?.uppcRegNo}.`,
      showPharmacist: true,
    },
    {
      label: bilingual ? 'फ़ॉर्म 20 और 21 लाइसेंस' : 'Form 20 & 21 Licences',
      Icon: FileBadge2,
      text: `Active UPFSDA licences Form 20 (${store.drugLicense?.form20}) and Form 21 (${store.drugLicense?.form21}) issued to ${store.drugLicense?.holderName}, valid through ${formatValidityDate(store.drugLicense?.validUntil)}.`,
      showPharmacist: false,
    },
    {
      label: bilingual ? 'दवाइयों की गुणवत्ता' : 'Authentic Stock Custody',
      Icon: PackageCheck,
      text: `All scheduled formulations are stored under temperature-monitored shelf conditions and reconciled weekly with batch records updated on ${formatStockDate(store.lastStockUpdatedAt)}.`,
      showPharmacist: false,
    },
    {
      label: bilingual ? 'खुलने का समय और पता' : 'Hours & Store Address',
      Icon: Clock,
      text: `Open ${store.timings || 'Daily'} at ${store.address}. Reach the duty counter directly at ${store.phone}.`,
      showPharmacist: true,
    },
  ];

  const current = tabs[activeTab];

  return (
    <section
      id="pharmacist"
      aria-label="Pharmacist and Pharmacy Overview"
      data-entity="pharmacist"
      className="scroll-mt-20 rounded-3xl bg-[var(--bg-muted)] border border-[var(--hairline)] p-6 sm:p-10 space-y-6"
    >
      <div className="max-w-2xl space-y-2">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)] tracking-tight">
          {bilingual
            ? 'पंजीकृत फार्मासिस्ट एवं परिसर परिचय'
            : 'Pharmacist-Led Care & Verified Storefront'}
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          {bilingual
            ? 'दवाई वितरण से पहले फार्मासिस्ट और लाइसेंस की पुष्टि करें।'
            : 'Every prescription dispensed is supervised by a qualified UPPC registered pharmacist.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Vertical Tab Buttons */}
        <div className="lg:col-span-5 space-y-2.5">
          {tabs.map((tab, idx) => {
            const Icon = tab.Icon;
            const active = activeTab === idx;
            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`w-full rounded-xl px-4 py-3.5 flex items-center gap-3 text-left text-xs sm:text-sm font-semibold transition-colors border ${
                  active
                    ? 'bg-[var(--primary)] text-[var(--ink-on-primary)] border-[var(--primary)] shadow-xs'
                    : 'bg-[var(--bg-surface)] text-[var(--text-body)] border-[var(--hairline)] hover:border-[var(--hairline-strong)]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-[var(--primary)]'}`}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Text + Clean Framed Portrait / Store Image */}
        <div className="lg:col-span-7 space-y-4">
          <p className="text-sm text-[var(--text-body)] leading-relaxed">
            {current.text}
          </p>
          <div className="rounded-2xl overflow-hidden border border-[var(--hairline-strong)] bg-[var(--bg-surface)] max-w-md">
            {current.showPharmacist ? (
              <PharmacistPhoto
                photoUrl={store.pharmacist?.photoUrl}
                name={store.pharmacist?.name}
                uppcRegNo={store.pharmacist?.uppcRegNo}
                className="w-full h-64 sm:h-72 border-0"
              />
            ) : (
              <StorePhoto
                store={store}
                className="w-full h-64 sm:h-72 border-0"
              />
            )}
            <div className="px-4 py-2.5 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-2 text-xs">
              <span data-field="pharmacist-name" className="font-bold text-[var(--text-main)]">
                {current.showPharmacist ? store.pharmacist?.name : store.storeName}
              </span>
              <span data-field="uppc-reg-no" className="font-mono-code text-[var(--primary)] font-semibold">
                {current.showPharmacist ? store.pharmacist?.uppcRegNo : store.drugLicense?.form20}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   7. Step-by-Step Verification Guide (Inline Avatar Heading + Stacked Visuals + Accordion)
   ========================================================================== */
export function StepByStepComplianceGuide({ store, bilingual = false }) {
  const [openStep, setOpenStep] = useState(0);
  const isHospital = store.storeType === 'hospital';

  const steps = [
    {
      num: '01',
      title: bilingual ? 'ड्रग लाइसेंस फ़ॉर्म 20 और 21 सत्यापन' : 'Verify Drug Licence (Form 20 / Form 21)',
      body: `Confirm Form 20 (${store.drugLicense?.form20}) and Form 21 (${store.drugLicense?.form21}) issued to ${store.drugLicense?.holderName}, valid until ${formatValidityDate(store.drugLicense?.validUntil)}.`,
    },
    {
      num: '02',
      title: bilingual ? 'पंजीकृत फार्मासिस्ट UPPC जांच' : 'Confirm Registered Pharmacist (UPPC)',
      body: `${store.pharmacist?.name} holds active registration ${store.pharmacist?.uppcRegNo} with the Uttar Pradesh Pharmacy Council.`,
    },
    {
      num: '03',
      title: bilingual ? 'दवाइयों का साप्ताहिक स्टॉक खोजें' : 'Search Weekly Medicine Availability',
      body: `Use the real-time stock table below to search any brand name or salt composition; availability updated ${formatStockDate(store.lastStockUpdatedAt)}.`,
    },
    {
      num: '04',
      title: bilingual ? 'मूल्य नियम (Retail vs Hospital)' : 'Inspect Disclosed Pricing Rules',
      body: isHospital
        ? 'Hospital storefronts disclose both Price to Retailer (PTR) and Price to Consumer (PTC) transparently.'
        : 'Retail storefronts disclose medicine Availability Status and optional consumer MRP transparently.',
    },
    {
      num: '05',
      title: bilingual ? 'पता और संपर्क पुष्टि' : 'Call or Navigate to Pharmacy Counter',
      body: `Contact the store directly at ${store.phone} or open directions to ${store.address}.`,
    },
    {
      num: '06',
      title: bilingual ? 'केवल प्रत्यक्ष वितरण (ऑनलाइन बिक्री नहीं)' : 'In-Person Dispensing Under UPFSDA Rules',
      body: `Under Circular ${UPFSDA_CIRCULAR_ID}, this portal is strictly for transparency — medicines are dispensed only in person against valid prescriptions.`,
    },
  ];

  return (
    <section aria-label="Step-by-Step Verification Guide" className="space-y-8 py-4">
      {/* Centered Heading with Inline Pill Portrait */}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--text-main)] text-center tracking-tight leading-snug max-w-2xl mx-auto">
        {bilingual ? 'फार्मेसी सत्यापन की ' : 'Step-by-Step Guide to '}
        <span className="inline-flex align-middle mx-1.5 w-12 h-7 rounded-full overflow-hidden border border-[var(--hairline-strong)]">
          <PharmacistPhoto
            photoUrl={store.pharmacist?.photoUrl}
            name={store.pharmacist?.name}
            className="w-full h-full border-0"
          />
        </span>
        {bilingual ? 'सरल प्रक्रिया' : 'Pharmacy Verification'}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Stacked Photo Feature Cards */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          <div
            className="rounded-2xl p-4 sm:p-5 flex items-center gap-4"
            style={{ backgroundColor: 'var(--pastel-1)' }}
          >
            <StorePhoto
              store={store}
              className="w-28 h-24 sm:w-36 sm:h-28 rounded-xl shrink-0 border-0 shadow-xs"
            />
            <div className="min-w-0 text-slate-900">
              <p className="text-[11px] font-mono-code font-bold uppercase tracking-wider opacity-75">
                {bilingual ? 'लाइसेंस प्राप्त स्टोर' : 'Licensed Storefront'}
              </p>
              <p className="text-sm sm:text-base font-extrabold leading-snug mt-0.5">
                {store.storeName}
              </p>
            </div>
          </div>

          <div
            className="rounded-2xl p-4 sm:p-5 flex items-center gap-4"
            style={{ backgroundColor: 'var(--pastel-2)' }}
          >
            <PharmacistPhoto
              photoUrl={store.pharmacist?.photoUrl}
              name={store.pharmacist?.name}
              className="w-28 h-24 sm:w-36 sm:h-28 rounded-xl shrink-0 border-0 shadow-xs"
            />
            <div className="min-w-0 text-slate-900">
              <p className="text-[11px] font-mono-code font-bold uppercase tracking-wider opacity-75">
                {bilingual ? 'सत्यापित फार्मासिस्ट' : 'How Verification Works'}
              </p>
              <p className="text-sm sm:text-base font-extrabold leading-snug mt-0.5">
                {store.pharmacist?.name}
              </p>
              <p className="text-xs font-mono-code mt-0.5">{store.pharmacist?.uppcRegNo}</p>
            </div>
          </div>
        </div>

        {/* Right Numbered 01..06 Accordion */}
        <div className="lg:col-span-7 space-y-2.5">
          {steps.map((step, idx) => {
            const isOpen = openStep === idx;
            return (
              <div
                key={step.num}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-[var(--primary-soft)] border-[var(--primary)]'
                    : 'bg-[var(--bg-surface)] border-[var(--hairline)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenStep(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                >
                  <span className="flex items-center gap-3 text-sm sm:text-base font-bold text-[var(--text-main)]">
                    <span className="font-mono-code text-xs text-[var(--primary)]">
                      {step.num}
                    </span>
                    <span className="text-[var(--hairline-strong)]">|</span>
                    <span>{step.title}</span>
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[var(--text-main)] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                  )}
                </button>
                {isOpen ? (
                  <p className="px-5 pb-4 text-xs sm:text-sm text-[var(--text-body)] leading-relaxed">
                    {step.body}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   8. 01–06 Numbered Highlight Grid ("Why Verify With Us")
   ========================================================================== */
export function SixPointHighlightGrid({ store, bilingual = false }) {
  const cards = [
    {
      num: '01',
      title: bilingual ? 'सक्रिय ड्रग लाइसेंस' : 'Active Drug Licences',
      body: `Form 20 (${store.drugLicense?.form20}) & Form 21 (${store.drugLicense?.form21}) valid till ${formatValidityDate(store.drugLicense?.validUntil)}.`,
      highlight: true,
    },
    {
      num: '02',
      title: bilingual ? 'UPPC प्रमाणित फार्मासिस्ट' : 'UPPC Pharmacist Supervision',
      body: `${store.pharmacist?.name} oversees prescription authenticity and safe dispensing.`,
    },
    {
      num: '03',
      title: bilingual ? 'साप्ताहिक स्टॉक अपडेट' : 'Weekly Stock Updates',
      body: `Inventory verified on ${formatStockDate(store.lastStockUpdatedAt)} for reliable local availability.`,
    },
    {
      num: '04',
      title: bilingual ? 'पारदर्शी मूल्य जानकारी' : 'Compliant Rate Disclosure',
      body:
        store.storeType === 'hospital'
          ? 'Full PTR and PTC rate transparency for clinical and inpatient formulary.'
          : 'Clear availability and MRP disclosure strictly aligned with retail rules.',
    },
    {
      num: '05',
      title: bilingual ? 'सीधा फ़ोन व पता' : 'Direct Phone & Directions',
      body: `Call ${store.phone} before visiting ${store.locality}, ${store.city}.`,
    },
    {
      num: '06',
      title: bilingual ? '100% पारदर्शिता पोर्टल' : 'Zero Online Checkout',
      body: `Strictly compliant with UPFSDA Circular ${UPFSDA_CIRCULAR_ID} public disclosure norms.`,
    },
  ];

  return (
    <section
      aria-label="Six Key Compliance Highlights"
      className="rounded-3xl bg-[var(--bg-muted)] border border-[var(--hairline)] p-6 sm:p-10 space-y-10"
    >
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)] tracking-tight">
          {bilingual
            ? `${store.storeName} की प्रमुख विशेषताएँ`
            : `Why Patients Trust ${store.storeName}`}
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          {bilingual
            ? 'UPFSDA दिशानिर्देशों के अनुरूप पूर्ण पारदर्शिता और गुणवत्ता।'
            : 'Six transparent safeguards verified for patients, doctors, and inspecting officers.'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8 pt-2">
        {cards.map((c) => (
          <article
            key={c.num}
            className={`relative rounded-2xl p-6 pt-8 text-center border transition-shadow ${
              c.highlight
                ? 'bg-[var(--primary)] text-white border-[var(--primary)] shadow-sm'
                : 'bg-[var(--bg-surface)] text-[var(--text-body)] border-[var(--hairline)]'
            }`}
          >
            <span
              className={`absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono-code font-bold border ${
                c.highlight
                  ? 'bg-[var(--primary)] text-white border-white/40 ring-4 ring-[var(--bg-muted)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-main)] border-[var(--hairline-strong)]'
              }`}
            >
              {c.num}
            </span>

            <h3
              className={`text-sm font-bold ${
                c.highlight ? 'text-white' : 'text-[var(--text-main)]'
              }`}
            >
              {c.title}
            </h3>
            <p
              className={`text-xs mt-2 leading-relaxed ${
                c.highlight ? 'text-white/90' : 'text-[var(--text-muted)]'
              }`}
            >
              {c.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ==========================================================================
   9. Electric Primary CTA Banner (Exact Reference Heart/Cross Watermark)
   ========================================================================== */
export function PrimaryCtaBanner({ store, bilingual = false }) {
  return (
    <section
      aria-label="Contact Pharmacy"
      className="relative overflow-hidden rounded-3xl bg-[var(--primary)] text-white px-6 sm:px-10 py-8 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
    >
      <HeartPulse
        className="w-56 h-56 text-white/10 absolute -right-8 -bottom-10 pointer-events-none"
        strokeWidth={1.3}
        aria-hidden="true"
      />
      <div className="relative z-10 space-y-2 max-w-xl">
        <Quote className="w-6 h-6 text-white/60" aria-hidden="true" />
        <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
          {bilingual
            ? `${store.locality}, ${store.city} में सीधे संपर्क करें`
            : `Visit ${store.storeName} Today`}
        </h2>
        <p className="text-xs sm:text-sm text-white/85">
          {store.address} • {store.timings}
        </p>
      </div>

      <div className="relative z-10 flex flex-wrap gap-3 shrink-0">
        <a
          href={buildTelHref(store.phone)}
          className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-bold bg-white text-[var(--dark-band-bg)] hover:bg-[var(--primary-soft)] transition-colors shadow-xs"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>{store.phone}</span>
        </a>
        <a
          href={buildMapsUrl(store)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-xs sm:text-sm font-semibold border border-white/35 text-white hover:bg-white/15 transition-colors"
        >
          <span>{bilingual ? 'दिशा-निर्देश' : 'Directions'}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

/* ==========================================================================
   10. Frequently Asked Questions Accordion (Synced with AEO FAQPage Schema)
   ========================================================================== */
export function FaqAccordionSection({ store, stock = [], bilingual = false }) {
  const [openFaq, setOpenFaq] = useState(0);
  const formattedDate = formatStockDate(store.lastStockUpdatedAt);
  const formattedValidity = formatValidityDate(store.drugLicense?.validUntil);

  const faqs = [
    {
      q: bilingual
        ? `क्या ${store.storeName} (${store.locality}, ${store.city}) एक लाइसेंस प्राप्त फार्मेसी है?`
        : `Is ${store.storeName} in ${store.locality}, ${store.city} a licensed pharmacy?`,
      a: `Yes. ${store.storeName} holds verified UPFSDA Drug Licence Form 20 (${store.drugLicense?.form20}) and Form 21 (${store.drugLicense?.form21}) in the name of ${store.drugLicense?.holderName}, valid until ${formattedValidity}.`,
    },
    {
      q: bilingual
        ? `${store.storeName} के पंजीकृत फार्मासिस्ट कौन हैं?`
        : `Who is the registered pharmacist at ${store.storeName}?`,
      a: `The registered pharmacist on duty is ${store.pharmacist?.name} (UPPC Registration No: ${store.pharmacist?.uppcRegNo}).`,
    },
    {
      q: bilingual
        ? `दवाइयों का स्टॉक अंतिम बार कब अपडेट किया गया था?`
        : `When was ${store.storeName}'s medicine stock last updated?`,
      a: `The weekly medicine availability list (${stock.length} disclosed medicines) was last updated on ${formattedDate}.`,
    },
    {
      q: bilingual
        ? `क्या इस पोर्टल से दवाइयाँ ऑनलाइन खरीदी जा सकती हैं?`
        : `Can medicines be bought or delivered online through this page?`,
      a: `No. Under UPFSDA Circular ${UPFSDA_CIRCULAR_ID}, this website is strictly for public licence verification and weekly stock disclosure.`,
    },
  ];

  return (
    <section id="faq" aria-label="Frequently Asked Questions" className="scroll-mt-20 max-w-3xl mx-auto w-full space-y-6 py-4">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)] text-center tracking-tight">
        {bilingual ? 'अक्सर पूछे जाने वाले प्रश्न (FAQ)' : 'Frequently Asked Questions'}
      </h2>

      <div className="space-y-2.5">
        {faqs.map((faq, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div
              key={faq.q}
              className="rounded-xl bg-[var(--bg-muted)] border border-[var(--hairline)] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left text-xs sm:text-sm font-semibold text-[var(--text-main)]"
              >
                <span>{faq.q}</span>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 shrink-0 text-[var(--primary)]" />
                ) : (
                  <ChevronDown className="w-4 h-4 shrink-0 text-[var(--text-muted)]" />
                )}
              </button>
              {isOpen ? (
                <div className="px-5 pb-4 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {faq.a}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ==========================================================================
   11. Deep Navy 4-Column Structured Footer + Back To Top + UPFSDA Disclaimer
   ========================================================================== */
export function ReferenceFooter({ store, bilingual = false }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--dark-band-bg)] text-[var(--dark-band-text)] mt-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/15 text-xs">
          {/* Col 1: Brand & Contact */}
          <div className="space-y-3">
            <p className="font-extrabold text-base text-white tracking-tight">
              {store.storeName}
            </p>
            <p className="text-[var(--dark-band-muted)] leading-relaxed">
              {store.address}
            </p>
            <a
              href={buildTelHref(store.phone)}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:underline"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{store.phone}</span>
            </a>
          </div>

          {/* Col 2: Drug Licence Record */}
          <div className="space-y-2">
            <p className="font-bold text-[var(--accent-pill)] uppercase tracking-wider">
              {bilingual ? 'ड्रग लाइसेंस' : 'Drug Licences'}
            </p>
            <p className="font-mono-code text-[var(--dark-band-muted)]">
              Form 20: {store.drugLicense?.form20}
            </p>
            <p className="font-mono-code text-[var(--dark-band-muted)]">
              Form 21: {store.drugLicense?.form21}
            </p>
            <p className="text-[var(--dark-band-muted)]">
              Holder: {store.drugLicense?.holderName}
            </p>
            <p className="text-[var(--dark-band-muted)]">
              Valid: {formatValidityDate(store.drugLicense?.validUntil)}
            </p>
          </div>

          {/* Col 3: Pharmacist & Hours */}
          <div className="space-y-2">
            <p className="font-bold text-[var(--accent-pill)] uppercase tracking-wider">
              {bilingual ? 'पंजीकृत फार्मासिस्ट' : 'Pharmacist & Hours'}
            </p>
            <p className="text-white font-semibold">{store.pharmacist?.name}</p>
            <p className="font-mono-code text-[var(--dark-band-muted)]">
              UPPC: {store.pharmacist?.uppcRegNo}
            </p>
            <p className="text-[var(--dark-band-muted)]">{store.timings}</p>
          </div>

          {/* Col 4: Navigation & Back to Top */}
          <div className="space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <p className="font-bold text-[var(--accent-pill)] uppercase tracking-wider">
                {bilingual ? 'त्वरित लिंक' : 'Quick Links'}
              </p>
              <div className="flex flex-col gap-1 text-[var(--dark-band-muted)]">
                <a href="#licences" className="hover:text-white">Licence Verification</a>
                <a href="#pharmacist" className="hover:text-white">Pharmacist Details</a>
                <a href="#stock" className="hover:text-white">Weekly Medicine Stock</a>
                <a href="#faq" className="hover:text-white">FAQ</a>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] transition-colors"
              >
                <span>Back To Top</span>
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <LegalDisclaimerNotice bilingual={bilingual} inverted />
      </div>
    </footer>
  );
}
