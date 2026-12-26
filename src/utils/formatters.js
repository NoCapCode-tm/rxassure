/**
 * Format ISO timestamp into human-readable Indian Standard Time display.
 * e.g. "25 Dec 2026, 10:30 AM IST"
 */
export function formatStockDate(isoString, locale = 'en-IN') {
  if (!isoString) return 'Pending Verification';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;

  try {
    const formatted = new Intl.DateTimeFormat(locale, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    }).format(date);
    return `${formatted} IST`;
  } catch {
    return date.toDateString();
  }
}

/**
 * Format licence validity date cleanly (e.g. "31 Mar 2029").
 */
export function formatValidityDate(dateString) {
  if (!dateString) return 'Active';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;

  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

/**
 * Format INR currency values consistently using tabular numerals.
 */
export function formatINR(value) {
  if (value === null || value === undefined || value === '') return '—';
  const num = Number(value);
  if (Number.isNaN(num)) return '—';
  return `₹${num.toFixed(2)}`;
}

/**
 * Build Google Maps search URI for pharmacy directions.
 */
export function buildMapsUrl(store) {
  const query = encodeURIComponent(
    `${store.storeName}, ${store.address}`
  );
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

/**
 * Clean tel: href preserving country code & digits.
 */
export function buildTelHref(phone) {
  if (!phone) return '#';
  const cleaned = String(phone).replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

/**
 * Extract initials for pharmacist fallback avatar.
 */
export function getInitials(fullName) {
  if (!fullName) return 'RP';
  const clean = fullName
    .replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.)\s+/i, '')
    .split(',')[0]
    .trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'RP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Strictly enforce UPFSDA Retail vs Hospital compliance on stock rows:
 * Retail storefronts MUST NEVER receive or expose PTR / wholesale pricing.
 */
export function sanitizeStoreForCompliance(rawStore) {
  if (!rawStore) return null;

  const isHospital = rawStore.storeType === 'hospital';
  const sanitizedStock = (rawStore.stock || []).map((item, idx) => {
    const base = {
      id: item.id || `med-${idx + 1}`,
      brandName: item.brandName || item.medicineName || 'Unnamed Medicine',
      genericName: item.genericName || item.saltName || 'Generic Composition',
      manufacturer: item.manufacturer || 'Licensed Manufacturer',
      category: item.category || 'General Medicine',
      isGeneric: Boolean(item.isGeneric),
      packSize: item.packSize || '1 Strip / Unit',
      availability: item.availability || 'In Stock',
    };

    if (isHospital) {
      return {
        ...base,
        ptr: item.ptr ?? null,
        ptc: item.ptc ?? item.mrp ?? null,
      };
    }

    // Retail: ONLY optional MRP; explicitly omit PTR/wholesale fields
    return {
      ...base,
      mrp: item.mrp ?? null,
    };
  });

  return {
    ...rawStore,
    storeImageUrl:
      rawStore.storeImageUrl || rawStore.storePhotoUrl || rawStore.storeImage || '',
    stock: sanitizedStock,
  };
}
