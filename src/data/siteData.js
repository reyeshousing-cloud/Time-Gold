export const BRAND = {
  name: 'Newage Home Property Investment',
  shortName: 'NEWAGE',
  phoneDisplay: '08095710460',
  phoneHref: 'tel:+2348095710460',
  whatsappBase: 'https://wa.me/2348095710460',
  whatsappDefaultMessage:
    'Hello Newage Home Property Investment, I am interested in your Lagos properties and real estate investment services. I would like to make an enquiry.',
  emailPlaceholder: 'hello@newagehomeproperty.ng',
  location: 'Lagos, Nigeria',
  officeHours: 'Mon – Sat · 8:30 AM – 6:00 PM WAT',
};

export function getWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(customMessage || BRAND.whatsappDefaultMessage);
  return `${BRAND.whatsappBase}?text=${text}`;
}

export const IMAGES = {
  heroEstate: '/src/assets/images/realestate_hero_estate_1796219395268.jpg',
  commercialBuilding: '/src/assets/images/realestate_commercial_building_1796219393975.jpg',
  gatedDuplexes: '/src/assets/images/realestate_gated_duplexes_1796219394815.jpg',
  waterfrontTowers: '/src/assets/images/realestate_waterfront_towers_1796219394510.jpg',
  luxuryVilla: '/src/assets/images/exterior_luxury_villa_1796013564105.jpg',
  interiorLiving: '/src/assets/images/hero_luxury_living_room_1796013561994.jpg',
  interiorBedroom: '/src/assets/images/interior_master_bedroom_1796013563318.jpg',
  interiorKitchen: '/src/assets/images/interior_modern_kitchen_1796013563574.jpg',
  interiorOffice: '/src/assets/images/interior_executive_office_1796013564576.jpg',
};

export const TRUST_BENEFITS = [
  {
    id: 'titles',
    icon: 'ShieldCheck',
    title: 'Verified Titles',
    description: "Thorough due diligence on C of O, Governor's Consent, and surveys.",
  },
  {
    id: 'locations',
    icon: 'MapPin',
    title: 'Prime Locations',
    description: 'Curated residential and commercial assets in Ikoyi, VI, and Lekki.',
  },
  {
    id: 'returns',
    icon: 'TrendingUp',
    title: 'Strong Appreciation',
    description: 'High-yield properties selected for lasting capital growth.',
  },
  {
    id: 'handover',
    icon: 'KeyRound',
    title: 'Seamless Handover',
    description: 'Transparent documentation, flexible milestones, and prompt closing.',
  },
];

