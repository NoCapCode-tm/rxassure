import React from 'react';
import StockTable from '../components/StockTable';
import {
  PillNavbar,
  PharmacyHeroBanner,
  PastelComplianceStrip,
  StorefrontOverviewSplit,
  DarkInteractiveStandards,
  TabbedPharmacistShowcase,
  StepByStepComplianceGuide,
  SixPointHighlightGrid,
  PrimaryCtaBanner,
  FaqAccordionSection,
  ReferenceFooter,
} from '../components/ReferenceBlocks';

/**
 * Template 5: Hindi Bilingual Edition (hindi-bilingual)
 * Full हिन्दी + English version of the Flagship Reference architecture.
 */
export default function HindiBilingual({ store, stock }) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-body)] font-bilingual">
      <PillNavbar store={store} bilingual={true} />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 space-y-10 sm:space-y-14">
        <div className="space-y-4">
          <PharmacyHeroBanner store={store} bilingual={true} />
          <PastelComplianceStrip store={store} stock={stock} bilingual={true} />
        </div>

        <StorefrontOverviewSplit store={store} bilingual={true} />

        <DarkInteractiveStandards store={store} stock={stock} bilingual={true} />

        <TabbedPharmacistShowcase store={store} bilingual={true} />

        <StepByStepComplianceGuide store={store} bilingual={true} />

        <section
          id="stock"
          aria-label="Weekly Disclosed Medicine Stock"
          className="scroll-mt-20 rounded-3xl bg-[var(--bg-surface)] border border-[var(--hairline)] p-5 sm:p-8 shadow-xs"
        >
          <StockTable
            store={store}
            stock={stock}
            bilingual={true}
            showTypeFilters={true}
          />
        </section>

        <SixPointHighlightGrid store={store} bilingual={true} />

        <PrimaryCtaBanner store={store} bilingual={true} />

        <FaqAccordionSection store={store} stock={stock} bilingual={true} />
      </main>

      <ReferenceFooter store={store} bilingual={true} />
    </div>
  );
}
