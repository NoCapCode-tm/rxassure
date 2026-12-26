import React from 'react';
import { Helmet } from 'react-helmet-async';
import { buildMapsUrl, formatStockDate, formatValidityDate } from '../utils/formatters';
import { UPFSDA_CIRCULAR_ID } from '../config/api';

function resolveAbsoluteMediaUrl(url, origin) {
  if (!url) return `${origin}/favicon.svg`;
  return url.startsWith('http') ? url : `${origin}${url}`;
}

/**
 * Full SEO + AEO + GEO + AIO + AXO Engine powered by react-helmet-async.
 * Injects per-store metadata, LCP image preload, geo tags, hreflang, and a linked @graph JSON-LD:
 * WebSite + MedicalWebPage (SpeakableSpecification) + BreadcrumbList + Pharmacy/LocalBusiness + FAQPage.
 */
export default function SeoEngine({ store, stock = [] }) {
  if (!store) return null;

  const origin = 'https://up.rxassure.store';
  const canonicalUrl = `${origin}/${store.citySlug}/${store.storeSlug}`;
  const formattedStockDate = formatStockDate(store.lastStockUpdatedAt);
  const formattedValidity = formatValidityDate(store.drugLicense?.validUntil);
  const licenseSummary = `${store.drugLicense?.form20 || ''}${
    store.drugLicense?.form21 ? ` & ${store.drugLicense.form21}` : ''
  }`;
  const isHospital = store.storeType === 'hospital';

  const title = `${store.storeName} — Verified Pharmacy in ${store.locality}, ${store.city} | UPFSDA Stock & Licence`;

  const description = `${store.storeName} in ${store.locality}, ${store.city} (UP). Verified UPFSDA Drug Licence ${licenseSummary} (Valid till ${formattedValidity}). Registered Pharmacist: ${store.pharmacist?.name} (${store.pharmacist?.uppcRegNo}). Disclosed medicine stock (${stock.length} items) last updated ${formattedStockDate}.`;

  const storeImageUrl = resolveAbsoluteMediaUrl(
    store.storeImageUrl || store.storePhotoUrl || store.storeImage,
    origin
  );
  const pharmacistImageUrl = resolveAbsoluteMediaUrl(store.pharmacist?.photoUrl, origin);

  const availableTop20 = stock
    .filter((item) => item.availability !== 'Out of Stock')
    .slice(0, 20);

  const topMedicineNames = availableTop20
    .slice(0, 6)
    .map((m) => m.brandName)
    .join(', ');

  const keywords = [
    store.storeName,
    `${store.locality} pharmacy`,
    `${store.city} medical store`,
    `UPFSDA ${store.drugLicense?.form20}`,
    store.pharmacist?.uppcRegNo,
    isHospital ? 'hospital pharmacy PTR PTC' : 'retail pharmacy medicine stock',
    ...availableTop20.slice(0, 8).map((m) => m.genericName),
  ]
    .filter(Boolean)
    .join(', ');

  const mapsUrl = buildMapsUrl(store);

  // Linked @graph JSON-LD for GEO, AIO & Search Rich Results
  const knowledgeGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name: 'RxAssure UPFSDA Transparency Portal',
        url: origin,
        publisher: {
          '@type': 'Organization',
          name: 'RxAssure',
          url: origin,
        },
      },
      {
        '@type': ['WebPage', 'MedicalWebPage'],
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        isPartOf: { '@id': `${origin}/#website` },
        mainEntity: { '@id': `${canonicalUrl}#pharmacy` },
        breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: storeImageUrl,
          caption: `${store.storeName} licensed pharmacy storefront in ${store.locality}, ${store.city}`,
        },
        dateModified: store.lastStockUpdatedAt,
        lastReviewed: store.lastStockUpdatedAt,
        inLanguage: store.templateId === 'hindi-bilingual' ? ['hi-IN', 'en-IN'] : 'en-IN',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: [
            '[data-speakable="summary"]',
            '[data-entity="drug-license"]',
            '[data-entity="pharmacist"]',
          ],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'UPFSDA Portal',
            item: `${origin}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: store.city,
            item: `${origin}/#${store.citySlug}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: store.storeName,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': ['Pharmacy', 'LocalBusiness'],
        '@id': `${canonicalUrl}#pharmacy`,
        name: store.storeName,
        alternateName: `${store.storeName} ${store.locality}`,
        url: canonicalUrl,
        telephone: store.phone,
        description,
        image: [
          {
            '@type': 'ImageObject',
            url: storeImageUrl,
            caption: `${store.storeName} Storefront — ${store.locality}, ${store.city}`,
          },
          {
            '@type': 'ImageObject',
            url: pharmacistImageUrl,
            caption: `Registered Pharmacist ${store.pharmacist?.name} (${store.pharmacist?.uppcRegNo})`,
          },
        ],
        hasMap: mapsUrl,
        ...(store.coordinates
          ? {
              geo: {
                '@type': 'GeoCoordinates',
                latitude: store.coordinates.lat,
                longitude: store.coordinates.lng,
              },
            }
          : {}),
        address: {
          '@type': 'PostalAddress',
          streetAddress: store.address,
          addressLocality: store.locality || store.city,
          addressRegion: 'Uttar Pradesh',
          postalCode: store.postalCode || '',
          addressCountry: 'IN',
        },
        areaServed: [
          { '@type': 'Place', name: `${store.locality}, ${store.city}` },
          { '@type': 'City', name: store.city },
          { '@type': 'State', name: 'Uttar Pradesh' },
        ],
        openingHours: store.timings || 'Mo-Su 09:00-21:00',
        identifier: [
          {
            '@type': 'PropertyValue',
            name: 'UPFSDA Drug Licence Form 20',
            value: store.drugLicense?.form20 || '',
          },
          {
            '@type': 'PropertyValue',
            name: 'UPFSDA Drug Licence Form 21',
            value: store.drugLicense?.form21 || '',
          },
          {
            '@type': 'PropertyValue',
            name: 'UPFSDA Circular',
            value: UPFSDA_CIRCULAR_ID,
          },
        ],
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'UPFSDA Drug Licence (Form 20 & Form 21)',
          name: `UPFSDA Drug Licence ${licenseSummary}`,
          validFor: store.drugLicense?.validUntil,
          recognizedBy: {
            '@type': 'GovernmentOrganization',
            name: 'Uttar Pradesh Food Safety and Drug Administration (UPFSDA)',
          },
        },
        employee: {
          '@type': 'Person',
          name: store.pharmacist?.name || 'Registered Pharmacist',
          identifier: store.pharmacist?.uppcRegNo || '',
          jobTitle: 'Registered Pharmacist',
          description: store.pharmacist?.qualification || 'Registered Pharmacist',
          image: pharmacistImageUrl,
          memberOf: {
            '@type': 'Organization',
            name: 'Uttar Pradesh Pharmacy Council (UPPC)',
          },
        },
        publishingPrinciples: `Disclosure-only public compliance portal under UPFSDA Circular ${UPFSDA_CIRCULAR_ID}. No online sale or delivery.`,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${store.storeName} — Weekly Disclosed Medicine Stock (Updated ${formattedStockDate})`,
          numberOfItems: availableTop20.length,
          itemListElement: availableTop20.map((med, index) => {
            const offer = {
              '@type': 'Offer',
              position: index + 1,
              availability:
                med.availability === 'Limited Stock'
                  ? 'https://schema.org/LimitedAvailability'
                  : 'https://schema.org/InStock',
              itemOffered: {
                '@type': 'Drug',
                name: med.brandName,
                nonProprietaryName: med.genericName,
                activeIngredient: med.genericName,
                dosageForm: med.packSize,
                manufacturer: {
                  '@type': 'Organization',
                  name: med.manufacturer,
                },
              },
            };

            // Strict compliance: NEVER expose PTR on retail pages
            if (!isHospital && med.mrp) {
              offer.price = String(med.mrp);
              offer.priceCurrency = 'INR';
            } else if (isHospital && med.ptc) {
              offer.price = String(med.ptc);
              offer.priceCurrency = 'INR';
            }

            return offer;
          }),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: `Is ${store.storeName} in ${store.locality}, ${store.city} a licensed pharmacy?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Yes. ${store.storeName} holds verified UPFSDA Drug Licence ${licenseSummary} issued to ${store.drugLicense?.holderName}, valid until ${formattedValidity}, and discloses its compliance details under UPFSDA Circular ${UPFSDA_CIRCULAR_ID}.`,
            },
          },
          {
            '@type': 'Question',
            name: `Who is the registered pharmacist at ${store.storeName}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `The registered pharmacist on duty at ${store.storeName} is ${store.pharmacist?.name} (UPPC Registration No: ${store.pharmacist?.uppcRegNo}).`,
            },
          },
          {
            '@type': 'Question',
            name: `When was ${store.storeName}'s medicine stock last updated?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `${store.storeName}'s weekly medicine availability list (${stock.length} disclosed items) was last updated on ${formattedStockDate}.`,
            },
          },
          {
            '@type': 'Question',
            name: `Which medicines are currently disclosed in stock at ${store.storeName}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `${store.storeName} lists ${availableTop20.length} currently available medicines including ${topMedicineNames}. Search the live stock table on this page for brand or generic composition availability.`,
            },
          },
          {
            '@type': 'Question',
            name: `Does ${store.storeName} sell or deliver medicines online via this page?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `No. Under UPFSDA Circular ${UPFSDA_CIRCULAR_ID}, this portal is strictly for public licence verification and weekly medicine stock disclosure. It does not accept orders or deliver medicines online.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <Helmet htmlAttributes={{ lang: store.templateId === 'hindi-bilingual' ? 'hi-IN' : 'en-IN' }}>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta
        name="robots"
        content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
      />
      <meta name="geo.region" content="IN-UP" />
      <meta name="geo.placename" content={`${store.locality}, ${store.city}, Uttar Pradesh`} />
      {store.coordinates ? (
        <meta
          name="geo.position"
          content={`${store.coordinates.lat};${store.coordinates.lng}`}
        />
      ) : null}
      {store.coordinates ? (
        <meta
          name="ICBM"
          content={`${store.coordinates.lat}, ${store.coordinates.lng}`}
        />
      ) : null}

      <link rel="canonical" href={canonicalUrl} />
      <link rel="alternate" hrefLang="en-IN" href={canonicalUrl} />
      <link rel="alternate" hrefLang="hi-IN" href={canonicalUrl} />
      <link rel="alternate" hrefLang="x-default" href={canonicalUrl} />
      {store.storeImageUrl ? <link rel="preload" as="image" href={storeImageUrl} /> : null}

      {/* Open Graph */}
      <meta property="og:site_name" content="RxAssure UPFSDA Portal" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:type" content="business.business" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={storeImageUrl} />
      <meta
        property="og:image:alt"
        content={`${store.storeName} licensed pharmacy in ${store.locality}, ${store.city}`}
      />
      <meta property="business:contact_data:street_address" content={store.address} />
      <meta property="business:contact_data:locality" content={store.city} />
      <meta property="business:contact_data:region" content="Uttar Pradesh" />
      <meta property="business:contact_data:postal_code" content={store.postalCode || ''} />
      <meta property="business:contact_data:country_name" content="India" />
      <meta property="business:contact_data:phone_number" content={store.phone} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={storeImageUrl} />
      <meta
        name="twitter:image:alt"
        content={`${store.storeName} storefront — UPFSDA Verified Pharmacy`}
      />

      {/* Unified @graph JSON-LD (WebSite + MedicalWebPage + BreadcrumbList + Pharmacy + FAQPage) */}
      <script type="application/ld+json">{JSON.stringify(knowledgeGraph)}</script>
    </Helmet>
  );
}