export const SERVICES = [
  {
    slug: 'property-sales-acquisitions',
    title: 'Property Sales & Acquisitions',
    shortDesc:
      'Private brokerage for luxury detached homes, terrace duplexes, and waterfront apartments across Lagos’s finest neighbourhoods.',
    image: IMAGES.heroEstate,
    category: 'Brokerage',
    timeline: '2 – 6 Weeks Closing',
    overview:
      'Whether acquiring a primary family residence in Old Ikoyi or an income-producing duplex in Lekki Phase 1, Newage Home Property Investment represents buyers with discretion, market precision, and strict title verification before any commitment is made.',
    deliverables: [
      'Tailored property shortlists matched to your neighbourhood and budget brief',
      'Private guided viewings and independent structural condition inspections',
      'Comparable market valuation analysis and price negotiation',
      'Coordination of Deed of Assignment, receipts, and handover keys',
    ],
    process: [
      { step: '01', title: 'Acquisition Brief', detail: 'Defining your preferred Lagos corridor, property type, and investment horizon.' },
      { step: '02', title: 'Curated Private Viewings', detail: 'Inspecting pre-vetted residences and off-market listings at your convenience.' },
      { step: '03', title: 'Title Search & Negotiation', detail: 'Verifying land registry records and securing favourable purchase terms.' },
      { step: '04', title: 'Closing & Key Handover', detail: 'Executing transfer instruments and welcoming you into your new property.' },
    ],
  },
  {
    slug: 'real-estate-investment-advisory',
    title: 'Real Estate Investment Advisory',
    shortDesc:
      'Data-backed portfolio strategy for high-yield rental assets, land banking, and long-term capital appreciation in Nigeria.',
    image: IMAGES.waterfrontTowers,
    category: 'Investment',
    timeline: 'Ongoing Advisory',
    overview:
      'We help local and diaspora investors deploy capital safely into Nigerian real estate. From short-let waterfront apartments with strong occupancy to high-growth commercial corridors, our advisory desk models projected yields, exit liquidity, and holding costs clearly.',
    deliverables: [
      'Corridor growth briefs across Ikoyi, Victoria Island, Lekki, and Ikeja',
      'Projected net rental yield and capital appreciation modeling',
      'Risk assessment covering developer track record and title perfection',
      'Structured entry and exit portfolio reviews for individual and corporate buyers',
    ],
    process: [
      { step: '01', title: 'Capital & Yield Goals', detail: 'Aligning cashflow expectations, risk tolerance, and holding period.' },
      { step: '02', title: 'Asset Underwriting', detail: 'Stress-testing rental comparables, service charges, and occupancy rates.' },
      { step: '03', title: 'Acquisition Structuring', detail: 'Negotiating staged developer payment plans or bulk unit discounts.' },
      { step: '04', title: 'Yield Optimization', detail: 'Connecting assets to vetted corporate tenants and facility management.' },
    ],
  },
  {
    slug: 'residential-estate-development',
    title: 'Residential Estate Development',
    shortDesc:
      'Turnkey gated communities, terrace duplexes, and contemporary villas built with enduring infrastructure and modern finishes.',
    image: IMAGES.gatedDuplexes,
    category: 'Development',
    timeline: '12 – 24 Months',
    overview:
      'Newage Home Property Investment conceives and delivers modern gated residential developments engineered for Lagos’s coastal terrain. Every estate prioritizes raised drainage infrastructure, reliable power integration, 24-hour perimeter security, and timeless architecture.',
    deliverables: [
      'Master-planned gated compounds with paved access roads and storm drainage',
      'Piled or reinforced raft foundations certified by geotechnical engineers',
      'Contemporary residential units with generous natural daylight and parking',
      'Dedicated water treatment, power infrastructure, and estate management setup',
    ],
    process: [
      { step: '01', title: 'Site Acquisition & Masterplan', detail: 'Securing prime titled acreage and designing balanced estate layouts.' },
      { step: '02', title: 'Engineering & Approvals', detail: 'Completing soil tests, structural drawings, and Lagos building permits.' },
      { step: '03', title: 'Phased Construction', detail: 'Delivering durable structures with transparent milestone updates for buyers.' },
      { step: '04', title: 'Estate Commissioning', detail: 'Handover of homes alongside active resident facility management.' },
    ],
  },
  {
    slug: 'commercial-real-estate',
    title: 'Commercial Real Estate',
    shortDesc:
      'Grade-A office floors, retail plazas, and mixed-use investment properties positioned in high-footfall business districts.',
    image: IMAGES.commercialBuilding,
    category: 'Commercial',
    timeline: '4 – 10 Weeks',
    overview:
      'From corporate headquarters in Victoria Island to neighbourhood retail hubs along the Lekki-Epe corridor, we broker, lease, and structure commercial assets built for institutional-grade tenants and predictable annual lease income.',
    deliverables: [
      'Office building acquisitions, corporate lease placements, and renewals',
      'Tenant mix planning and anchor lease structuring for retail plazas',
      'Parking ratio, elevator capacity, and power-cost efficiency reviews',
      'Commercial valuation and institutional buyer representation',
    ],
    process: [
      { step: '01', title: 'Commercial Mandate', detail: 'Identifying floorplate size, zoning needs, or target cap-rate returns.' },
      { step: '02', title: 'Location & Footfall Audit', detail: 'Evaluating road access, visibility, and neighbouring corporate anchors.' },
      { step: '03', title: 'Lease or Purchase Terms', detail: 'Structuring multi-year escalations, fit-out periods, and covenants.' },
      { step: '04', title: 'Transaction Closing', detail: 'Coordinating legal review, security deposits, and premises handover.' },
    ],
  },
  {
    slug: 'luxury-rentals-leasing',
    title: 'Luxury Rentals & Leasing',
    shortDesc:
      'Executive residences, serviced apartments, and corporate housing placements for families and expatriate executives.',
    image: IMAGES.luxuryVilla,
    category: 'Leasing',
    timeline: '1 – 3 Weeks',
    overview:
      'Finding a well-maintained home in Lagos with transparent service-charge accounting shouldn’t be stressful. We match discerning tenants and multinational companies with verified apartments, penthouses, and detached homes backed by responsive landlord coordination.',
    deliverables: [
      'Vetted executive homes and waterfront apartments ready for immediate move-in',
      'Clear breakdown of annual rent, service charges, and power tariffs',
      'Fair, legally sound tenancy agreements protecting both landlord and tenant',
      'Pre-move-in snag inspection and inventory documentation',
    ],
    process: [
      { step: '01', title: 'Tenant Requirement Brief', detail: 'Matching commute, school proximity, security, and bedroom requirements.' },
      { step: '02', title: 'Verified Inspections', detail: 'Touring genuine listings with transparent terms and zero hidden surprises.' },
      { step: '03', title: 'Tenancy Structuring', detail: 'Finalizing lease covenants, inventory lists, and service schedules.' },
      { step: '04', title: 'Move-In Support', detail: 'Coordinating key collection, estate access passes, and utility setup.' },
    ],
  },
  {
    slug: 'land-acquisition-title-verification',
    title: 'Land Acquisition & Title Verification',
    shortDesc:
      'Secure residential and commercial plots backed by independent Lagos Land Registry charting and title perfection.',
    image: IMAGES.heroEstate,
    category: 'Advisory',
    timeline: '2 – 4 Weeks',
    overview:
      'Safe land acquisition is the foundation of every successful property investment. Before you pay a deposit, our legal and survey partners verify coordinates at Alausa Land Registry, confirm excision or Governor’s Consent status, and protect you from encumbrances.',
    deliverables: [
      'GIS coordinate charting to confirm plots sit outside government acquisition',
      'Verified inspection of Certificate of Occupancy, Gazette, or Governor’s Consent',
      'Physical beacon verification, perimeter fencing, and possession security',
      'Guidance through Governor’s Consent perfection and land use charges',
    ],
    process: [
      { step: '01', title: 'Survey Collection', detail: 'Obtaining certified survey coordinates prior to any financial commitment.' },
      { step: '02', title: 'Registry & Physical Search', detail: 'Charting at the Surveyor-General’s office and checking local history.' },
      { step: '03', title: 'Escrow & Documentation', detail: 'Drafting water-tight Deeds of Assignment and Contract of Sale.' },
      { step: '04', title: 'Possession & Perfection', detail: 'Securing physical possession and initiating Governor’s Consent filing.' },
    ],
  },
  {
    slug: 'property-facility-management',
    title: 'Property & Facility Management',
    shortDesc:
      'End-to-end tenant management, preventive maintenance, rent collection, and asset preservation for property owners.',
    image: IMAGES.gatedDuplexes,
    category: 'Management',
    timeline: 'Annual Retainer',
    overview:
      'Protect the long-term value and steady income of your Lagos properties without daily operational headaches. Our management desk oversees tenant vetting, timely rent remittances, preventive MEP servicing, and quarterly condition audits.',
    deliverables: [
      'Rigorous tenant background screening and timely lease renewal tracking',
      'Scheduled generator, elevator, pool, and AC preventive maintenance',
      'Transparent monthly financial statements and service-charge auditing',
      'Quarterly photo inspection reports for local and diaspora landlords',
    ],
    process: [
      { step: '01', title: 'Asset Onboarding Audit', detail: 'Documenting property condition, leases, and existing vendor contracts.' },
      { step: '02', title: 'Tenant & Vendor Alignment', detail: 'Establishing clear SLAs, house rules, and maintenance schedules.' },
      { step: '03', title: 'Active Rent & Upkeep', detail: 'Collecting rents promptly and resolving repairs before they escalate.' },
      { step: '04', title: 'Quarterly Reporting', detail: 'Delivering clear financial and physical status updates to owners.' },
    ],
  },
  {
    slug: 'off-plan-joint-venture',
    title: 'Off-Plan & Joint Venture Projects',
    shortDesc:
      'Structured off-plan unit purchases and landowner-developer joint ventures designed for above-market equity upside.',
    image: IMAGES.waterfrontTowers,
    category: 'Investment',
    timeline: 'Project-Based',
    overview:
      'Buying early in well-capitalized developments—or partnering prime land with proven construction funding—unlocks significant equity gains. Newage Home Property Investment structures transparent off-plan allocations and equitable joint venture frameworks.',
    deliverables: [
      'Pre-vetted off-plan developments with flexible 12–24 month payment plans',
      'Landowner-developer Joint Venture feasibility studies and equity sharing models',
      'Milestone-linked escrow protections and quarterly site progress audits',
      'Resale and post-completion rental placement support',
    ],
    process: [
      { step: '01', title: 'Feasibility & Valuation', detail: 'Assessing land equity, build budgets, and projected Gross Development Value.' },
      { step: '02', title: 'Legal Framework', detail: 'Drafting balanced development agreements with clear delivery timelines.' },
      { step: '03', title: 'Milestone Tracking', detail: 'Monitoring structural stages closely to safeguard investor equity.' },
      { step: '04', title: 'Handover or Exit', detail: 'Delivering completed units for rental yield or profitable resale.' },
    ],
  },
];

