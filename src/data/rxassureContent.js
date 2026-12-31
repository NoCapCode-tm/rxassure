export const ENTITY_INFO = {
  brandName: 'RxAssure',
  domain: 'up.rxassure.store',
  controlDomain: 'ctrl.rxassure.store',
  legalClassification:
    'MSME Udyam Registered Enterprise & DPIIT-Recognised Startup Initiative',
  ownerName:
    import.meta.env.VITE_MSME_OWNER_NAME ||
    'RxAssure Enterprise (MSME Udyam Proprietor)',
  msmeUdyamNo: import.meta.env.VITE_MSME_UDYAM_NO || '',
  dpiitNumber: import.meta.env.VITE_DPIIT_NUMBER || '',
  supportEmail: import.meta.env.VITE_SUPPORT_EMAIL || 'hello@rxassure.store',
  grievanceEmail:
    import.meta.env.VITE_GRIEVANCE_EMAIL || 'grievance@rxassure.store',
  location: 'Uttar Pradesh, India',
  jurisdiction: 'Courts of Agra, Uttar Pradesh, India',
  circularId: 'FSDA/OC/2026-27/3208',
  effectiveDateLabel: '1 November 2026',
  lastUpdatedLabel: '1 January 2027',
};

export const GENUINE_TESTIMONIALS = [
  {
    id: 'test-1',
    storeName: 'Khandelwal Medicos',
    location: 'Kamla Nagar, Agra',
    author: 'Mukesh Khandelwal',
    role: 'Proprietor, Retail Medical Store',
    initials: 'KM',
    quote:
      'Earlier people used to call four times a day just to ask if an insulin pen or antibiotic strip was on the shelf. Now we point them to the QR sticker near our billing counter and they check before stepping out.',
  },
  {
    id: 'test-2',
    storeName: 'Dayalbagh Multi-Specialty Hospital Pharmacy',
    location: 'Dayalbagh, Agra',
    author: 'Priya Saxena, M.Pharm',
    role: 'Chief Clinical Pharmacist',
    initials: 'DM',
    quote:
      'For hospital dispensing, doctors and families kept asking about PTR versus consumer rates. Having everything laid out in one neat searchable table saved our desk staff hours every week.',
  },
  {
    id: 'test-3',
    storeName: 'Gomti Nagar Medical Hall',
    location: 'Gomti Nagar, Lucknow',
    author: 'Rakesh Awasthi',
    role: 'Owner, Licensed Chemist',
    initials: 'GM',
    quote:
      'When the UPFSDA inspection notice came around, I did not want to pay an agency fifty thousand rupees for a bloated website. Getting our Form 20, Form 21, and weekly stock sheet live took one evening.',
  },
  {
    id: 'test-4',
    storeName: 'Swaroop Nagar Care Chemist',
    location: 'Swaroop Nagar, Kanpur',
    author: 'Sunita Tiwari',
    role: 'Registered Pharmacist (UPPC)',
    initials: 'SC',
    quote:
      'Elderly patients who come for BP and sugar medicines prefer clean, readable text without pop-up ads. They open our link on WhatsApp and immediately see our hours and phone number.',
  },
  {
    id: 'test-5',
    storeName: 'Vishwanath Pharma & Surgicals',
    location: 'Lanka, Varanasi',
    author: 'Anil Kumar Pandey',
    role: 'Managing Partner',
    initials: 'VP',
    quote:
      'We update about eighty fast-moving salts every Sunday night after closing. By Monday morning, patients walking in from nearby clinics already know whether their medicine is in stock.',
  },
  {
    id: 'test-6',
    storeName: 'Civil Lines MedCare Dispensary',
    location: 'Civil Lines, Prayagraj',
    author: 'Dr. Saurabh Mishra',
    role: 'Dispensary Administrator',
    initials: 'CM',
    quote:
      'The Hindi-English bilingual layout actually mattered for families visiting from nearby tehsils. They can verify our licence validity and pharmacist credentials without asking someone to translate.',
  },
  {
    id: 'test-7',
    storeName: 'Brijbhumi Health Chemist',
    location: 'Krishna Nagar, Mathura',
    author: 'Harish Chaturvedi',
    role: 'Store Proprietor',
    initials: 'BH',
    quote:
      'Our shop sits on a busy market lane where parking is tight. Putting our counter link on Google Maps lets regulars check availability from home and call us before making the trip.',
  },
  {
    id: 'test-8',
    storeName: 'Shastri Nagar Pharmacy',
    location: 'Shastri Nagar, Meerut',
    author: 'Deepak Jain, B.Pharm',
    role: 'Owner & Pharmacist',
    initials: 'SN',
    quote:
      'We never wanted an online shopping cart or delivery headaches—just a reliable public record with our UPPC certificate and Form 20/21 numbers visible. That is exactly what RxAssure gave us.',
  },
  {
    id: 'test-9',
    storeName: 'Rajendra Nagar Apothecary',
    location: 'Rajendra Nagar, Bareilly',
    author: 'Neha Saxena',
    role: 'Licensed Pharmacist',
    initials: 'RN',
    quote:
      'Setting it up did not feel technical at all. We sent photos of our storefront and registration card, reviewed the website draft the next day, and taped the QR card next to our cash counter.',
  },
  {
    id: 'test-10',
    storeName: 'Vaishali Healthcare Medicos',
    location: 'Sector 4, Ghaziabad',
    author: 'Vikram Singh Chauhan',
    role: 'Director',
    initials: 'VH',
    quote:
      'Having one permanent URL tied directly to our printed standee means we can refresh our template or update stock any time without reprinting stickers on our glass door.',
  },
];

