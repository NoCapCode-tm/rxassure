import React from 'react';
import { Link } from 'react-router-dom';
import { ENTITY_INFO } from '../../data/rxassureContent';

export default function LandingFooter() {
  return (
    <footer
      data-entity="site-footer"
      className="bg-[#627394] text-white border-t border-white/15"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-xs sm:text-sm">
          {/* Brand + MSME / DPIIT Ownership Disclosure */}
          <div className="md:col-span-5 space-y-3">
            <Link
              to="/"
              aria-label="RxAssure Home"
              className="inline-flex items-center rounded-lg bg-white px-3 py-1 text-xl font-extrabold tracking-tight shadow-xs"
            >
              <span className="text-[#2454D3]">Rx</span>
              <span className="text-[#111111]">Assure</span>
              <span className="text-[#2454D3]">.</span>
            </Link>
            <p className="text-white/85 max-w-sm leading-relaxed text-xs">
              Digital experiences, UPFSDA compliance portals, and inventory software built for modern pharmacies and hospital dispensaries across India.
            </p>
            <div className="pt-1 space-y-1 text-[11px] text-white/85 leading-relaxed">
              <p className="font-semibold text-white">
                Owned &amp; Operated by {ENTITY_INFO.ownerName}
              </p>
              <p>{ENTITY_INFO.legalClassification}</p>
              {ENTITY_INFO.msmeUdyamNo ? (
                <p className="font-mono-code">Udyam Reg: {ENTITY_INFO.msmeUdyamNo}</p>
              ) : null}
              {ENTITY_INFO.dpiitNumber ? (
                <p className="font-mono-code">DPIIT Recognition: {ENTITY_INFO.dpiitNumber}</p>
              ) : null}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-2 space-y-2.5 text-xs">
            <p className="font-semibold text-white/70 uppercase tracking-wider text-[10px]">
              Platform
            </p>
            <ul className="space-y-2 text-white/90">
              <li><Link to="/" className="hover:underline">Home</Link></li>
              <li><a href="/#intake-form" className="hover:underline">How It Works</a></li>
              <li><a href="/#services" className="hover:underline">Services</a></li>
              <li><a href="/#pricing" className="hover:underline">Pricing</a></li>
              <li><Link to="/designs" className="hover:underline">Designs &amp; Stores</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-xs">
            <p className="font-semibold text-white/70 uppercase tracking-wider text-[10px]">
              Support &amp; Legal
            </p>
            <ul className="space-y-2 text-white/90">
              <li><Link to="/faqs" className="hover:underline">FAQs</Link></li>
              <li><Link to="/help-centre" className="hover:underline">Help Centre</Link></li>
              <li><Link to="/privacy-policy" className="hover:underline">Privacy Policy (DPDP)</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:underline">Terms &amp; Conditions</Link></li>
              <li><a href="/#contact" className="hover:underline">Contact</a></li>
            </ul>
          </div>

          {/* Contact & Grievance */}
          <div className="md:col-span-3 space-y-2 text-xs text-white/90">
            <p className="font-semibold text-white/70 uppercase tracking-wider text-[10px]">
              Contact &amp; Grievance
            </p>
            <p>
              Email:{' '}
              <a href={`mailto:${ENTITY_INFO.supportEmail}`} className="underline hover:text-white">
                {ENTITY_INFO.supportEmail}
              </a>
            </p>
            <p>
              DPDP Grievance:{' '}
              <a href={`mailto:${ENTITY_INFO.grievanceEmail}`} className="underline hover:text-white">
                {ENTITY_INFO.grievanceEmail}
              </a>
            </p>
            <p>Location: {ENTITY_INFO.location}</p>
          </div>
        </div>

        {/* Bottom Statutory Bar */}
        <div className="pt-6 border-t border-white/20 space-y-3 text-[11px] text-white/80">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© {new Date().getFullYear()} {ENTITY_INFO.brandName}</span>
            <Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:underline">Terms of Service</Link>
            <Link to="/faqs" className="hover:underline">FAQs</Link>
            <Link to="/help-centre" className="hover:underline">Help Centre</Link>
          </div>
          <p className="leading-relaxed max-w-4xl">
            RxAssure is an independent technology service provider owned under an MSME Udyam Registered Enterprise &amp; DPIIT-recognised initiative and is not affiliated with any government authority. Designed around pharmacy disclosure norms (UPFSDA Circular {ENTITY_INFO.circularId}), India&apos;s DPDP Act 2023, and the Information Technology Act 2000; not a substitute for independent legal verification before launch.
          </p>
        </div>
      </div>
    </footer>
  );
}
