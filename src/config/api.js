import { sanitizeStoreForCompliance } from '../utils/formatters';

const isLocalhost =
  typeof window !== 'undefined' &&
  ['localhost', '127.0.0.1'].includes(window.location.hostname);

export const RENDER_API_URL = 'https://rxassure-ss.onrender.com';

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  (isLocalhost ? 'http://localhost:5000' : RENDER_API_URL)
).replace(/\/+$/, '');

export const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API === 'true';

export const UPFSDA_CIRCULAR_ID = 'FSDA/OC/2026-27/3208';

export const LEGAL_DISCLAIMER_TEXT =
  'Public Transparency Portal under UPFSDA Circular FSDA/OC/2026-27/3208. This website is strictly for licence and stock disclosure and does not sell or deliver medicines online.';

export const LEGAL_DISCLAIMER_HINDI =
  'UPFSDA परिपत्र FSDA/OC/2026-27/3208 के अंतर्गत सार्वजनिक पारदर्शिता पोर्टल। यह वेबसाइट केवल लाइसेंस और उपलब्ध दवाइयों के स्टॉक की जानकारी के लिए है; यहाँ से दवाइयों की ऑनलाइन बिक्री या डिलीवरी नहीं की जाती है।';

export const VALID_THEMES = [
  {
    id: 'sapphire-pharmacy',
    name: 'Sapphire Flagship',
    psychology: 'Reference deep-navy authority & modern electric clinical precision',
    primary: '#0066FF',
    soft: '#EFF6FF',
    dark: '#0B1E59',
  },
  {
    id: 'clinical-emerald',
    name: 'Clinical Emerald',
    psychology: 'Healing, safety & traditional pharmacy trust',
    primary: '#059669',
    soft: '#ECFDF5',
    dark: '#064E3B',
  },
  {
    id: 'trust-navy',
    name: 'Trust Navy',
    psychology: 'Authority, institutional & doctor-backed credibility',
    primary: '#1D4ED8',
    soft: '#EFF6FF',
    dark: '#1E3A8A',
  },
  {
    id: 'sterile-teal',
    name: 'Sterile Teal',
    psychology: 'Hygiene, calm & modern hospital precision',
    primary: '#0D9488',
    soft: '#F0FDFA',
    dark: '#134E4A',
  },
  {
    id: 'apothecary-indigo',
    name: 'Apothecary Indigo',
    psychology: 'Expertise, regulated compliance & accuracy',
    primary: '#4338CA',
    soft: '#EEF2FF',
    dark: '#312E81',
  },
  {
    id: 'warm-slate',
    name: 'Warm Slate',
    psychology: 'High-contrast readability & zero eye strain',
    primary: '#334155',
    soft: '#F1F5F9',
    dark: '#0F172A',
  },
];

export const VALID_TEMPLATES = [
  {
    id: 'classic-medical',
    name: 'Flagship Pharmacy',
    summary: 'Exact full-stack reference layout: oversized hero, 4 pastel cards, interactive standards, step guide, stock & FAQ',
  },
  {
    id: 'hospital-clinical',
    name: 'Hospital Formulary',
    summary: 'Reference layout prioritized for clinical stock & PTR/PTC inspection right below the 4-card compliance strip',
  },
  {
    id: 'modern-trust',
    name: 'Modern Bento & Process',
    summary: 'Reference bento system with responsive mobile stock cards, tabbed pharmacist showcase & step-by-step accordion',
  },
  {
    id: 'compact-ledger',
    name: 'Compact 4G Audit',
    summary: 'Streamlined high-speed audit edition placing verification tiles and searchable stock above the fold',
  },
  {
    id: 'hindi-bilingual',
    name: 'Hindi Bilingual',
    summary: 'हिन्दी + English bilingual edition of the flagship pharmacy layout with Devanagari labels & FAQs',
  },
];

