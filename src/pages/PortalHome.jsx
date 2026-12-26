import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ShieldCheck,
  Building2,
  Store,
  ArrowUpRight,
  Palette,
  LayoutTemplate,
  CheckCircle2,
} from 'lucide-react';
import {
  MOCK_STORES,
  VALID_TEMPLATES,
  VALID_THEMES,
  UPFSDA_CIRCULAR_ID,
} from '../config/api';
import StorePhoto from '../components/StorePhoto';
import PharmacistPhoto from '../components/PharmacistPhoto';
import { LegalDisclaimerNotice } from '../components/ComplianceBadges';

/**
 * Public Landing Hub (/) for up.rxassure.store
 * Provides direct canonical links to registered Agra pharmacies + interactive 6x5 Template/Theme preview builder.
 */
export default function PortalHome() {
  const stores = Object.values(MOCK_STORES);
  const [selectedStoreKey, setSelectedStoreKey] = useState(
    'agra/sharma-medical-sanjay-place'
  );
  const [selectedTemplate, setSelectedTemplate] = useState('classic-medical');
  const [selectedTheme, setSelectedTheme] = useState('sapphire-pharmacy');

  const previewUrl = `/${selectedStoreKey}?template=${selectedTemplate}&theme=${selectedTheme}`;

  return (
    <div
      data-theme={selectedTheme}
      className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-body)] transition-colors duration-200"
    >
      <Helmet>
        <title>RxAssure Public Storefront — UPFSDA Pharmacy Portal (up.rxassure.store)</title>
        <meta
          name="description"
          content="Public Transparency Portal under UPFSDA Circular FSDA/OC/2026-27/3208. Browse verified Uttar Pradesh pharmacies, Drug Licences, Registered Pharmacists, and weekly stock disclosures."
        />
        <link rel="canonical" href="https://up.rxassure.store/" />
      </Helmet>

      {/* Top Header */}
      <header className="bg-[var(--dark-band-bg)] text-[var(--dark-band-text)] border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/15">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-white text-[var(--dark-band-bg)] flex items-center justify-center font-extrabold text-xs">
                Rx
              </span>
              <span className="font-bold tracking-tight text-white">
                RxAssure • up.rxassure.store
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono-code bg-white/10 text-white border border-white/20">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              UPFSDA Circular {UPFSDA_CIRCULAR_ID}
            </span>
          </div>

          <div className="max-w-3xl space-y-3">
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.06]">
              UPFSDA Public Pharmacy Transparency Portal
            </h1>
            <p className="text-sm sm:text-base text-[var(--dark-band-muted)] leading-relaxed">
              Multi-tenant storefront rendering verified Drug Licences (Form 20/21), Registered UPPC Pharmacists, Storefront photography, and weekly disclosed medicine stock across 5 layout templates and 6 psychology-backed pharmacy themes.
            </p>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-12">
        {/* Canonical Live Sample Pharmacies */}
        <section aria-label="Verified Sample Pharmacies" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-main)]">
                Verified Agra Storefronts (Canonical MongoDB Configurations)
              </h2>
              <p className="text-sm text-[var(--text-muted)]">
                Open either canonical URL directly to view its exact saved templateId and colorTheme.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stores.map((s) => {
              const isHosp = s.storeType === 'hospital';
              const path = `/${s.citySlug}/${s.storeSlug}`;
              return (
                <article
                  key={s.storeId}
                  className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--hairline-strong)] overflow-hidden flex flex-col justify-between shadow-xs"
                >
                  <StorePhoto
                    store={s}
                    className="w-full h-44 sm:h-52 border-0 border-b border-[var(--hairline)]"
                  />
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold bg-[var(--badge-bg)] text-[var(--badge-text)]">
                          {isHosp ? (
                            <Building2 className="w-3.5 h-3.5 text-[var(--primary)]" aria-hidden="true" />
                          ) : (
                            <Store className="w-3.5 h-3.5 text-[var(--primary)]" aria-hidden="true" />
                          )}
                          {isHosp ? 'Hospital Formulary (PTR + PTC)' : 'Retail Pharmacy (No PTR)'}
                        </span>
                        <span className="text-xs font-mono-code text-[var(--text-muted)]">
                          {s.templateId} • {s.colorTheme}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-[var(--text-main)]">
                        {s.storeName}
                      </h3>
                      <p className="text-sm text-[var(--text-muted)]">{s.address}</p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                        <div className="rounded-xl bg-[var(--bg-muted)] p-3 min-w-0">
                          <span className="text-[var(--text-muted)] block">Drug Licence</span>
                          <span className="font-mono-code font-bold text-[var(--text-main)] break-all">
                            {s.drugLicense.form20}
                          </span>
                        </div>
                        <div className="rounded-xl bg-[var(--bg-muted)] p-3 min-w-0 flex items-center gap-2.5">
                          <PharmacistPhoto
                            photoUrl={s.pharmacist.photoUrl}
                            name={s.pharmacist.name}
                            uppcRegNo={s.pharmacist.uppcRegNo}
                            className="w-10 h-10 rounded-lg"
                          />
                          <div className="min-w-0">
                            <span className="text-[var(--text-muted)] block">Pharmacist</span>
                            <span className="font-bold text-[var(--text-main)] break-words">
                              {s.pharmacist.name}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Link
                      to={path}
                      className="inline-flex items-center justify-between rounded-xl px-5 py-3 text-sm font-bold bg-[var(--primary)] text-[var(--ink-on-primary)] hover:bg-[var(--primary-hover)] transition-colors"
                    >
                      <span className="font-mono-code truncate">{path}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Interactive 6 Templates x 5 Themes Explorer */}
        <section
          aria-label="Template and Theme Explorer"
          className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-strong)] p-6 sm:p-8 shadow-xs space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[var(--border)]">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-main)]">
                Dynamic 5 × 6 Template &amp; Theme Explorer
              </h2>
              <p className="text-sm text-[var(--text-muted)] mt-1">
                Preview any of the 30 layout and psychology-backed color combinations on Retail or Hospital data.
              </p>
            </div>
            <Link
              to={previewUrl}
              className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold bg-[var(--primary)] text-[var(--ink-on-primary)] hover:bg-[var(--primary-hover)] transition-colors shrink-0"
            >
              <span>Launch Preview</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Step 1: Store Type */}
            <div className="lg:col-span-3 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                1. Store Data Profile
              </p>
              <div className="space-y-2.5">
                {stores.map((s) => {
                  const key = `${s.citySlug}/${s.storeSlug}`;
                  const active = selectedStoreKey === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedStoreKey(key)}
                      className={`w-full text-left rounded-2xl p-4 border transition-colors ${
                        active
                          ? 'bg-[var(--primary-soft)] border-[var(--primary)] text-[var(--text-main)]'
                          : 'bg-[var(--bg-page)] border-[var(--border)] text-[var(--text-body)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold uppercase">
                          {s.storeType}
                        </span>
                        {active ? (
                          <CheckCircle2 className="w-4 h-4 text-[var(--primary)]" aria-hidden="true" />
                        ) : null}
                      </div>
                      <p className="text-sm font-bold mt-1">{s.storeName}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: 5 Templates */}
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)] flex items-center gap-1.5">
                <LayoutTemplate className="w-3.5 h-3.5" aria-hidden="true" />
                <span>2. Layout Template (5)</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {VALID_TEMPLATES.map((tpl) => {
                  const active = selectedTemplate === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setSelectedTemplate(tpl.id)}
                      className={`text-left rounded-2xl p-3.5 border transition-colors ${
                        active
                          ? 'bg-[var(--primary-soft)] border-[var(--primary)] text-[var(--text-main)]'
                          : 'bg-[var(--bg-page)] border-[var(--border)] text-[var(--text-body)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <p className="text-sm font-bold">{tpl.name}</p>
                      <p className="text-[11px] text-[var(--text-muted)] mt-1 leading-snug">
                        {tpl.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: 6 Psychology-Backed Themes */}
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)] flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5" aria-hidden="true" />
                <span>3. Psychology Theme (6)</span>
              </p>
              <div className="space-y-2">
                {VALID_THEMES.map((th) => {
                  const active = selectedTheme === th.id;
                  return (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() => setSelectedTheme(th.id)}
                      className={`w-full text-left rounded-2xl p-3 border flex items-center gap-3 transition-colors ${
                        active
                          ? 'bg-[var(--primary-soft)] border-[var(--primary)] text-[var(--text-main)]'
                          : 'bg-[var(--bg-page)] border-[var(--border)] text-[var(--text-body)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <span
                        className="w-7 h-7 rounded-full shrink-0 border border-black/10"
                        style={{ backgroundColor: th.primary }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold leading-tight">{th.name}</p>
                        <p className="text-[11px] text-[var(--text-muted)] truncate">
                          {th.psychology}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[var(--bg-surface)] border-t border-[var(--border)] py-6">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <LegalDisclaimerNotice />
        </div>
      </footer>
    </div>
  );
}
