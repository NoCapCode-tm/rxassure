import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function LandingNavbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const links = [
    { label: 'Home', to: isHome ? '#top' : '/', isAnchor: isHome },
    { label: 'How It Works', to: isHome ? '#intake-form' : '/#intake-form', isAnchor: isHome },
    { label: 'Services', to: isHome ? '#services' : '/#services', isAnchor: isHome },
    { label: 'Pricing', to: isHome ? '#pricing' : '/#pricing', isAnchor: isHome },
    { label: 'Testimonials', to: isHome ? '#testimonials' : '/#testimonials', isAnchor: isHome },
    { label: 'FAQs', to: '/faqs', isAnchor: false },
    { label: 'Help Centre', to: '/help-centre', isAnchor: false },
    { label: 'Designs', to: '/designs', isAnchor: false },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="RxAssure Home"
          className="text-lg sm:text-xl font-extrabold tracking-tight shrink-0"
        >
          <span className="text-[#2454D3]">Rx</span>
          <span className="text-[#111111]">Assure</span>
          <span className="text-[#2454D3]">.</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-xs font-medium text-slate-600"
        >
          {links.map((item) =>
            item.isAnchor ? (
              <a
                key={item.label}
                href={item.to}
                className="hover:text-slate-950 transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className={`hover:text-slate-950 transition-colors whitespace-nowrap ${
                  pathname === item.to ? 'text-[#1D4ED8] font-semibold' : ''
                }`}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={isHome ? '#intake-form' : '/#intake-form'}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold px-4 py-2 transition-colors"
          >
            Get Free Draft
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-800 hover:bg-slate-50"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 flex flex-col gap-2.5 text-sm font-medium text-slate-700"
        >
          {links.map((item) =>
            item.isAnchor ? (
              <a
                key={item.label}
                href={item.to}
                onClick={() => setOpen(false)}
                className="py-1.5 hover:text-slate-950"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="py-1.5 hover:text-slate-950"
              >
                {item.label}
              </Link>
            ),
          )}
          <a
            href={isHome ? '#intake-form' : '/#intake-form'}
            onClick={() => setOpen(false)}
            className="mt-1 inline-flex items-center justify-center rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold px-4 py-2.5"
          >
            Get a Free Website Draft
          </a>
        </nav>
      ) : null}
    </header>
  );
}