export const PROJECTS = [
  {
    slug: 'ikoyi-crown-detached-villa',
    title: 'Ikoyi Crown Detached Villa',
    category: 'Residential',
    filterTags: ['Residential', 'Investment'],
    propertyType: 'Detached Villas',
    location: 'Old Ikoyi, Lagos',
    price: '₦1,450,000,000',
    titleStatus: "Governor's Consent",
    year: '2026',
    area: '720 sqm Plot · 5 Beds',
    deliveryStatus: 'Move-In Ready',
    heroImage: IMAGES.heroEstate,
    gallery: [
      IMAGES.heroEstate,
      IMAGES.interiorLiving,
      IMAGES.interiorKitchen,
      IMAGES.interiorBedroom,
    ],
    summary:
      'An expansive five-bedroom contemporary detached residence inside a serene gated enclave in Old Ikoyi, complete with private swimming pool, cinema lounge, and staff quarters.',
    challenge:
      'Discerning families seeking Old Ikoyi privacy often struggle to find newly built residences that pair verified titles with generous natural light and paved street infrastructure.',
    solution:
      'Newage Home Property Investment secured this flagship residence featuring floor-to-ceiling bronze glazing, natural travertine stone cladding, a fitted German kitchen, and verified Governor’s Consent ready for immediate transfer.',
    highlights: [
      '5 en-suite bedrooms, double-volume living area, and private swimming pool',
      'Verified Governor’s Consent and Lagos State building completion certificate',
      '24-hour estate security, paved streetscape, and parking for 5 vehicles',
    ],
  },
  {
    slug: 'lekki-palm-terrace-residences',
    title: 'Lekki Palm Terrace Residences',
    category: 'Residential',
    filterTags: ['Residential', 'Investment'],
    propertyType: 'Terrace Duplexes',
    location: 'Lekki Phase 1, Lagos',
    price: '₦420,000,000',
    titleStatus: 'Certificate of Occupancy',
    year: '2026',
    area: '340 sqm · 4 Beds + BQ',
    deliveryStatus: '2 Units Available',
    heroImage: IMAGES.gatedDuplexes,
    gallery: [
      IMAGES.gatedDuplexes,
      IMAGES.interiorKitchen,
      IMAGES.interiorLiving,
    ],
    summary:
      'A boutique row of modern four-bedroom terrace and semi-detached duplexes in Lekki Phase 1 offering shaded carports, landscaped gardens, and high annual rental demand.',
    challenge:
      'Many terrace developments sacrifice outdoor greenery, parking clearance, and drainage elevation in order to maximize unit density.',
    solution:
      'This thoughtfully spaced community delivers wide interlock avenues, individual covered carports, elevated storm-water channels, and crisp sandstone facades with strong rental yield potential.',
    highlights: [
      '4 spacious en-suite bedrooms plus service quarters and private carport',
      'Projected net annual rental yield of 8.5% – 10% in Lekki Phase 1',
      'Certificate of Occupancy with flexible 6-month milestone structure',
    ],
  },
  {
    slug: 'victoria-island-commercial-plaza',
    title: 'Victoria Island Commercial Plaza',
    category: 'Commercial',
    filterTags: ['Commercial', 'Investment'],
    propertyType: 'Commercial Spaces',
    location: 'Victoria Island, Lagos',
    price: '₦3,800,000,000',
    titleStatus: 'Certificate of Occupancy',
    year: '2026',
    area: '3,400 sqm Net Lettable',
    deliveryStatus: '92% Tenanted',
    heroImage: IMAGES.commercialBuilding,
    gallery: [IMAGES.commercialBuilding, IMAGES.interiorOffice],
    summary:
      'A flagship Grade-A commercial office building in Victoria Island with bronze architectural sunshades, travertine podium lobby, basement parking, and institutional corporate tenants.',
    challenge:
      'Corporate investors seek commercial properties in Victoria Island with low vacancy risk, modern energy-efficient glazing, and clean title history.',
    solution:
      'Positioned along a prime Victoria Island arterial road, this asset combines double-glazed curtain walls, central HVAC, high-speed elevators, and multi-year blue-chip leases delivering immediate cashflow.',
    highlights: [
      '8 floors of column-free Grade-A office suites and ground-floor banking/retail bays',
      'Multi-year institutional leases generating predictable annual USD-indexed returns',
      'Dedicated multi-level parking, 24/7 power redundancy, and access control',
    ],
  },
  {
    slug: 'banana-island-waterfront-towers',
    title: 'Banana Island Lagoon Residences',
    category: 'Waterfront',
    filterTags: ['Residential', 'Waterfront', 'Investment'],
    propertyType: 'Waterfront Apartments',
    location: 'Banana Island, Lagos',
    price: '₦950,000,000',
    titleStatus: "Governor's Consent",
    year: '2026',
    area: '380 sqm · 4 Bed Sky Villa',
    deliveryStatus: 'Immediate Handover',
    heroImage: IMAGES.waterfrontTowers,
    gallery: [
      IMAGES.waterfrontTowers,
      IMAGES.interiorLiving,
      IMAGES.interiorBedroom,
    ],
    summary:
      'Cantilevered waterfront residences overlooking the Lagos Lagoon with resort-style infinity pool deck, private jetty access, concierge lobby, and sweeping sunset balconies.',
    challenge:
      'True waterfront apartments in Banana Island with uninterrupted lagoon frontage and resort-caliber resident amenities are tightly held and rarely come to market.',
    solution:
      'Newage Home Property Investment offers direct access to select high-floor residences featuring deep stone terraces, private elevator foyers, wellness spa facilities, and verified Governor’s Consent.',
    highlights: [
      'Unobstructed panoramic lagoon views from wrap-around travertine balconies',
      'Lagoon-edge infinity pool, resident fitness club, and 24-hour concierge',
      'Strong executive expatriate rental demand and enduring capital preservation',
    ],
  },
  {
    slug: 'lekki-peninsula-pool-villa',
    title: 'Lekki Peninsula Pool Villa',
    category: 'Residential',
    filterTags: ['Residential', 'Waterfront'],
    propertyType: 'Detached Villas',
    location: 'Chevron / Lekki, Lagos',
    price: '₦580,000,000',
    titleStatus: "Governor's Consent",
    year: '2026',
    area: '560 sqm · 5 Beds + Pool',
    deliveryStatus: 'Completed',
    heroImage: IMAGES.luxuryVilla,
    gallery: [
      IMAGES.luxuryVilla,
      IMAGES.interiorKitchen,
      IMAGES.interiorBedroom,
    ],
    summary:
      'A sleek modern five-bedroom detached pool villa featuring cantilevered balconies, warm travertine stone cladding, tropical courtyard landscaping, and smart home automation.',
    challenge:
      'Buyers relocating to the Lekki corridor want architectural distinction and outdoor leisure space without compromising on structural waterproofing or build quality.',
    solution:
      'Built on piled foundations with sealed travertine stone, thermal bronze-framed windows, and recessed exterior soffit lighting, this villa blends resort calm with everyday family functionality.',
    highlights: [
      'Private swimming pool, poolside lounge terrace, and tropical landscaping',
      'Automated lighting, CCTV perimeter monitoring, and fitted chef’s kitchen',
      'Ready Governor’s Consent and full structural completion documentation',
    ],
  },
  {
    slug: 'ikeja-gra-investment-suites',
    title: 'Ikeja GRA Executive Apartments',
    category: 'Investment',
    filterTags: ['Residential', 'Investment'],
    propertyType: 'Titled Investment Land',
    location: 'Ikeja GRA, Lagos',
    price: '₦290,000,000',
    titleStatus: 'Certificate of Occupancy',
    year: '2026',
    area: '260 sqm · 3 Bed + Study',
    deliveryStatus: 'Off-Plan & Ready Units',
    heroImage: IMAGES.interiorLiving,
    gallery: [
      IMAGES.interiorLiving,
      IMAGES.interiorBedroom,
      IMAGES.gatedDuplexes,
    ],
    summary:
      'High-demand mainland luxury apartments in tranquil Ikeja GRA tailored for corporate executives, airline crew leases, and long-term capital investors.',
    challenge:
      'Mainland investors frequently face limited supply of newly developed, institutionally managed apartment blocks near Murtala Muhammed International Airport.',
    solution:
      'Positioned minutes from Ikeja’s commercial and aviation hubs, these bright three-bedroom apartments combine low void rates, strong short-let yields, and C of O title security.',
    highlights: [
      '3 en-suite bedrooms, home office nook, and floor-to-ceiling balcony doors',
      'Ideal for corporate leasing and executive short-let portfolio returns',
      'Clean Certificate of Occupancy and dedicated facility management',
    ],
  },
];

