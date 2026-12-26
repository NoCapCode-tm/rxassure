import React from 'react';
import { Clock, ShieldCheck, FileCheck2 } from 'lucide-react';
import { formatStockDate } from '../utils/formatters';
import {
  LEGAL_DISCLAIMER_TEXT,
  LEGAL_DISCLAIMER_HINDI,
  UPFSDA_CIRCULAR_ID,
} from '../config/api';

export function VerifiedLicensePill({ label = 'UPFSDA Verified', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold bg-[var(--badge-bg)] text-[var(--badge-text)] border border-[var(--border-strong)] ${className}`}
    >
      <ShieldCheck className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function StockUpdatedBadge({ lastStockUpdatedAt, bilingual = false, className = '' }) {
  const formatted = formatStockDate(lastStockUpdatedAt);

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold bg-[var(--badge-bg)] text-[var(--badge-text)] border border-[var(--border-strong)] ${className}`}
      aria-label={`Stock Last Updated: ${formatted}`}
    >
      <Clock className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" aria-hidden="true" />
      <span>
        {bilingual ? 'स्टॉक अद्यतन / ' : ''}
        Stock Last Updated:{' '}
        <strong className="font-semibold tabular-nums">{formatted}</strong>
      </span>
    </div>
  );
}

export function CircularBadge({ className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-mono-code font-medium text-[var(--text-muted)] ${className}`}
    >
      <FileCheck2 className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" aria-hidden="true" />
      <span>UPFSDA {UPFSDA_CIRCULAR_ID}</span>
    </span>
  );
}

export function LegalDisclaimerNotice({ bilingual = false, inverted = false, className = '' }) {
  return (
    <div
      data-entity="legal-disclaimer"
      className={`text-xs leading-relaxed ${
        inverted ? 'text-[var(--dark-band-muted)]' : 'text-[var(--text-muted)]'
      } ${className}`}
    >
      <p>{LEGAL_DISCLAIMER_TEXT}</p>
      {bilingual ? (
        <p className="mt-1.5 font-bilingual opacity-90">{LEGAL_DISCLAIMER_HINDI}</p>
      ) : null}
    </div>
  );
}
