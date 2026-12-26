import React, { useState } from 'react';

/**
 * Renders the pharmacy storefront / premises photograph with clean architectural framing
 * and a refined typographic plate fallback if the image is unavailable.
 */
export default function StorePhoto({
  store,
  className = 'w-full aspect-[16/9]',
  priority = false,
  alt,
}) {
  const [hasError, setHasError] = useState(false);
  const src = store?.storeImageUrl || store?.storePhotoUrl || store?.storeImage;
  const showFallback = !src || hasError;

  const imageAlt =
    alt ||
    `${store?.storeName || 'Licensed Pharmacy'} storefront in ${store?.locality || ''}, ${
      store?.city || ''
    }`;

  return (
    <div
      data-entity="store-photo"
      className={`relative overflow-hidden bg-[var(--bg-muted)] border border-[var(--hairline)] ${className}`}
    >
      {showFallback ? (
        <div
          className="w-full h-full flex flex-col justify-between p-5 sm:p-8 bg-gradient-to-br from-[var(--bg-muted)] via-[var(--bg-surface)] to-[var(--primary-soft)] text-[var(--text-main)]"
          role="img"
          aria-label={imageAlt}
        >
          <div className="flex items-center justify-between text-[10px] font-mono-code uppercase tracking-[0.2em] text-[var(--text-muted)]">
            <span>Licensed Premises</span>
            <span>{store?.drugLicense?.form20 || 'UPFSDA'}</span>
          </div>
          <div className="space-y-1">
            <p className="font-editorial text-2xl sm:text-3xl text-[var(--text-main)] leading-tight">
              {store?.storeName}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              {store?.locality}, {store?.city}
            </p>
          </div>
        </div>
      ) : (
        <img
          src={src}
          alt={imageAlt}
          data-field="store-image"
          onError={() => setHasError(true)}
          loading={priority ? 'eager' : 'lazy'}
          fetchpriority={priority ? 'high' : 'auto'}
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
      )}
    </div>
  );
}
