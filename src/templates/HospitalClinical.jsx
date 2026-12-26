import React from 'react';
import StockTable from '../components/StockTable';
import {
  PillNavbar,
  PharmacyHeroBanner,
  PastelComplianceStrip,
  StorefrontOverviewSplit,
  DarkInteractiveStandards,
  TabbedPharmacistShowcase,
  PrimaryCtaBanner,
  FaqAccordionSection,
  ReferenceFooter,
} from '../components/ReferenceBlocks';

/**
 * Template 2: Hospital Formulary Edition (hospital-clinical)
 * Elevates searchable PTR/PTC formulary stock directly under the 4-card compliance strip.
 */
export default function HospitalClinical({ store, stock }) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-body)]">
      <PillNavbar store={store} />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 space-y-10 sm:space-y-12">
        <div className="space-y-4">
          <PharmacyHeroBanner store={store} />
          <PastelComplianceStrip store={store} stock={stock} />
        </div>

        {/* Formulary Stock Table First for Rapid Clinical & PTR/PTC Inspection */}
        <section
          id="stock"
          aria-label="Clinical Formulary and Weekly Medicine Stock"
          className="scroll-mt-20 rounded-3xl bg-[var(--bg-surface)] border border-[var(--hairline-strong)] p-5 sm:p-8 shadow-xs"
        >
          <StockTable
            store={store}
            stock={stock}
            variant="table"
            showTypeFilters={true}
            enableShortcut={true}
          />
        </section>

        <StorefrontOverviewSplit store={store} />

        <TabbedPharmacistShowcase store={store} />

        <DarkInteractiveStandards store={store} stock={stock} />

        <PrimaryCtaBanner store={store} />

        <FaqAccordionSection store={store} stock={stock} />
      </main>

      <ReferenceFooter store={store} />
    </div>
  );
}
