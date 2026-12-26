import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { formatINR } from '../utils/formatters';
import { StockUpdatedBadge } from './ComplianceBadges';

const AVAILABILITY_STYLES = {
  'In Stock': {
    bg: 'var(--status-in-bg)',
    text: 'var(--status-in-text)',
    hi: 'उपलब्ध',
    Icon: CheckCircle2,
  },
  'Limited Stock': {
    bg: 'var(--status-low-bg)',
    text: 'var(--status-low-text)',
    hi: 'सीमित स्टॉक',
    Icon: AlertTriangle,
  },
  'Out of Stock': {
    bg: 'var(--status-out-bg)',
    text: 'var(--status-out-text)',
    hi: 'उपलब्ध नहीं',
    Icon: XCircle,
  },
};

function AvailabilityPill({ status, bilingual = false }) {
  const cfg = AVAILABILITY_STYLES[status] || AVAILABILITY_STYLES['In Stock'];
  const Icon = cfg.Icon;

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap"
      style={{ backgroundColor: cfg.bg, color: cfg.text }}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{bilingual ? `${status} (${cfg.hi})` : status}</span>
    </span>
  );
}

/**
 * Reusable UPFSDA-compliant searchable medicine stock component.
 * Strictly enforces conditional pricing columns:
 *  - Retail: Medicine Name | Brand / Manufacturer | Availability Status | MRP (NEVER PTR)
 *  - Hospital: Brand Name | Generic / Salt Name | Manufacturer | PTR | PTC
 */
