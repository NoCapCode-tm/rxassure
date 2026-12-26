import React from 'react';
import StockTable from '../components/StockTable';
import {
  PillNavbar,
  PharmacyHeroBanner,
  PastelComplianceStrip,
  StorefrontOverviewSplit,
  TabbedPharmacistShowcase,
  StepByStepComplianceGuide,
  SixPointHighlightGrid,
  PrimaryCtaBanner,
  FaqAccordionSection,
  ReferenceFooter,
} from '../components/ReferenceBlocks';

/**
 * Template 3: Modern Bento & Process Edition (modern-trust)
 * Highlights the Step-by-Step Verification Guide, 01–06 Safeguards Grid,
 * and responsive Mobile-Cards / Desktop-Table Stock view.
 */
export default function ModernTrust({ store, stock }) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-body)]">
      <PillNavbar store={store} />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 space-y-10 sm:space-y-14">
        <div className="space-y-4">
          <PharmacyHeroBanner store={store} />
          <PastelComplianceStrip store={store} stock={stock} />
        </div>

        <StepByStepComplianceGuide store={store} />

        <section
          id="stock"
          aria-label="Responsive Weekly Medicine Stock"
          className="scroll-mt-20 rounded-3xl bg-[var(--bg-surface)] border border-[var(--hairline)] p-5 sm:p-8 shadow-xs"
        >
          <StockTable
            store={store}
            stock={stock}
            variant="cards-responsive"
            showTypeFilters={true}
          />
        </section>

        <SixPointHighlightGrid store={store} />

        <StorefrontOverviewSplit store={store} />

        <TabbedPharmacistShowcase store={store} />

        <PrimaryCtaBanner store={store} />

        <FaqAccordionSection store={store} stock={stock} />
      </main>

      <ReferenceFooter store={store} />
    </div>
  );
}