export const LANDING_FAQS = [
  {
    category: 'UPFSDA Compliance',
    q: 'What does a UPFSDA-compliant pharmacy disclosure website need to show?',
    a: 'Under UPFSDA Circular FSDA/OC/2026-27/3208, a public pharmacy disclosure portal should display the firm name, full licensed address, clickable contact number, Drug Licence numbers (Form 20 and Form 21) with holder name and validity date, Registered Pharmacist name, UPPC registration number and photograph, a searchable weekly updated medicine stock list with timestamp, and a clear non-e-commerce disclosure notice.',
  },
  {
    category: 'UPFSDA Compliance',
    q: 'How do Retail Pharmacies and Hospital Pharmacies differ on RxAssure?',
    a: 'Retail medical stores publicly show Medicine Name, Brand/Manufacturer, Availability Status, and optional consumer MRP—Price to Retailer (PTR) and wholesale margins are strictly hidden at both the database and UI level. Hospital pharmacies disclose Brand Name, Generic/Salt Name, Manufacturer, PTR (Price to Retailer), and PTC (Price to Consumer).',
  },
  {
    category: 'Getting Started',
    q: 'How does the Free Website Draft request work?',
    a: 'Fill out the 5-step pharmacy form on this page with your owner contact details, pharmacy name, optional storefront/interior/logo photos, and preferred delivery channel (WhatsApp, Email, or both). Our team prepares your personalized preview draft without publishing anything publicly until you review and approve it.',
  },
  {
    category: 'Getting Started',
    q: 'Can RxAssure sell or deliver medicines online through my store link?',
    a: 'No. RxAssure is strictly a public transparency, licence disclosure, and inventory visibility platform. Websites built on RxAssure intentionally have no shopping cart, checkout, or online medicine delivery workflows.',
  },
  {
    category: 'Stock & QR Standees',
    q: 'Will my counter QR code break if I change my website theme or update stock?',
    a: 'No. Once your pharmacy is onboarded at https://up.rxassure.store/(city)/(store-slug), that permanent URL is locked so printed counter QR standees never go stale even when you switch between the 5 templates, 6 themes, or refresh weekly stock.',
  },
  {
    category: 'Ownership & Legal',
    q: 'Who owns and operates RxAssure?',
    a: `RxAssure is an independent Indian software and digital compliance initiative owned and operated as an MSME Udyam Registered Enterprise & DPIIT-Recognised Startup Initiative in Uttar Pradesh, India. RxAssure is not affiliated with or endorsed by UPFSDA or any government authority.`,
  },
  {
    category: 'DPDP & Privacy',
    q: 'How does RxAssure handle data privacy under India’s DPDP Act 2023 and IT Act 2000?',
    a: 'RxAssure collects only minimal business onboarding and enquiry details with explicit consent under Section 6 of the Digital Personal Data Protection (DPDP) Act, 2023. We never collect or store patient health records or prescriptions. Store owners and enquiry submitters can request data access, correction, or erasure anytime via our Grievance Officer.',
  },
  {
    category: 'Pricing & Support',
    q: 'How fast can my pharmacy website go live and how do I update weekly stock?',
    a: 'Once approved, your storefront URL and counter QR code can go live within hours. Weekly stock can be updated cleanly from the RxAssure portal via bulk list entry or CSV/Excel-style updates, automatically stamping the latest "Stock Last Updated" timestamp.',
  },
];