export default function StockTable({
  store,
  stock = [],
  variant = 'table', // 'table' | 'cards-responsive' | 'compact'
  bilingual = false,
  showTypeFilters = false,
  showCategoryFilters = false,
  enableShortcut = false,
  title,
}) {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all'); // 'all' | 'generic' | 'branded'
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [availabilityOnly, setAvailabilityOnly] = useState(false);
  const inputRef = useRef(null);

  const isHospital = store?.storeType === 'hospital';

  useEffect(() => {
    if (!enableShortcut) return;
    const handleKeyDown = (e) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enableShortcut]);

  const categories = useMemo(() => {
    const set = new Set(stock.map((item) => item.category).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [stock]);

  const filteredStock = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stock.filter((item) => {
      if (typeFilter === 'generic' && !item.isGeneric) return false;
      if (typeFilter === 'branded' && item.isGeneric) return false;
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
      if (availabilityOnly && item.availability === 'Out of Stock') return false;

      if (!q) return true;
      return (
        item.brandName.toLowerCase().includes(q) ||
        item.genericName.toLowerCase().includes(q) ||
        item.manufacturer.toLowerCase().includes(q) ||
        (item.category && item.category.toLowerCase().includes(q))
      );
    });
  }, [stock, query, typeFilter, categoryFilter, availabilityOnly]);

  const isCompact = variant === 'compact';
  const isCardsResponsive = variant === 'cards-responsive';

  const searchPlaceholder = bilingual
    ? 'Search medicine by brand or generic name... / ब्रांड या जेनेरिक नाम से दवाई खोजें...'
    : 'Search medicine by brand or generic name...';

  const headingTitle =
    title ||
    (bilingual
      ? 'उपलब्ध दवाइयों का स्टॉक / Disclosed Medicine Stock'
      : isHospital
      ? 'Disclosed Hospital Formulary & Stock (PTR / PTC)'
      : 'Disclosed Weekly Medicine Stock');

  return (
    <section
      aria-label="Weekly Disclosed Medicine Stock"
      data-entity="medicine-stock"
      data-stock-updated={store?.lastStockUpdatedAt || ''}
      data-stock-count={stock.length}
      className="w-full"
    >
      {/* Top Toolbar */}
      <div
        className={`flex flex-col gap-3 ${
          isCompact ? 'pb-3 border-b border-[var(--hairline-strong)]' : 'mb-5'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              className={`font-bold text-[var(--text-main)] ${
                isCompact ? 'text-base tracking-tight' : 'text-lg sm:text-xl'
              }`}
            >
              {headingTitle}
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5 tabular-nums">
              {bilingual
                ? `कुल ${stock.length} दवाइयों में से ${filteredStock.length} प्रदर्शित • `
                : ''}
              Showing {filteredStock.length} of {stock.length} disclosed medicines
              {isHospital ? ' • Hospital PTR & PTC Disclosure' : ' • Retail Availability Disclosure'}
            </p>
          </div>
          <StockUpdatedBadge
            lastStockUpdatedAt={store?.lastStockUpdatedAt}
            bilingual={bilingual}
          />
        </div>

        {/* Search Input + Quick Availability Toggle */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label="Search medicine by brand or generic name"
              className={`w-full pl-10 pr-12 bg-[var(--bg-surface)] text-[var(--text-body)] placeholder:text-[var(--text-muted)] border border-[var(--hairline-strong)] focus:border-[var(--primary)] transition-colors ${
                isCompact ? 'py-2 text-sm rounded-lg' : 'py-2.5 text-sm sm:text-base rounded-xl'
              }`}
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--primary-soft)]"
              >
                <X className="w-4 h-4" />
              </button>
            ) : enableShortcut ? (
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[11px] font-mono-code text-[var(--text-muted)] bg-[var(--bg-muted)] border border-[var(--hairline-strong)] rounded absolute right-3 top-1/2 -translate-y-1/2">
                /
              </kbd>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => setAvailabilityOnly((prev) => !prev)}
            aria-pressed={availabilityOnly}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap ${
              isCompact ? 'rounded-lg' : 'rounded-xl'
            } ${
              availabilityOnly
                ? 'bg-[var(--primary)] text-[var(--ink-on-primary)] border-[var(--primary)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-main)] border-[var(--hairline-strong)] hover:bg-[var(--primary-soft)]'
            }`}
          >
            {bilingual ? 'केवल उपलब्ध / Available Only' : 'Available Only'}
          </button>
        </div>

        {/* Filter Pills (Generic vs Branded or Categories) */}
        {(showTypeFilters || showCategoryFilters) && (
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {showTypeFilters && (
              <div className="inline-flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by formulation type">
                {[
                  { id: 'all', label: bilingual ? 'सभी / All' : 'All Medicines' },
                  { id: 'generic', label: bilingual ? 'जेनेरिक / Generic' : 'Generic / Salt' },
                  { id: 'branded', label: bilingual ? 'ब्रांडेड / Branded' : 'Branded' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTypeFilter(opt.id)}
                    aria-pressed={typeFilter === opt.id}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors border ${
                      typeFilter === opt.id
                        ? 'bg-[var(--primary)] text-[var(--ink-on-primary)] border-[var(--primary)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--hairline-strong)] hover:text-[var(--text-main)] hover:bg-[var(--primary-soft)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            {showCategoryFilters && categories.length > 2 && (
              <div className="inline-flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by therapeutic category">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    aria-pressed={categoryFilter === cat}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors border ${
                      categoryFilter === cat
                        ? 'bg-[var(--text-main)] text-[var(--bg-surface)] border-[var(--text-main)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--hairline-strong)] hover:text-[var(--text-main)] hover:bg-[var(--primary-soft)]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Empty State */}
      {filteredStock.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--hairline-strong)] bg-[var(--bg-surface)] px-6 py-12 text-center">
          <p className="text-base font-semibold text-[var(--text-main)]">
            {bilingual
              ? 'कोई दवाई नहीं मिली / No matching medicines found'
              : 'No matching medicines found'}
          </p>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            {bilingual
              ? 'कृपया ब्रांड या सॉल्ट नाम बदलकर खोजें या फ़िल्टर हटाएँ।'
              : 'Try searching by salt composition, generic name, or reset active filters.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setTypeFilter('all');
              setCategoryFilter('All');
              setAvailabilityOnly(false);
            }}
            className="mt-4 inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-[var(--primary-soft)] text-[var(--text-main)] border border-[var(--border-strong)] hover:bg-[var(--primary)] hover:text-[var(--ink-on-primary)] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          {/* Mobile Responsive Cards */}
          {isCardsResponsive && (
            <div className="grid grid-cols-1 gap-3 md:hidden">
              {filteredStock.map((item) => (
                <article
                  key={item.id}
                  data-medicine-brand={item.brandName}
                  data-medicine-generic={item.genericName}
                  data-medicine-availability={item.availability}
                  data-medicine-type={item.isGeneric ? 'generic' : 'branded'}
                  className="rounded-2xl border border-[var(--hairline)] bg-[var(--bg-surface)] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-[var(--text-main)] leading-snug">
                        {item.brandName}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">
                        {item.genericName}
                      </p>
                    </div>
                    <AvailabilityPill status={item.availability} bilingual={bilingual} />
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[var(--text-muted)]">
                      {item.manufacturer} • {item.packSize}
                    </span>
                    {isHospital ? (
                      <div className="flex items-center gap-3 font-mono-code tabular-nums">
                        <span className="text-[var(--text-muted)]">
                          PTR: <strong className="text-[var(--text-main)]">{formatINR(item.ptr)}</strong>
                        </span>
                        <span className="text-[var(--text-muted)]">
                          PTC: <strong className="text-[var(--text-main)]">{formatINR(item.ptc)}</strong>
                        </span>
                      </div>
                    ) : (
                      <span className="font-mono-code font-semibold text-[var(--text-main)] tabular-nums">
                        MRP: {formatINR(item.mrp)}
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Desktop & Standard Tabular Ledger */}
          <div
            className={`${isCardsResponsive ? 'hidden md:block' : 'block'} overflow-x-auto ${
              isCompact
                ? 'border border-[var(--hairline-strong)] bg-[var(--bg-surface)]'
                : 'rounded-2xl border border-[var(--hairline)] bg-[var(--bg-surface)]'
            }`}
          >
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-[var(--bg-muted)] text-[var(--text-main)] border-b border-[var(--hairline-strong)]">
                  {isHospital ? (
                    <>
                      <th
                        scope="col"
                        className={`${
                          isCompact ? 'py-2.5 px-3 text-[11px]' : 'py-3.5 px-4 text-xs'
                        } font-bold uppercase tracking-wider`}
                      >
                        {bilingual ? 'ब्रांड नाम / Brand Name' : 'Brand Name'}
                      </th>
                      <th
                        scope="col"
                        className={`${
                          isCompact ? 'py-2.5 px-3 text-[11px]' : 'py-3.5 px-4 text-xs'
                        } font-bold uppercase tracking-wider`}
                      >
                        {bilingual ? 'सॉल्ट / Generic / Salt Name' : 'Generic / Salt Name'}
                      </th>
                      <th
                        scope="col"
                        className={`${
                          isCompact ? 'py-2.5 px-3 text-[11px]' : 'py-3.5 px-4 text-xs'
                        } font-bold uppercase tracking-wider`}
                      >
                        {bilingual ? 'निर्माता / Manufacturer' : 'Manufacturer'}
                      </th>
                      <th
                        scope="col"
                        className={`${
                          isCompact ? 'py-2.5 px-3 text-[11px]' : 'py-3.5 px-4 text-xs'
                        } font-bold uppercase tracking-wider text-right`}
                      >
                        {bilingual ? 'PTR (रिटेलर मूल्य)' : 'PTR (Price to Retailer)'}
                      </th>
                      <th
                        scope="col"
                        className={`${
                          isCompact ? 'py-2.5 px-3 text-[11px]' : 'py-3.5 px-4 text-xs'
                        } font-bold uppercase tracking-wider text-right`}
                      >
                        {bilingual ? 'PTC (उपभोक्ता मूल्य)' : 'PTC (Price to Consumer)'}
                      </th>
                    </>
                  ) : (
                    <>
                      <th
                        scope="col"
                        className={`${
                          isCompact ? 'py-2.5 px-3 text-[11px]' : 'py-3.5 px-4 text-xs'
                        } font-bold uppercase tracking-wider`}
                      >
                        {bilingual ? 'दवाई का नाम / Medicine Name' : 'Medicine Name'}
                      </th>
                      <th
                        scope="col"
                        className={`${
                          isCompact ? 'py-2.5 px-3 text-[11px]' : 'py-3.5 px-4 text-xs'
                        } font-bold uppercase tracking-wider`}
                      >
                        {bilingual ? 'निर्माता / Brand / Manufacturer' : 'Brand / Manufacturer'}
                      </th>
                      <th
                        scope="col"
                        className={`${
                          isCompact ? 'py-2.5 px-3 text-[11px]' : 'py-3.5 px-4 text-xs'
                        } font-bold uppercase tracking-wider`}
                      >
                        {bilingual ? 'उपलब्धता / Availability Status' : 'Availability Status'}
                      </th>
                      <th
                        scope="col"
                        className={`${
                          isCompact ? 'py-2.5 px-3 text-[11px]' : 'py-3.5 px-4 text-xs'
                        } font-bold uppercase tracking-wider text-right`}
                      >
                        {bilingual ? 'MRP (अधिकतम मूल्य)' : 'MRP'}
                      </th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--hairline)]">
                {filteredStock.map((item) => (
                  <tr
                    key={item.id}
                    data-medicine-brand={item.brandName}
                    data-medicine-generic={item.genericName}
                    data-medicine-availability={item.availability}
                    data-medicine-type={item.isGeneric ? 'generic' : 'branded'}
                    className="hover:bg-[var(--primary-soft)]/40 transition-colors"
                  >
                    {isHospital ? (
                      <>
                        <td className={`${isCompact ? 'py-2.5 px-3' : 'py-3.5 px-4'} align-top`}>
                          <div className="font-semibold text-sm text-[var(--text-main)]">
                            {item.brandName}
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-2">
                            <span className="text-xs text-[var(--text-muted)]">
                              {item.packSize}
                            </span>
                            <AvailabilityPill status={item.availability} bilingual={bilingual} />
                          </div>
                        </td>
                        <td className={`${isCompact ? 'py-2.5 px-3' : 'py-3.5 px-4'} align-top`}>
                          <div className="text-sm text-[var(--text-body)]">
                            {item.genericName}
                          </div>
                          {item.isGeneric ? (
                            <span className="mt-1 inline-block text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-[var(--badge-bg)] text-[var(--badge-text)]">
                              Generic
                            </span>
                          ) : null}
                        </td>
                        <td
                          className={`${
                            isCompact ? 'py-2.5 px-3' : 'py-3.5 px-4'
                          } align-top text-sm text-[var(--text-muted)]`}
                        >
                          {item.manufacturer}
                        </td>
                        <td
                          className={`${
                            isCompact ? 'py-2.5 px-3' : 'py-3.5 px-4'
                          } align-top text-right font-mono-code text-sm font-medium text-[var(--text-body)] tabular-nums whitespace-nowrap`}
                        >
                          {formatINR(item.ptr)}
                        </td>
                        <td
                          className={`${
                            isCompact ? 'py-2.5 px-3' : 'py-3.5 px-4'
                          } align-top text-right font-mono-code text-sm font-bold text-[var(--text-main)] tabular-nums whitespace-nowrap`}
                        >
                          {formatINR(item.ptc)}
                        </td>
                      </>
                    ) : (
                      <>
                        <td className={`${isCompact ? 'py-2.5 px-3' : 'py-3.5 px-4'} align-top`}>
                          <div className="font-semibold text-sm text-[var(--text-main)]">
                            {item.brandName}
                          </div>
                          <div className="text-xs text-[var(--text-muted)] mt-0.5">
                            {item.genericName} • {item.packSize}
                          </div>
                        </td>
                        <td className={`${isCompact ? 'py-2.5 px-3' : 'py-3.5 px-4'} align-top`}>
                          <div className="text-sm text-[var(--text-body)]">
                            {item.manufacturer}
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                            {item.isGeneric ? 'Generic Formulation' : 'Branded'} • {item.category}
                          </div>
                        </td>
                        <td className={`${isCompact ? 'py-2.5 px-3' : 'py-3.5 px-4'} align-top`}>
                          <AvailabilityPill status={item.availability} bilingual={bilingual} />
                        </td>
                        <td
                          className={`${
                            isCompact ? 'py-2.5 px-3' : 'py-3.5 px-4'
                          } align-top text-right font-mono-code text-sm font-semibold text-[var(--text-main)] tabular-nums whitespace-nowrap`}
                        >
                          {formatINR(item.mrp)}
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