export const MOCK_STORES = {
  'agra/demo-sharma-medical': {
    storeId: 'rx-up-agr-001',
    storeName: 'Sharma Medical & Surgical Store',
    storeType: 'retail',
    templateId: 'classic-medical',
    colorTheme: 'clinical-emerald',
    city: 'Agra',
    citySlug: 'agra',
    locality: 'Sanjay Place',
    storeSlug: 'demo-sharma-medical',
    postalCode: '282002',
    address:
      'Shop No. G-14, Block 42, Sanjay Place Commercial Complex, Agra, Uttar Pradesh 282002',
    coordinates: { lat: 27.1983, lng: 78.0061 },
    phone: '+91 98370 42180',
    timings: '08:30 AM – 10:30 PM (Open Daily)',
    establishedYear: '2011',
    storeImageUrl:
      'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1600&q=85',
    drugLicense: {
      form20: 'UP/AGR/20/2024/004812',
      form21: 'UP/AGR/21/2024/004813',
      holderName: 'Rajesh Kumar Sharma',
      issuedBy: 'Licensing Authority, FSDA Agra Division',
      validUntil: '2029-03-31',
    },
    pharmacist: {
      name: 'Anurag Mishra, B.Pharm',
      qualification: 'B.Pharm — Dr. A.P.J. Abdul Kalam Technical University',
      uppcRegNo: 'UPPC-84729',
      photoUrl:
        'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85',
    },
    lastStockUpdatedAt: '2026-12-25T10:30:00+05:30',
    stock: [
      {
        id: 'ret-1',
        brandName: 'Augmentin 625 Duo Tablet',
        genericName: 'Amoxycillin (500mg) + Clavulanic Acid (125mg)',
        manufacturer: 'GlaxoSmithKline Pharmaceuticals',
        category: 'Antibiotics',
        isGeneric: false,
        packSize: 'Strip of 10 Tablets',
        availability: 'In Stock',
        mrp: 223.85,
      },
      {
        id: 'ret-2',
        brandName: 'Dolo 650 Tablet',
        genericName: 'Paracetamol (650mg)',
        manufacturer: 'Micro Labs Ltd',
        category: 'Analgesics & Fever',
        isGeneric: false,
        packSize: 'Strip of 15 Tablets',
        availability: 'In Stock',
        mrp: 33.75,
      },
      {
        id: 'ret-3',
        brandName: 'Pan-D Capsule PR',
        genericName: 'Pantoprazole (40mg) + Domperidone (30mg SR)',
        manufacturer: 'Alkem Laboratories',
        category: 'Gastro Care',
        isGeneric: false,
        packSize: 'Strip of 15 Capsules',
        availability: 'In Stock',
        mrp: 210.0,
      },
      {
        id: 'ret-4',
        brandName: 'Telma 40 Tablet',
        genericName: 'Telmisartan (40mg)',
        manufacturer: 'Glenmark Pharmaceuticals',
        category: 'Cardiac Care',
        isGeneric: false,
        packSize: 'Strip of 15 Tablets',
        availability: 'In Stock',
        mrp: 186.5,
      },
      {
        id: 'ret-5',
        brandName: 'Glycomet-GP 2 Tablet',
        genericName: 'Glimepiride (2mg) + Metformin (500mg SR)',
        manufacturer: 'USV Pvt Ltd',
        category: 'Diabetes Care',
        isGeneric: false,
        packSize: 'Strip of 15 Tablets',
        availability: 'In Stock',
        mrp: 214.0,
      },
      {
        id: 'ret-6',
        brandName: 'Azithral 500 Tablet',
        genericName: 'Azithromycin (500mg)',
        manufacturer: 'Alembic Pharmaceuticals',
        category: 'Antibiotics',
        isGeneric: false,
        packSize: 'Strip of 5 Tablets',
        availability: 'In Stock',
        mrp: 119.5,
      },
      {
        id: 'ret-7',
        brandName: 'Montair LC Tablet',
        genericName: 'Montelukast (10mg) + Levocetirizine (5mg)',
        manufacturer: 'Cipla Ltd',
        category: 'Respiratory',
        isGeneric: false,
        packSize: 'Strip of 15 Tablets',
        availability: 'In Stock',
        mrp: 312.0,
      },
      {
        id: 'ret-8',
        brandName: 'Ecosprin 75 Tablet',
        genericName: 'Aspirin (75mg Gastro-Resistant)',
        manufacturer: 'USV Pvt Ltd',
        category: 'Cardiac Care',
        isGeneric: false,
        packSize: 'Strip of 14 Tablets',
        availability: 'In Stock',
        mrp: 5.48,
      },
      {
        id: 'ret-9',
        brandName: 'Shelcal 500 Tablet',
        genericName: 'Calcium (500mg) + Vitamin D3 (250 IU)',
        manufacturer: 'Torrent Pharmaceuticals',
        category: 'Supplements',
        isGeneric: false,
        packSize: 'Strip of 15 Tablets',
        availability: 'In Stock',
        mrp: 144.3,
      },
      {
        id: 'ret-10',
        brandName: 'Atorva 10 Tablet',
        genericName: 'Atorvastatin (10mg)',
        manufacturer: 'Zydus Cadila',
        category: 'Cardiac Care',
        isGeneric: false,
        packSize: 'Strip of 15 Tablets',
        availability: 'In Stock',
        mrp: 108.4,
      },
      {
        id: 'ret-11',
        brandName: 'Thyronorm 50mcg Tablet',
        genericName: 'Thyroxine Sodium (50mcg)',
        manufacturer: 'Abbott India',
        category: 'Endocrine',
        isGeneric: false,
        packSize: 'Bottle of 120 Tablets',
        availability: 'In Stock',
        mrp: 196.2,
      },
      {
        id: 'ret-12',
        brandName: 'Lantus SoloStar 100 IU/ml Pen',
        genericName: 'Insulin Glargine (100 IU/ml)',
        manufacturer: 'Sanofi India',
        category: 'Diabetes Care',
        isGeneric: false,
        packSize: '1 Prefilled Pen (3ml)',
        availability: 'Limited Stock',
        mrp: 635.0,
      },
      {
        id: 'ret-13',
        brandName: 'Paracetamol IP 500mg (Jan Aushadhi)',
        genericName: 'Paracetamol (500mg)',
        manufacturer: 'BPPI / Jan Aushadhi',
        category: 'Analgesics & Fever',
        isGeneric: true,
        packSize: 'Strip of 10 Tablets',
        availability: 'In Stock',
        mrp: 9.0,
      },
      {
        id: 'ret-14',
        brandName: 'Metformin Hydrochloride 500mg SR',
        genericName: 'Metformin (500mg Sustained Release)',
        manufacturer: 'Zeelab Pharmacy Generic',
        category: 'Diabetes Care',
        isGeneric: true,
        packSize: 'Strip of 10 Tablets',
        availability: 'In Stock',
        mrp: 14.5,
      },
      {
        id: 'ret-15',
        brandName: 'Allegra 120mg Tablet',
        genericName: 'Fexofenadine (120mg)',
        manufacturer: 'Sanofi India',
        category: 'Respiratory',
        isGeneric: false,
        packSize: 'Strip of 10 Tablets',
        availability: 'In Stock',
        mrp: 229.6,
      },
      {
        id: 'ret-16',
        brandName: 'Taxim-O 200 Tablet',
        genericName: 'Cefixime (200mg)',
        manufacturer: 'Alkem Laboratories',
        category: 'Antibiotics',
        isGeneric: false,
        packSize: 'Strip of 10 Tablets',
        availability: 'Limited Stock',
        mrp: 109.25,
      },
      {
        id: 'ret-17',
        brandName: 'Pantoprazole 40mg Gastro-Resistant',
        genericName: 'Pantoprazole Sodium (40mg)',
        manufacturer: 'Cipla Generic Division',
        category: 'Gastro Care',
        isGeneric: true,
        packSize: 'Strip of 10 Tablets',
        availability: 'In Stock',
        mrp: 22.0,
      },
      {
        id: 'ret-18',
        brandName: 'Concor 5 Tablet',
        genericName: 'Bisoprolol Fumarate (5mg)',
        manufacturer: 'Merck Ltd',
        category: 'Cardiac Care',
        isGeneric: false,
        packSize: 'Strip of 10 Tablets',
        availability: 'Out of Stock',
        mrp: 118.0,
      },
    ],
  },
  'agra/demo-agra-hospital': {
    storeId: 'rx-up-agr-002',
    storeName: 'Agra Multi-Specialty Hospital Pharmacy',
    storeType: 'hospital',
    templateId: 'hospital-clinical',
    colorTheme: 'trust-navy',
    city: 'Agra',
    citySlug: 'agra',
    locality: 'Delhi Gate',
    storeSlug: 'demo-agra-hospital',
    postalCode: '282005',
    address:
      'Ground Floor, Clinical Block-A, 100 Feet Road, Dayalbagh, Agra, Uttar Pradesh 282005',
    coordinates: { lat: 27.2266, lng: 78.0119 },
    phone: '+91 562 257 8940',
    timings: '24×7 Emergency & Inpatient Formulary',
    establishedYear: '2016',
    storeImageUrl:
      'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1600&q=85',
    drugLicense: {
      form20: 'UP/AGR/20/2023/001945',
      form21: 'UP/AGR/21/2023/001946',
      holderName: 'Dayalbagh Healthcare Trust',
      issuedBy: 'Licensing Authority, FSDA Agra Division',
      validUntil: '2028-11-15',
    },
    pharmacist: {
      name: 'Priya Saxena, M.Pharm',
      qualification: 'M.Pharm (Clinical Pharmacy Practice)',
      uppcRegNo: 'UPPC-61204',
      photoUrl:
        'https://images.unsplash.com/photo-1659353888906-adb3e0041693?auto=format&fit=crop&w=900&q=85',
    },
    lastStockUpdatedAt: '2026-12-26T18:15:00+05:30',
    stock: [
      {
        id: 'hosp-1',
        brandName: 'Meronem 1g Injection',
        genericName: 'Meropenem (1000mg IV)',
        manufacturer: 'AstraZeneca Pharma India',
        category: 'Critical Care IV',
        isGeneric: false,
        packSize: '1 Vial (1g)',
        availability: 'In Stock',
        ptr: 1840.0,
        ptc: 2495.0,
      },
      {
        id: 'hosp-2',
        brandName: 'Monocef 1g Injection',
        genericName: 'Ceftriaxone Sodium (1g)',
        manufacturer: 'Aristo Pharmaceuticals',
        category: 'Antibiotics IV',
        isGeneric: false,
        packSize: '1 Vial + Sterile Water',
        availability: 'In Stock',
        ptr: 42.6,
        ptc: 64.95,
      },
      {
        id: 'hosp-3',
        brandName: 'Clexane 40mg/0.4ml PFS',
        genericName: 'Enoxaparin Sodium (40mg)',
        manufacturer: 'Sanofi India',
        category: 'Cardiac & Anticoagulant',
        isGeneric: false,
        packSize: '1 Prefilled Syringe',
        availability: 'In Stock',
        ptr: 312.5,
        ptc: 425.0,
      },
      {
        id: 'hosp-4',
        brandName: 'Piptaz 4.5g Injection',
        genericName: 'Piperacillin (4g) + Tazobactam (0.5g)',
        manufacturer: 'Cipla Ltd',
        category: 'Critical Care IV',
        isGeneric: false,
        packSize: '1 Vial (4.5g)',
        availability: 'In Stock',
        ptr: 348.0,
        ptc: 512.0,
      },
      {
        id: 'hosp-5',
        brandName: 'Human Actrapid 40 IU/ml',
        genericName: 'Insulin Human Soluble (40 IU/ml)',
        manufacturer: 'Novo Nordisk India',
        category: 'Diabetes Care',
        isGeneric: false,
        packSize: '10ml Vial',
        availability: 'In Stock',
        ptr: 118.0,
        ptc: 158.4,
      },
      {
        id: 'hosp-6',
        brandName: 'Pantocid IV 40mg',
        genericName: 'Pantoprazole Sodium (40mg IV)',
        manufacturer: 'Sun Pharmaceutical Ind.',
        category: 'Gastro Care',
        isGeneric: false,
        packSize: '1 Vial',
        availability: 'In Stock',
        ptr: 34.2,
        ptc: 54.5,
      },
      {
        id: 'hosp-7',
        brandName: 'Paracetamol IV 100ml Infusion',
        genericName: 'Paracetamol (1000mg / 100ml)',
        manufacturer: 'Otsuka Pharmaceutical',
        category: 'Analgesics IV',
        isGeneric: true,
        packSize: '100ml Glass Bottle',
        availability: 'In Stock',
        ptr: 96.0,
        ptc: 175.0,
      },
      {
        id: 'hosp-8',
        brandName: 'Augmentin 1.2g IV Injection',
        genericName: 'Amoxycillin (1000mg) + Clavulanic Acid (200mg)',
        manufacturer: 'GlaxoSmithKline Pharmaceuticals',
        category: 'Antibiotics IV',
        isGeneric: false,
        packSize: '1 Vial (1.2g)',
        availability: 'In Stock',
        ptr: 104.5,
        ptc: 148.2,
      },
      {
        id: 'hosp-9',
        brandName: 'Noradrenaline 2mg/2ml Ampoule',
        genericName: 'Norepinephrine Bitartrate (2mg)',
        manufacturer: 'Neon Laboratories',
        category: 'ICU Emergency',
        isGeneric: true,
        packSize: '2ml Ampoule',
        availability: 'In Stock',
        ptr: 29.8,
        ptc: 52.0,
      },
      {
        id: 'hosp-10',
        brandName: 'Alburel 20% Solution 100ml',
        genericName: 'Human Albumin (20% w/v)',
        manufacturer: 'Reliance Life Sciences',
        category: 'Critical Care IV',
        isGeneric: false,
        packSize: '100ml Vial',
        availability: 'Limited Stock',
        ptr: 3650.0,
        ptc: 4950.0,
      },
      {
        id: 'hosp-11',
        brandName: 'Emset 2mg/ml Injection',
        genericName: 'Ondansetron (4mg / 2ml)',
        manufacturer: 'Cipla Ltd',
        category: 'Gastro Care',
        isGeneric: false,
        packSize: '2ml Ampoule',
        availability: 'In Stock',
        ptr: 9.4,
        ptc: 14.2,
      },
      {
        id: 'hosp-12',
        brandName: 'Atropine Sulphate 0.6mg/ml',
        genericName: 'Atropine Sulphate IP (0.6mg)',
        manufacturer: 'Samarth Life Sciences',
        category: 'ICU Emergency',
        isGeneric: true,
        packSize: '1ml Ampoule',
        availability: 'In Stock',
        ptr: 4.8,
        ptc: 9.1,
      },
      {
        id: 'hosp-13',
        brandName: 'Levofloxacin 500mg/100ml IV',
        genericName: 'Levofloxacin Hemihydrate (500mg)',
        manufacturer: 'Alembic Pharmaceuticals',
        category: 'Antibiotics IV',
        isGeneric: true,
        packSize: '100ml Infusion Bag',
        availability: 'In Stock',
        ptr: 41.0,
        ptc: 89.0,
      },
      {
        id: 'hosp-14',
        brandName: 'Azithromycin 500mg Tablet IP',
        genericName: 'Azithromycin (500mg)',
        manufacturer: 'Hetero Healthcare Generic',
        category: 'Oral Formulary',
        isGeneric: true,
        packSize: 'Strip of 5 Tablets',
        availability: 'In Stock',
        ptr: 32.5,
        ptc: 78.0,
      },
      {
        id: 'hosp-15',
        brandName: 'Amlodipine 5mg Tablet IP',
        genericName: 'Amlodipine Besylate (5mg)',
        manufacturer: 'Cadila Generic',
        category: 'Cardiac & Anticoagulant',
        isGeneric: true,
        packSize: 'Strip of 14 Tablets',
        availability: 'In Stock',
        ptr: 8.2,
        ptc: 24.0,
      },
      {
        id: 'hosp-16',
        brandName: 'Losartan Potassium 50mg IP',
        genericName: 'Losartan (50mg)',
        manufacturer: 'Torrent Generic',
        category: 'Cardiac & Anticoagulant',
        isGeneric: true,
        packSize: 'Strip of 15 Tablets',
        availability: 'In Stock',
        ptr: 18.6,
        ptc: 48.5,
      },
      {
        id: 'hosp-17',
        brandName: 'Clexane 60mg/0.6ml PFS',
        genericName: 'Enoxaparin Sodium (60mg)',
        manufacturer: 'Sanofi India',
        category: 'Cardiac & Anticoagulant',
        isGeneric: false,
        packSize: '1 Prefilled Syringe',
        availability: 'Limited Stock',
        ptr: 465.0,
        ptc: 625.0,
      },
      {
        id: 'hosp-18',
        brandName: 'Tazact 4.5g Injection',
        genericName: 'Piperacillin + Tazobactam (4.5g)',
        manufacturer: 'USV Pvt Ltd',
        category: 'Critical Care IV',
        isGeneric: false,
        packSize: '1 Vial',
        availability: 'Out of Stock',
        ptr: 360.0,
        ptc: 528.0,
      },
    ],
  },
};