export const PROPERTY_CATEGORIES = [
  {
    id: 'detached-villas',
    title: 'Detached Villas',
    subtitle: 'Private gated residences with pools & gardens',
    image: IMAGES.luxuryVilla,
  },
  {
    id: 'terrace-duplexes',
    title: 'Terrace Duplexes',
    subtitle: 'Modern family communities in Lekki & Ikoyi',
    image: IMAGES.gatedDuplexes,
  },
  {
    id: 'waterfront-apartments',
    title: 'Waterfront Apartments',
    subtitle: 'Lagoon-view towers & sky penthouses',
    image: IMAGES.waterfrontTowers,
  },
  {
    id: 'commercial-spaces',
    title: 'Commercial Spaces',
    subtitle: 'Grade-A offices & income-producing plazas',
    image: IMAGES.commercialBuilding,
  },
  {
    id: 'investment-land',
    title: 'Titled Investment Land',
    subtitle: 'Verified C of O plots in high-growth corridors',
    image: IMAGES.heroEstate,
  },
];

export const WHY_CHOOSE_US = [
  {
    icon: 'ShieldCheck',
    title: '100% Title Verification',
    description:
      'Every property undergoes independent Lagos Land Registry charting, C of O or Governor’s Consent checks, and encumbrance screening before listing.',
  },
  {
    icon: 'TrendingUp',
    title: 'High-Yield Asset Selection',
    description:
      'We focus on prime residential and commercial corridors with proven tenant demand, strong resale liquidity, and consistent capital growth.',
  },
  {
    icon: 'Users',
    title: 'Dedicated Property Advisors',
    description:
      'Experienced real estate brokers, investment analysts, and legal specialists guiding local and diaspora buyers seamlessly.',
  },
  {
    icon: 'FileCheck2',
    title: 'Transparent Documentation',
    description:
      'Clear pricing breakdowns, zero hidden agency surprises, and properly executed Deeds of Assignment and closing schedules.',
  },
  {
    icon: 'HeartHandshake',
    title: 'Diaspora-Friendly Process',
    description:
      'Live video inspections, verified escrow milestones, and regular development updates for Nigerians and investors abroad.',
  },
  {
    icon: 'KeyRound',
    title: 'Post-Purchase Support',
    description:
      'From Governor’s Consent perfection to corporate tenant placement and facility management, our relationship continues past closing.',
  },
];

