import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ENTITY_INFO, GENUINE_TESTIMONIALS, LANDING_FAQS } from '../data/rxassureContent';

const ORIGIN = 'https://up.rxassure.store';
const BING_VERIFY = import.meta.env.VITE_BING_VERIFICATION || '';
const GOOGLE_VERIFY = import.meta.env.VITE_GOOGLE_VERIFICATION || '';

/**
 * Full SEO + AEO + GEO + AIO + AXO engine for RxAssure marketing, directory, help, and legal pages.
 * Targets Google, Bing, ChatGPT Search, Perplexity, Gemini, and AI Overviews.
 */
export default function LandingSeo({
  pageType = 'home',
  path = '/',
  title,
  description,
  keywords,
  includeReviews = false,
  includeFaqs = false,
  breadcrumbs = [],
}) {
  const canonicalUrl = `${ORIGIN}${path === '/' ? '/' : path}`;
  const fullTitle =
    title ||
    'RxAssure — UPFSDA Pharmacy Website & Weekly Stock Transparency Portal | Uttar Pradesh';
  const metaDescription =
    description ||
    'Launch a UPFSDA Circular FSDA/OC/2026-27/3208 compliant retail or hospital pharmacy website with Form 20/21 licence disclosure, registered UPPC pharmacist profile, weekly stock table, and counter QR standee. Operated by an MSME Udyam & DPIIT initiative.';
  const metaKeywords =
    keywords ||
    'UPFSDA pharmacy website, FSDA/OC/2026-27/3208 website, medical store compliance website Uttar Pradesh, retail pharmacy stock disclosure portal, hospital pharmacy PTR PTC website, pharmacy QR code standee, UPPC pharmacist disclosure, RxAssure';

  const ogImage = `${ORIGIN}/image/og-rxassure.png`;

  const graph = [
    {
      '@type': 'Organization',
      '@id': `${ORIGIN}/#organization`,
      name: ENTITY_INFO.brandName,
      legalName: ENTITY_INFO.ownerName,
      url: ORIGIN,
      email: ENTITY_INFO.supportEmail,
      logo: `${ORIGIN}/favicon.svg`,
      description: `${ENTITY_INFO.brandName} is an independent pharmacy digital infrastructure and UPFSDA compliance software platform owned and operated as an ${ENTITY_INFO.legalClassification} in ${ENTITY_INFO.location}.`,
      address: {
        '@type': 'PostalAddress',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'IN',
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          email: ENTITY_INFO.supportEmail,
          availableLanguage: ['English', 'Hindi'],
        },
        {
          '@type': 'ContactPoint',
          contactType: 'grievance officer',
          email: ENTITY_INFO.grievanceEmail,
          availableLanguage: ['English', 'Hindi'],
        },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${ORIGIN}/#website`,
      name: 'RxAssure — UPFSDA Pharmacy Website & Transparency Portal',
      url: ORIGIN,
      publisher: { '@id': `${ORIGIN}/#organization` },
      inLanguage: ['en-IN', 'hi-IN'],
    },
    {
      '@type': pageType === 'help' ? 'CollectionPage' : 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: fullTitle,
      description: metaDescription,
      isPartOf: { '@id': `${ORIGIN}/#website` },
      about: { '@id': `${ORIGIN}/#organization` },
      dateModified: '2027-01-01',
      inLanguage: 'en-IN',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['[data-speakable="summary"]', 'h1', 'main h2'],
      },
    },
  ];

  if (breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: `${ORIGIN}${crumb.path}`,
      })),
    });
  }

  if (pageType === 'home') {
    graph.push({
      '@type': 'SoftwareApplication',
      '@id': `${ORIGIN}/#software`,
      name: 'RxAssure UPFSDA Storefront & Inventory Disclosure Platform',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      provider: { '@id': `${ORIGIN}/#organization` },
      areaServed: {
        '@type': 'State',
        name: 'Uttar Pradesh',
      },
      offers: [
        {
          '@type': 'Offer',
          name: 'Essential Pharmacy Website',
          price: '0',
          priceCurrency: 'INR',
          description:
            'Responsive pharmacy disclosure site with Form 20/21 licence, pharmacist profile, contact, and basic stock display.',
        },
        {
          '@type': 'Offer',
          name: 'Professional Pharmacy Website',
          price: '20',
          priceCurrency: 'USD',
          description:
            'Custom template & theme selection, searchable medicine inventory, Excel/bulk update support, and priority draft delivery.',
        },
      ],
    });
  }

  if (includeReviews) {
    graph.push({
      '@type': 'Product',
      '@id': `${ORIGIN}/#platform-reviews`,
      name: 'RxAssure Pharmacy Compliance Website Platform',
      brand: { '@id': `${ORIGIN}/#organization` },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        bestRating: '5',
        worstRating: '1',
        reviewCount: String(GENUINE_TESTIMONIALS.length),
      },
      review: GENUINE_TESTIMONIALS.map((t) => ({
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: t.author,
        },
        publisher: {
          '@type': 'Organization',
          name: t.storeName,
        },
        reviewBody: t.quote,
        reviewRating: {
          '@type': 'Rating',
          ratingValue: '5',
          bestRating: '5',
        },
      })),
    });
  }

  if (includeFaqs) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: LANDING_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }

  return (
    <Helmet htmlAttributes={{ lang: 'en-IN' }}>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={metaKeywords} />
      <meta name="author" content={ENTITY_INFO.ownerName} />
      <meta
        name="robots"
        content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
      />
      <meta name="geo.region" content="IN-UP" />
      <meta name="geo.placename" content="Uttar Pradesh, India" />

      {BING_VERIFY ? <meta name="msvalidate.01" content={BING_VERIFY} /> : null}
      {GOOGLE_VERIFY ? (
        <meta name="google-site-verification" content={GOOGLE_VERIFY} />
      ) : null}

      <link rel="canonical" href={canonicalUrl} />
      <link rel="alternate" hrefLang="en-IN" href={canonicalUrl} />
      <link rel="alternate" hrefLang="x-default" href={canonicalUrl} />

      {/* Open Graph (Google, Bing, WhatsApp, LinkedIn) */}
      <meta property="og:site_name" content="RxAssure" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="RxAssure — UPFSDA Pharmacy Website & Weekly Stock Transparency Portal"
      />

      {/* Twitter / X Summary Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImage} />
      <meta
        name="twitter:image:alt"
        content="RxAssure — UPFSDA Pharmacy Website & Weekly Stock Transparency Portal"
      />

      {/* Unified @graph JSON-LD for SEO + GEO + AEO + AIO */}
      <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
    </Helmet>
  );
}
