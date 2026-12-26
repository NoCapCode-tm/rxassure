import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FileQuestion, ArrowLeft, ShieldCheck } from 'lucide-react';
import { LegalDisclaimerNotice } from '../components/ComplianceBadges';

/**
 * Clean 404 Store-Not-Found fallback.
 */
export default function NotFound({ city, storeSlug }) {
  return (
    <div
      data-theme="clinical-emerald"
      className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-body)]"
    >
      <Helmet>
        <title>Pharmacy Storefront Not Found | RxAssure UPFSDA Portal</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <header className="bg-[var(--bg-surface)] border-b border-[var(--border)] py-4">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-bold text-[var(--text-main)] text-sm sm:text-base"
          >
            <ShieldCheck className="w-5 h-5 text-[var(--primary)]" aria-hidden="true" />
            <span>RxAssure UPFSDA Portal</span>
          </Link>
          <span className="text-xs font-mono-code text-[var(--text-muted)]">
            up.rxassure.store
          </span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-strong)] p-8 sm:p-10 text-center shadow-xs space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)] flex items-center justify-center mx-auto">
            <FileQuestion className="w-7 h-7" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-mono-code font-bold uppercase tracking-widest text-[var(--primary)]">
              404 — Storefront Not Found
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)]">
              Pharmacy Record Unavailable
            </h1>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              {city && storeSlug ? (
                <>
                  No verified pharmacy profile was found at{' '}
                  <code className="font-mono-code text-xs px-1.5 py-0.5 rounded bg-[var(--bg-muted)] text-[var(--text-main)]">
                    /{city}/{storeSlug}
                  </code>
                  . Verify the URL from your RxAssure registration card or browse active Agra storefronts below.
                </>
              ) : (
                'The requested pharmacy disclosure page does not exist or has been relocated.'
              )}
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold bg-[var(--primary)] text-[var(--ink-on-primary)] hover:bg-[var(--primary-hover)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Portal Directory</span>
            </Link>
            <Link
              to="/agra/sharma-medical-sanjay-place"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[var(--primary-soft)] transition-colors"
            >
              View Sample Store
            </Link>
          </div>
        </div>
      </main>

      <footer className="bg-[var(--bg-surface)] border-t border-[var(--border)] py-6">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <LegalDisclaimerNotice />
        </div>
      </footer>
    </div>
  );
}