async function fetchPublicJson(path, { signal } = {}) {
  const init = {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  };

  try {
    return await fetch(`${API_BASE_URL}${path}`, init);
  } catch (networkErr) {
    if (networkErr.name === 'AbortError') throw networkErr;
    if (API_BASE_URL === 'https://api.rxassure.store') {
      return fetch(`${RENDER_API_URL}${path}`, init);
    }
    throw networkErr;
  }
}

/**
 * Fetch public directory of active UPFSDA pharmacies.
 */
export async function fetchPublicStores({ signal } = {}) {
  if (USE_MOCK_API) {
    return Object.values(MOCK_STORES).map(sanitizeStoreForCompliance);
  }

  const response = await fetchPublicJson('/api/public/stores', { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch pharmacy directory (${response.status})`);
  }

  const data = await response.json();
  const rawList = Array.isArray(data) ? data : data.stores || [];
  return rawList.map(sanitizeStoreForCompliance);
}

/**
 * Fetch pharmacy profile and weekly medicine stock by city & storeSlug.
 * Uses MOCK_STORES only when VITE_USE_MOCK_API=true, otherwise calls backend API.
 */
export async function fetchStoreData(city, storeSlug, { signal } = {}) {
  const normalizedCity = String(city || '').trim().toLowerCase();
  const normalizedSlug = String(storeSlug || '').trim().toLowerCase();
  const lookupKey = `${normalizedCity}/${normalizedSlug}`;

  if (USE_MOCK_API) {
    const match = MOCK_STORES[lookupKey];
    if (!match) {
      const error = new Error(`No verified UPFSDA pharmacy found at /${lookupKey}`);
      error.status = 404;
      throw error;
    }
    return sanitizeStoreForCompliance(match);
  }

  const response = await fetchPublicJson(
    `/api/public/stores/${encodeURIComponent(normalizedCity)}/${encodeURIComponent(
      normalizedSlug
    )}`,
    { signal }
  );

  if (!response.ok) {
    const error = new Error(
      response.status === 404
        ? 'Pharmacy storefront not found'
        : `Failed to fetch store data (${response.status})`
    );
    error.status = response.status;
    throw error;
  }

  const data = await response.json();
  const rawStore = data?.store
    ? { ...data.store, stock: data.stock ?? data.store.stock ?? [] }
    : data;
  return sanitizeStoreForCompliance(rawStore);
}

async function postPublicJson(path, payload) {
  const init = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  };

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, init);
  } catch (networkErr) {
    if (API_BASE_URL === 'https://api.rxassure.store') {
      response = await fetch(`${RENDER_API_URL}${path}`, init);
    } else {
      throw new Error(
        `Unable to reach RxAssure server (${API_BASE_URL}). Please try again shortly.`,
        { cause: networkErr }
      );
    }
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Submission failed (${response.status}).`);
  }
  return data;
}