export const SAMPLE_TESTIMONIALS = [
  {
    id: 'sample-1',
    quote:
      'Newage Home Property Investment handled our Ikoyi home purchase with remarkable diligence. Their title verification report gave our family complete peace of mind before closing.',
    author: 'Adebayo & Folake O.',
    projectType: 'Sample Review · 5-Bedroom Villa Acquisition, Old Ikoyi',
  },
  {
    id: 'sample-2',
    quote:
      'As a diaspora investor, I needed a team I could trust with live site updates and transparent milestone billing. My Lekki Phase 1 terrace unit was delivered on schedule and leased within weeks.',
    author: 'Chinedu K., Managing Partner',
    projectType: 'Sample Review · Investment Terrace Duplex, Lekki Phase 1',
  },
  {
    id: 'sample-3',
    quote:
      'From shortlisting Grade-A office floors in Victoria Island to negotiating multi-year corporate lease terms, Newage Home Property Investment executed every step professionally.',
    author: 'Tosin A.',
    projectType: 'Sample Review · Commercial Lease & Advisory, Victoria Island',
  },
];

export const BLOG_ARTICLES = [
  {
    slug: '2026-lagos-real-estate-investment-outlook',
    title: '2026 Lagos Real Estate Investment Outlook',
    category: 'Market Insights',
    date: 'November 2026',
    readTime: '5 min read',
    author: 'Newage Research Desk',
    image: IMAGES.heroEstate,
    excerpt:
      'Where smart property capital is flowing across Ikoyi, Victoria Island, and the Lekki corridor in 2026—and what drives resilient rental yields.',
    sections: [
      {
        heading: 'Flight to Quality & Verified Infrastructure',
        body: 'In 2026, discerning homebuyers and institutional investors in Lagos are prioritizing developments with elevated road drainage, dependable 24-hour power architecture, and clean perfected titles. Properties inside well-managed gated estates continue to outperform standalone builds in both occupancy and annual value appreciation.',
      },
      {
        heading: 'Waterfront & Terrace Duplex Demand',
        body: 'Four-bedroom terrace duplexes in Lekki Phase 1 and waterfront apartments in Ikoyi and Banana Island remain the strongest performers for rental yield, supported by multinational executives, returning diaspora families, and corporate housing contracts.',
      },
      {
        heading: 'Why Commercial Grade-A Space Is Tightening',
        body: 'With modern advisory firms, fintech teams, and international offices consolidating into Victoria Island, energy-efficient Grade-A office floors with generous parking and reliable access are commanding high retention and steady lease escalations.',
      },
    ],
  },
  {
    slug: 'c-of-o-vs-governors-consent-titles-explained',
    title: "C of O vs. Governor's Consent: Property Titles Explained",
    category: 'Legal & Titles',
    date: 'October 2026',
    readTime: '6 min read',
    author: 'Newage Advisory Desk',
    image: IMAGES.gatedDuplexes,
    excerpt:
      'A clear, practical guide for Lagos property buyers on understanding Certificates of Occupancy, Governor’s Consent, Registered Surveys, and Land Registry searches.',
    sections: [
      {
        heading: 'What a Certificate of Occupancy (C of O) Means',
        body: 'A Certificate of Occupancy is the foundational title issued by the State Government certifying statutory right of occupancy on a parcel of land for a 99-year lease term. It is the bedrock root of title when purchasing from an original allottee or developer.',
      },
      {
        heading: "Why Subsequent Buyers Need Governor's Consent",
        body: 'Under the Nigerian Land Use Act, once land with an existing C of O is sold or transferred to a new owner, the transaction must receive Governor’s Consent to legally perfect the transfer. Having perfected Governor’s Consent strengthens bankability, resale speed, and ownership protection.',
      },
      {
        heading: 'Never Skip Independent Coordinate Charting',
        body: 'Before making any purchase deposit, engage an independent surveyor to chart the property’s survey coordinates at the Lagos State Office of the Surveyor-General to confirm the land is free from government acquisition or right-of-way setbacks.',
      },
    ],
  },
  {
    slug: 'top-lagos-corridors-for-rental-yield',
    title: 'Top Residential Corridors in Lagos for Rental Yield',
    category: 'Investment Strategy',
    date: 'October 2026',
    readTime: '5 min read',
    author: 'Newage Research Desk',
    image: IMAGES.waterfrontTowers,
    excerpt:
      'Comparing entry prices, tenant demographics, and annual net rental returns across Old Ikoyi, Victoria Island, Lekki Phase 1, and Ikeja GRA.',
    sections: [
      {
        heading: 'Ikoyi & Banana Island: Wealth Preservation & Executive Leases',
        body: 'Ikoyi remains Nigeria’s premier address for capital preservation. While entry prices are highest, corporate multi-year leases and scarce waterfront supply protect long-term real value.',
      },
      {
        heading: 'Lekki Phase 1 & Victoria Island: Liquidity & High Occupancy',
        body: 'For investors targeting consistent annual cashflow, 3- and 4-bedroom apartments and terrace duplexes in Lekki Phase 1 and Victoria Island deliver rapid tenant absorption and strong resale liquidity.',
      },
      {
        heading: 'Ikeja GRA: Mainland Stability',
        body: 'Proximity to Murtala Muhammed International Airport and major mainland corporate hubs makes Ikeja GRA a dependable choice for long-stay executive residences.',
      },
    ],
  },
  {
    slug: 'checklist-before-buying-off-plan-home-nigeria',
    title: 'Smart Checklist Before Buying an Off-Plan Home in Nigeria',
    category: 'Buyer Guide',
    date: 'September 2026',
    readTime: '5 min read',
    author: 'Newage Advisory Desk',
    image: IMAGES.luxuryVilla,
    excerpt:
      'How to evaluate developer track records, milestone-linked payment plans, building approvals, and structural specifications before buying off-plan.',
    sections: [
      {
        heading: '1. Inspect Completed Projects by the Same Developer',
        body: 'Renders look impressive, but finished buildings tell the truth. Walk through a property the developer completed two or three years ago to check drainage, external paint durability, and estate maintenance.',
      },
      {
        heading: '2. Tie Installments to Construction Milestones',
        body: 'Structure your Contract of Sale so stage payments align with verifiable progress—foundation completion, decking, roofing, and finishing—rather than calendar dates alone.',
      },
      {
        heading: '3. Verify Planning Permits & Specifications',
        body: 'Confirm Lagos State building plan approval is in place and attach a detailed finishing schedule covering sanitary ware, windows, power backup, and cabinetry to your contract.',
      },
    ],
  },
  {
    slug: 'commercial-vs-residential-real-estate-portfolio',
    title: 'Commercial vs. Residential Real Estate: Balancing Your Portfolio',
    category: 'Commercial',
    date: 'August 2026',
    readTime: '6 min read',
    author: 'Newage Research Desk',
    image: IMAGES.commercialBuilding,
    excerpt:
      'Understanding lease stability, maintenance responsibilities, and capital growth differences between commercial offices and residential homes in Lagos.',
    sections: [
      {
        heading: 'Predictable Multi-Year Cashflow in Commercial Assets',
        body: 'Well-located commercial plazas and office floors typically secure 2-to-5-year corporate leases where tenants handle internal fit-out and upkeep, delivering predictable institutional cashflow.',
      },
      {
        heading: 'Resilient Liquidity in Residential Developments',
        body: 'Residential homes enjoy a broader buyer pool when you decide to exit, making a blend of residential terrace assets and commercial floors an ideal long-term wealth strategy.',
      },
    ],
  },
];
