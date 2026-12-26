import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { fetchStoreData, VALID_TEMPLATES, VALID_THEMES } from '../config/api';
import SeoEngine from '../components/SeoEngine';
import NotFound from './NotFound';

// Lazy-load each of the 5 template chunks so only the active store's template JS is downloaded
const TEMPLATE_COMPONENTS = {
  'classic-medical': lazy(() => import('../templates/ClassicMedical')),
  'hospital-clinical': lazy(() => import('../templates/HospitalClinical')),
  'modern-trust': lazy(() => import('../templates/ModernTrust')),
  'compact-ledger': lazy(() => import('../templates/CompactLedger')),
  'hindi-bilingual': lazy(() => import('../templates/HindiBilingual')),
};

const VALID_TEMPLATE_IDS = new Set(VALID_TEMPLATES.map((t) => t.id));
const VALID_THEME_IDS = new Set(VALID_THEMES.map((t) => t.id));

function StorefrontSkeleton({ themeId = 'clinical-emerald' }) {
  return (
    <div
      data-theme={themeId}
      className="min-h-screen bg-[var(--bg-page)] text-[var(--text-body)]"
      role="status"
      aria-live="polite"
      aria-label="Loading pharmacy compliance storefront"
    >
      <div className="bg-[var(--bg-surface)] border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-4">
          <div className="h-5 w-44 rounded-full bg-[var(--primary-soft)] animate-pulse" />
          <div className="h-10 w-3/4 max-w-xl rounded-xl bg-[var(--bg-muted)] animate-pulse" />
          <div className="h-4 w-2/3 max-w-lg rounded-lg bg-[var(--bg-muted)] animate-pulse" />
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 h-72 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] animate-pulse" />
        <div className="lg:col-span-8 h-96 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] animate-pulse" />
      </div>
    </div>
  );
}

/**
 * Dynamic Storefront Loader for /:city/:storeSlug.
 * Fetches store profile + medicine stock and resolves exact templateId & colorTheme.
 */
export default function StorefrontPage() {
  const { city, storeSlug } = useParams();
  const [searchParams] = useSearchParams();

  const [store, setStore] = useState(null);
  const [status, setStatus] = useState('loading'); // 'loading' | 'ready' | 'not-found' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setErrorMessage('');

    fetchStoreData(city, storeSlug, { signal: controller.signal })
      .then((data) => {
        setStore(data);
        setStatus('ready');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        if (err.status === 404) {
          setStatus('not-found');
        } else {
          setErrorMessage(err.message || 'Unable to load pharmacy data.');
          setStatus('error');
        }
      });

    return () => controller.abort();
  }, [city, storeSlug]);

  // Allow explicit preview query overrides (?template=...&theme=...) when testing from Portal Home;
  // otherwise use exact templateId and colorTheme returned by API/MongoDB.
  const queryTemplate = searchParams.get('template');
  const queryTheme = searchParams.get('theme');

  const resolvedTemplateId = useMemo(() => {
    if (queryTemplate && VALID_TEMPLATE_IDS.has(queryTemplate)) {
      return queryTemplate;
    }
    if (store?.templateId && VALID_TEMPLATE_IDS.has(store.templateId)) {
      return store.templateId;
    }
    return 'classic-medical';
  }, [queryTemplate, store]);

  const resolvedThemeId = useMemo(() => {
    if (queryTheme && VALID_THEME_IDS.has(queryTheme)) {
      return queryTheme;
    }
    if (store?.colorTheme && VALID_THEME_IDS.has(store.colorTheme)) {
      return store.colorTheme;
    }
    return 'sapphire-pharmacy';
  }, [queryTheme, store]);

  if (status === 'loading') {
    return <StorefrontSkeleton themeId={resolvedThemeId} />;
  }

  if (status === 'not-found') {
    return <NotFound city={city} storeSlug={storeSlug} />;
  }

  if (status === 'error' || !store) {
    return (
      <div
        data-theme={resolvedThemeId}
        className="min-h-screen flex items-center justify-center bg-[var(--bg-page)] px-4"
      >
        <div className="max-w-md w-full rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] p-8 text-center space-y-4">
          <h1 className="text-xl font-bold text-[var(--text-main)]">
            Temporarily Unable to Load Storefront
          </h1>
          <p className="text-sm text-[var(--text-muted)]">
            {errorMessage || 'Please check your connection and try again.'}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-semibold bg-[var(--primary)] text-[var(--ink-on-primary)] hover:bg-[var(--primary-hover)] transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const effectiveStore = {
    ...store,
    templateId: resolvedTemplateId,
    colorTheme: resolvedThemeId,
  };

  const ActiveTemplate =
    TEMPLATE_COMPONENTS[resolvedTemplateId] || TEMPLATE_COMPONENTS['classic-medical'];

  return (
    <div
      data-theme={resolvedThemeId}
      data-entity="pharmacy-storefront"
      data-store-id={effectiveStore.storeId}
      data-store-type={effectiveStore.storeType}
      data-template-id={resolvedTemplateId}
      data-circular="FSDA/OC/2026-27/3208"
      className="min-h-screen bg-[var(--bg-page)]"
    >
      <SeoEngine store={effectiveStore} stock={effectiveStore.stock || []} />
      <Suspense fallback={<StorefrontSkeleton themeId={resolvedThemeId} />}>
        <ActiveTemplate store={effectiveStore} stock={effectiveStore.stock || []} />
      </Suspense>
    </div>
  );
}