/**
 * Upload an image for the 5-step public website draft wizard (JPG, PNG, WebP up to 10 MB).
 */
export async function uploadIntakePhoto(file, category = 'intake') {
  if (!file) throw new Error('Please choose an image file.');
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (file.type && !allowedTypes.includes(file.type)) {
    throw new Error('Please upload a JPG, PNG, or WebP photograph.');
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('Image must be 10 MB or smaller.');
  }

  if (USE_MOCK_API) {
    return {
      url: `https://res.cloudinary.com/demo/image/upload/rxassure-${Date.now()}.jpg`,
    };
  }

  const formData = new FormData();
  formData.append('photo', file);
  formData.append('category', category);

  const response = await fetch(`${API_BASE_URL}/api/public/intake/upload`, {
    method: 'POST',
    body: formData,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Image upload failed (${response.status}).`);
  }
  return { url: data.url || data.secureUrl };
}

/**
 * Save 5-step Pharmacy Website Draft Request into MongoDB.
 */
export async function submitDraftRequest(payload) {
  if (USE_MOCK_API) {
    return {
      message: 'Website draft request saved (Mock Mode).',
      draftRequest: {
        id: `mock-draft-${Date.now()}`,
        referenceId: `RXD-MOCK-${String(Date.now()).slice(-4)}`,
        status: 'new',
        deliveryChannel: payload.deliveryChannel || 'whatsapp',
        createdAt: new Date().toISOString(),
      },
    };
  }
  return postPublicJson('/api/public/draft-requests', payload);
}

/**
 * Save general Enquiry Form submission into MongoDB.
 */
export async function submitEnquiry(payload) {
  if (USE_MOCK_API) {
    return {
      message: 'Enquiry saved (Mock Mode).',
      enquiry: {
        id: `mock-enq-${Date.now()}`,
        referenceId: `RXE-MOCK-${String(Date.now()).slice(-4)}`,
        status: 'new',
        createdAt: new Date().toISOString(),
      },
    };
  }
  return postPublicJson('/api/public/enquiries', payload);
}