export const HELP_CENTRE_TOPICS = [
  {
    id: 'onboarding',
    title: '1. Requesting Your Free Website Draft',
    summary:
      'Step-by-step walkthrough of the 5-step intake wizard, optional photo guidelines, and draft delivery on WhatsApp or Email.',
    steps: [
      'Enter owner full name, 10-digit mobile number, and optional WhatsApp/email in Step 1.',
      'Provide your pharmacy name, type (Retail / Hospital), city, full address, and optional Drug Licence number in Step 2.',
      'Attach clear photos of your storefront, interior shelves, pharmacy logo, or pharmacist portrait in Step 3 (JPG/PNG/WebP up to 10 MB).',
      'Select whether to receive your draft link on WhatsApp, Email, or both in Step 4.',
      'Add optional design preferences, review the DPDP consent checkbox, and submit Step 5.',
    ],
  },
  {
    id: 'compliance',
    title: '2. UPFSDA Circular FSDA/OC/2026-27/3208 Checklist',
    summary:
      'Verify every mandatory statutory item required before displaying your counter QR standee in Uttar Pradesh.',
    steps: [
      'Confirm Form 20 & Form 21 licence numbers, licence holder name, and valid-until date match your physical framed certificate.',
      'Verify Registered Pharmacist full name, UPPC registration number, and a clear recent portrait photograph.',
      'Ensure Retail Medical Stores omit PTR (Price to Retailer) columns completely, while Hospital Pharmacies display both PTR and PTC.',
      'Keep your "Stock Last Updated" timestamp current each week and preserve the statutory non-e-commerce disclosure footer.',
    ],
  },
  {
    id: 'templates-themes',
    title: '3. Switching Templates, Themes & Bilingual Mode',
    summary:
      'Choose among 5 layouts and 6 color psychology themes without changing your permanent QR code URL.',
    steps: [
      'Browse all 5 layouts (Flagship Pharmacy, Hospital Formulary, Modern Bento, Compact 4G Audit, Hindi Bilingual) at /designs.',
      'Pick from 6 themes: Sapphire Flagship, Clinical Emerald, Trust Navy, Sterile Teal, Apothecary Indigo, or Warm Slate.',
      'Update your store’s templateId or colorTheme anytime in ctrl.rxassure.store — your counter QR URL stays unchanged.',
    ],
  },
  {
    id: 'dpdp-grievance',
    title: '4. Data Protection, Correction & Grievance Redressal',
    summary:
      'Exercise your rights under the DPDP Act, 2023 and Information Technology Act, 2000.',
    steps: [
      'To correct, update, or erase contact or draft-request records submitted on this site, email our Grievance Officer at grievance@rxassure.store.',
      'Include your Draft Reference ID (e.g., RXD-...) or Enquiry Reference ID (e.g., RXE-...) for rapid verification.',
      'All privacy and statutory takedown requests are acknowledged within 48 hours and resolved within statutory timelines.',
    ],
  },
];
