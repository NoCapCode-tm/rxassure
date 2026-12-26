import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { getInitials } from '../utils/formatters';

/**
 * Renders Registered Pharmacist photograph cleanly with editorial framing
 * and a typographic monogram plate fallback if photoUrl fails or is omitted.
 */
export default function PharmacistPhoto({
  photoUrl,
  name,
  uppcRegNo,
  className = 'w-24 h-28 rounded-xl',
  badge = false,
}) {
  const [hasError, setHasError] = useState(false);
  const showFallback = !photoUrl || hasError;
  const initials = getInitials(name);

  return (
    <div
      className={`relative overflow-hidden shrink-0 border border-[var(--hairline-strong)] bg-[var(--bg-muted)] ${className}`}
    >
      {showFallback ? (
        <div
          className="w-full h-full flex flex-col items-center justify-center bg-[var(--dark-band-bg)] text-white select-none p-2"
          role="img"
          aria-label={`Registered Pharmacist ${name || ''}`}
        >
          <span className="font-editorial text-2xl sm:text-3xl tracking-tight">
            {initials}
          </span>
          {uppcRegNo ? (
            <span className="mt-1 text-[10px] font-mono-code opacity-80 text-center leading-tight">
              {uppcRegNo}
            </span>
          ) : null}
        </div>
      ) : (
        <img
          src={photoUrl}
          alt={`Registered Pharmacist ${name || 'on duty'}`}
          data-field="pharmacist-photo"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-top"
          loading="eager"
          decoding="async"
        />
      )}
      {badge ? (
        <span
          className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-mono-code font-semibold bg-[var(--bg-surface)]/95 text-[var(--text-main)] border border-[var(--hairline-strong)] shadow-xs"
          title="UPPC Verified Pharmacist"
        >
          <ShieldCheck className="w-3 h-3 text-[var(--primary)]" aria-hidden="true" />
          UPPC
        </span>
      ) : null}
    </div>
  );
}
