import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  LayoutTemplate,
  Palette,
  RefreshCw,
  Store,
} from 'lucide-react';
import LandingSeo from '../components/LandingSeo';
import LandingNavbar from '../components/landing/LandingNavbar';
import LandingFooter from '../components/landing/LandingFooter';
import StorePhoto from '../components/StorePhoto';
import PharmacistPhoto from '../components/PharmacistPhoto';
import {
  fetchPublicStores,
  VALID_TEMPLATES,
  VALID_THEMES,
} from '../config/api';

/**
 * Designs Explorer & Verified UPFSDA Storefronts Directory (/designs)
 */
export default function DesignsExplorerPage() {
  const [stores, setStores] = useState([]);
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [selectedStoreKey, setSelectedStoreKey] = useState('agra/demo-sharma-medical');
  const [selectedTemplate, setSelectedTemplate] = useState('classic-medical');
  const [selectedTheme, setSelectedTheme] = useState('sapphire-pharmacy');

  const loadDirectory = React.useCallback((signal) => {
    setStatus('loading');
    setErrorMessage('');
    fetchPublicStores({ signal })
      .then((list) => {
        setStores(list);
        if (list.length > 0) {
          const firstKey = `${list[0].citySlug}/${list[0].storeSlug}`;
          setSelectedStoreKey((prev) =>
            list.some((s) => `${s.citySlug}/${s.storeSlug}` === prev)
              ? prev
              : firstKey,
          );
        }
        setStatus('ready');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setErrorMessage(err.message || 'Unable to load pharmacy directory.');
        setStatus('error');
      });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadDirectory(controller.signal);
    return () => controller.abort();
  }, [loadDirectory]);

  const previewUrl = `/${selectedStoreKey}?template=${selectedTemplate}&theme=${selectedTheme}`;

  return (
    <div
      data-theme={selectedTheme}
      className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-body)]"
    >
      <LandingSeo
        pageType="directory"
        path="/designs"
        title="Pharmacy Website Designs & Verified UPFSDA Storefronts | RxAssure"
        description="Explore 5 responsive UPFSDA pharmacy website templates × 6 psychology-backed color themes and browse live verified retail & hospital storefronts."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Designs & Storefronts', path: '/designs' },
        ]}
      />
      <LandingNavbar />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-12">
        <section className="space-y-2" data-speakable="summary">
          <p className="text-xs font-mono-code font-bold uppercase tracking-wider text-[var(--primary)]">
            5 Templates × 6 Psychology Themes = 30 Looks
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-main)]">
            Explore Pharmacy Website Designs &amp; Live Storefronts
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-2xl">
            Preview any template and theme combination on live retail and hospital pharmacy data, then request your personalized draft on the home page.
          </p>
        </section>

        {/* Interactive 5 Templates x 6 Themes Explorer */}
        <section
          aria-label="Template and Theme Explorer"
          className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--hairline-strong)] p-6 sm:p-8 shadow-xs space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[var(--hairline)]">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-main)]">
                Interactive 5 × 6 Template &amp; Theme Builder
              </h2>
              <p className="text-sm text-[var(--text-muted)] mt-1">
                Pick a store type, layout template, and theme palette to launch a live preview.
              </p>
            </div>
            <Link
              to={previewUrl}
              className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold bg-[var(--primary)] text-[var(--ink-on-primary)] hover:bg-[var(--primary-hover)] transition-colors shrink-0"
            >
              <span>Launch Live Preview</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                1. Store Data Profile
              </p>
              <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                {stores.length === 0 ? (
                  <p className="text-xs text-[var(--text-muted)]">
                    Loading live stores...
                  </p>
                ) : (
                  stores.map((s) => {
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
                            : 'bg-[var(--bg-page)] border-[var(--hairline)] text-[var(--text-body)]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold uppercase">{s.storeType}</span>
                          {active ? (
                            <CheckCircle2 className="w-4 h-4 text-[var(--primary)]" />
                          ) : null}
                        </div>
                        <p className="text-sm font-bold mt-1">{s.storeName}</p>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)] flex items-center gap-1.5">
                <LayoutTemplate className="w-3.5 h-3.5" />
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
                          : 'bg-[var(--bg-page)] border-[var(--hairline)] text-[var(--text-body)]'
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

            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)] flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5" />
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
                          : 'bg-[var(--bg-page)] border-[var(--hairline)] text-[var(--text-body)]'
                      }`}
                    >
                      <span
                        className="w-7 h-7 rounded-full shrink-0 border border-black/10"
                        style={{ backgroundColor: th.primary }}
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

        {/* Live Directory Cards */}
        <section aria-label="Verified Pharmacies Directory" className="space-y-5">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-main)]">
            Live Verified UPFSDA Storefronts
          </h2>

          {status === 'loading' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2].map((n) => (
                <div
                  key={n}
                  className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--hairline)] h-72 animate-pulse"
                />
              ))}
            </div>
          ) : status === 'error' ? (
            <div className="rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg-surface)] p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[var(--text-main)]">
                  Unable to reach the RxAssure directory API
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-1">{errorMessage}</p>
              </div>
              <button
                type="button"
                onClick={() => loadDirectory()}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold bg-[var(--primary)] text-white"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {stores.map((s) => {
                const isHosp = s.storeType === 'hospital';
                const path = `/${s.citySlug}/${s.storeSlug}`;
                return (
                  <article
                    key={s.storeId || path}
                    className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--hairline-strong)] overflow-hidden flex flex-col justify-between shadow-xs"
                  >
                    <StorePhoto
                      store={s}
                      className="w-full h-44 sm:h-52 border-0 border-b border-[var(--hairline)]"
                    />
                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold bg-[var(--badge-bg)] text-[var(--badge-text)]">
                            {isHosp ? (
                              <Building2 className="w-3.5 h-3.5 text-[var(--primary)]" />
                            ) : (
                              <Store className="w-3.5 h-3.5 text-[var(--primary)]" />
                            )}
                            {isHosp ? 'Hospital Formulary (PTR + PTC)' : 'Retail Pharmacy'}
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
                              {s.drugLicense?.form20 || s.drugLicenseNumber}
                            </span>
                          </div>
                          <div className="rounded-xl bg-[var(--bg-muted)] p-3 min-w-0 flex items-center gap-2.5">
                            <PharmacistPhoto
                              photoUrl={s.pharmacist?.photoUrl}
                              name={s.pharmacist?.name}
                              uppcRegNo={s.pharmacist?.uppcRegNo}
                              className="w-10 h-10 rounded-lg"
                            />
                            <div className="min-w-0">
                              <span className="text-[var(--text-muted)] block">Pharmacist</span>
                              <span className="font-bold text-[var(--text-main)] break-words">
                                {s.pharmacist?.name}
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
                        <ArrowUpRight className="w-4 h-4 shrink-0" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
