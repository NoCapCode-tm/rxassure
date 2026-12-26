import React from 'react';
import { Phone, MapPin, ShieldCheck } from 'lucide-react';
import StorePhoto from '../components/StorePhoto';
import PharmacistPhoto from '../components/PharmacistPhoto';
import StockTable from '../components/StockTable';
import {
  PillNavbar,
  PastelComplianceStrip,
  PrimaryCtaBanner,
  FaqAccordionSection,
  ReferenceFooter,
} from '../components/ReferenceBlocks';
import { buildTelHref, formatValidityDate } from '../utils/formatters';

/**
 * Template 4: Compact 4G Audit Edition (compact-ledger)
 * Streamlined edition placing Store + Pharmacist thumbnails, 4 compliance cards,
 * and compact searchable stock immediately above the fold.
 */
export default function CompactLedger({ store, stock }) {
  const isHospital = store.storeType === 'hospital';

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-body)]">
      <PillNavbar store={store} />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-5 sm:py-6 space-y-6">
        {/* Compact Dark Verification Banner */}
        <header
          id="overview"
          data-entity="store-identity"
          className="scroll-mt-20 rounded-3xl bg-[var(--dark-band-bg)] text-white p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
        >
          <div className="lg:col-span-6 flex items-start gap-4" data-speakable="summary">
            <StorePhoto
              store={store}
              priority
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border border-white/20 shrink-0"
            />
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-mono-code font-bold bg-white/15 text-white">
                  <ShieldCheck className="w-3 h-3 text-[var(--accent-pill)]" aria-hidden="true" />
                  {isHospital ? 'HOSPITAL AUDIT' : 'RETAIL AUDIT'}
                </span>
              </div>
              <h1
                data-field="store-name"
                className="text-xl sm:text-2xl font-extrabold text-white leading-tight"
              >
                {store.storeName}
              </h1>
              <p
                data-field="store-address"
                className="text-xs text-[var(--dark-band-muted)] flex items-start gap-1.5"
              >
                <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{store.address}</span>
              </p>
              <a
                href={buildTelHref(store.phone)}
                className="inline-flex items-center gap-1.5 text-xs font-mono-code font-bold text-[var(--accent-pill)] hover:underline"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{store.phone}</span>
              </a>
            </div>
          </div>

          <div
            id="pharmacist"
            data-entity="pharmacist"
            className="scroll-mt-20 lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/10 border border-white/15 rounded-2xl p-4"
          >
            <div className="space-y-1 text-xs">
              <p className="text-[10px] font-mono-code uppercase tracking-wider text-[var(--dark-band-muted)]">
                Drug Licence Record
              </p>
              <p data-field="form-20" className="font-mono-code font-bold text-white break-all">
                Form 20: {store.drugLicense?.form20}
              </p>
              <p data-field="form-21" className="font-mono-code font-bold text-white break-all">
                Form 21: {store.drugLicense?.form21}
              </p>
              <p className="text-[var(--dark-band-muted)]">
                Valid: {formatValidityDate(store.drugLicense?.validUntil)}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <PharmacistPhoto
                photoUrl={store.pharmacist?.photoUrl}
                name={store.pharmacist?.name}
                uppcRegNo={store.pharmacist?.uppcRegNo}
                className="w-16 h-20 rounded-xl border-white/25"
              />
              <div className="min-w-0 text-xs space-y-1">
                <p className="text-[10px] font-mono-code uppercase tracking-wider text-[var(--dark-band-muted)]">
                  Pharmacist
                </p>
                <p data-field="pharmacist-name" className="font-bold text-white leading-snug">
                  {store.pharmacist?.name}
                </p>
                <p data-field="uppc-reg-no" className="font-mono-code text-[var(--accent-pill)] font-semibold">
                  {store.pharmacist?.uppcRegNo}
                </p>
              </div>
            </div>
          </div>
        </header>

        <PastelComplianceStrip store={store} stock={stock} />

        <section
          id="stock"
          aria-label="Compact Weekly Medicine Stock Ledger"
          className="scroll-mt-20 rounded-2xl bg-[var(--bg-surface)] border border-[var(--hairline-strong)] p-4 sm:p-6"
        >
          <StockTable
            store={store}
            stock={stock}
            variant="compact"
            enableShortcut={true}
            title="Weekly Medicine Stock Audit Ledger"
          />
        </section>

        <PrimaryCtaBanner store={store} />

        <FaqAccordionSection store={store} stock={stock} />
      </main>

      <ReferenceFooter store={store} />
    </div>
  );
}
