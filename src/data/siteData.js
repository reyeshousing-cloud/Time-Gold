export const BRAND = {
  name: 'TIMEGOLD BUILDING & INTERIOR DECORATION',
  shortName: 'TIMEGOLD',
  phoneDisplay: '07067624349',
  phoneHref: 'tel:+2347067624349',
  whatsappBase: 'https://wa.me/2347067624349',
  whatsappDefaultMessage:
    'Hello TIMEGOLD, I am interested in your building and interior decoration services. I would like to make an enquiry.',
  emailPlaceholder: 'hello@timegoldinteriors.ng',
  location: 'Lagos, Nigeria',
  studioHours: 'Mon – Sat · 8:30 AM – 6:00 PM WAT',
};

export function getWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(customMessage || BRAND.whatsappDefaultMessage);
  return `${BRAND.whatsappBase}?text=${text}`;
}

export const IMAGES = {
  heroLiving: '/src/assets/images/hero_luxury_living_room_1796013561994.jpg',
  masterBedroom: '/src/assets/images/interior_master_bedroom_1796013563318.jpg',
  modernKitchen: '/src/assets/images/interior_modern_kitchen_1796013563574.jpg',
  executiveOffice: '/src/assets/images/interior_executive_office_1796013564576.jpg',
  luxuryVilla: '/src/assets/images/exterior_luxury_villa_1796013564105.jpg',
  africanContemporary: '/src/assets/images/interior_african_contemporary_1796013565312.jpg',
};

export const TRUST_BENEFITS = [
  {
    id: 'quality',
    icon: 'Award',
    title: 'Premium Quality',
    description: 'Exceptional materials and attention to detail.',
  },
  {
    id: 'craftsmanship',
    icon: 'Hammer',
    title: 'Expert Craftsmanship',
    description: 'Skilled professionals delivering outstanding results.',
  },
  {
    id: 'creative',
    icon: 'Compass',
    title: 'Creative Designs',
    description: 'Beautiful spaces designed around your lifestyle.',
  },
  {
    id: 'delivery',
    icon: 'Clock',
    title: 'Reliable Delivery',
    description: 'Professional service and commitment to deadlines.',
  },
];

export const SERVICES = [
  {
    slug: 'interior-decoration',
    title: 'Interior Decoration',
    shortDesc:
      'Curated furnishings, bespoke textiles, lighting, and decorative styling that bring warmth and timeless poise to every room.',
    image: IMAGES.heroLiving,
    category: 'Interiors',
    timeline: '4 – 10 Weeks',
    overview:
      'Our interior decoration practice shapes spaces that feel effortless yet deeply considered. From custom upholstery and sheer linen drapery to sculptural lighting, travertine surfaces, and curated Nigerian and international art, every layer is selected for proportion, tactility, and enduring calm.',
    deliverables: [
      'Comprehensive concept boards, colour palettes, and material sample boxes',
      'Custom furniture procurement, upholstery, and millwork coordination',
      'Statement chandelier, pendant, and ambient lighting curation',
      'Window treatments, bespoke rugs, artwork placement, and final styling',
    ],
    process: [
      { step: '01', title: 'Discovery & Spatial Audit', detail: 'Understanding your lifestyle, natural light patterns, and architectural envelope.' },
      { step: '02', title: 'Material & Furnishing Curation', detail: 'Sourcing fine fabrics, timber, stone, and artisan pieces tailored to your budget.' },
      { step: '03', title: 'Procurement & Trade Coordination', detail: 'Managing workshops, custom fabricators, and quality inspections across Lagos.' },
      { step: '04', title: 'White-Glove Installation', detail: 'Precision placement, art hanging, lighting calibration, and handover.' },
    ],
  },
  {
    slug: 'building-construction',
    title: 'Building Construction',
    shortDesc:
      'Structural integrity meets refined architectural execution—from foundation works to turnkey residential and commercial builds.',
    image: IMAGES.luxuryVilla,
    category: 'Construction',
    timeline: '6 – 18 Months',
    overview:
      'TIMEGOLD executes ground-up residential villas, multi-unit apartments, and commercial buildings across Lagos with disciplined engineering oversight. We bridge structural robustness suited to Nigeria’s coastal climate with refined exterior cladding, glazing, and luxury interior readiness.',
    deliverables: [
      'Substructure and reinforced concrete structural framing with soil-tested foundations',
      'Architectural masonry, waterproofing, and thermal roof insulation',
      'MEP engineering (plumbing, electrical conduits, HVAC ducting, smart automation)',
      'Exterior travertine cladding, weather-resistant stucco, and anodized glazing',
    ],
    process: [
      { step: '01', title: 'Feasibility & Drawings Review', detail: 'Evaluating site soil reports, structural calculations, and Lagos regulatory permits.' },
      { step: '02', title: 'Structured Site Mobilization', detail: 'Transparent bill of quantities, milestone scheduling, and certified material sourcing.' },
      { step: '03', title: 'Supervised Structural & MEP Execution', detail: 'Daily site engineering supervision and photographic milestone reporting.' },
      { step: '04', title: 'Architectural Finishing & Commissioning', detail: 'Snag-free interior and exterior handover ready for occupancy.' },
    ],
  },
  {
    slug: 'residential-interior-design',
    title: 'Residential Interior Design',
    shortDesc:
      'Serene bedrooms, gourmet kitchens, and warm living sanctuaries tailored to how modern Lagos families live and entertain.',
    image: IMAGES.masterBedroom,
    category: 'Interiors',
    timeline: '6 – 14 Weeks',
    overview:
      'Every residence deserves a rhythm that restores you. We design cohesive whole-home environments—integrating bespoke kitchens, serene primary suites, family lounges, and guest quarters with unified finishes and ergonomic flow.',
    deliverables: [
      'Full 2D space layouts and photorealistic 3D interior visualizations',
      'Bespoke wardrobe, kitchen cabinetry, and vanity joinery specifications',
      'Tile, natural stone, hardwood, and lighting fixture schedules',
      'Turnkey execution from bare shell to move-in ready comfort',
    ],
    process: [
      { step: '01', title: 'Lifestyle Brief', detail: 'Mapping daily routines, entertaining needs, and storage requirements.' },
      { step: '02', title: '3D Design Visualization', detail: 'Walk through every room in realistic lighting before construction begins.' },
      { step: '03', title: 'Joinery & Surface Craft', detail: 'Precision kitchen islands, fluted wall panels, and stone countertops.' },
      { step: '04', title: 'Final Styling & Handover', detail: 'Every cushion, fixture, and surface finished to international standards.' },
    ],
  },
  {
    slug: 'office-interior-design',
    title: 'Office Interior Design',
    shortDesc:
      'Executive suites, collaborative studios, and commercial headquarters designed for focus, prestige, and brand clarity.',
    image: IMAGES.executiveOffice,
    category: 'Commercial',
    timeline: '6 – 12 Weeks',
    overview:
      'We transform corporate workplaces across Victoria Island, Ikoyi, and Lekki into composed, high-performing environments. Acoustic wall paneling, ergonomic zoning, executive boardrooms, and refined reception lobbies communicate quiet authority to every visitor.',
    deliverables: [
      'Workplace zoning, acoustic treatment, and circulation planning',
      'Custom reception desks, boardroom tables, and concealed storage walls',
      'Task and circadian architectural lighting plans',
      'Brand-aligned material palette and executive furniture sourcing',
    ],
    process: [
      { step: '01', title: 'Headcount & Workflow Audit', detail: 'Balancing private focus rooms, meeting suites, and open team zones.' },
      { step: '02', title: 'Acoustic & Lighting Design', detail: 'Reducing noise transfer while maximizing natural daylight.' },
      { step: '03', title: 'Fit-Out Execution', detail: 'Clean, scheduled commercial fit-out minimizing operational downtime.' },
      { step: '04', title: 'Commissioning', detail: 'Testing AV integration, power outlets, and ergonomic workstations.' },
    ],
  },
  {
    slug: 'renovation-remodeling',
    title: 'Renovation & Remodeling',
    shortDesc:
      'Thoughtful structural reconfiguration and contemporary upgrades that breathe new life into older homes and commercial assets.',
    image: IMAGES.modernKitchen,
    category: 'Construction',
    timeline: '8 – 16 Weeks',
    overview:
      'Whether opening a compartmentalized floor plan into a sunlit kitchen-dining space or modernizing an entire duplex in Ikeja GRA or Ikoyi, our remodeling team handles demolition, structural reinforcement, damp proofing, and complete aesthetic renewal.',
    deliverables: [
      'Structural assessment and safe non-load-bearing wall reconfiguration',
      'Complete plumbing, electrical, and waterproofing modernization',
      'Kitchen, bathroom, and staircase architectural transformations',
      'New flooring, window replacements, and cohesive interior finishing',
    ],
    process: [
      { step: '01', title: 'Property Condition Survey', detail: 'Identifying damp, wiring, or structural priorities beneath the surface.' },
      { step: '02', title: 'Reconfiguration Blueprint', detail: 'Maximizing natural light, ceiling height, and usable square footage.' },
      { step: '03', title: 'Stripping & Rebuild', detail: 'Disciplined demolition, MEP upgrades, and fresh architectural surfaces.' },
      { step: '04', title: 'Quality Assurance', detail: 'Pressure testing, electrical certification, and spotless handover.' },
    ],
  },
  {
    slug: 'ceiling-pop-installation',
    title: 'Ceiling & POP Installation',
    shortDesc:
      'Architectural plaster of Paris ceilings, shadow-gap trims, acoustic bulkheads, and recessed warm LED cove lighting.',
    image: IMAGES.masterBedroom,
    category: 'Finishing',
    timeline: '2 – 5 Weeks',
    overview:
      'Ceilings define the architectural proportion and evening mood of a room. Our master POP artisans craft razor-sharp tray ceilings, minimalist shadow gaps, concealed curtain pelmets, and integrated cove lighting channels free of cracks or uneven joints.',
    deliverables: [
      'Custom multi-tier POP, gypsum board, and acoustic ceiling designs',
      'Concealed curtain tracks and indirect LED cove lighting channels',
      'Moisture-resistant bathroom and kitchen ceiling boards',
      'Precision laser-leveled framing and glass-smooth skim finishing',
    ],
    process: [
      { step: '01', title: 'Reflected Ceiling Plan', detail: 'Coordinating AC vents, speakers, chandeliers, and recessed downlights.' },
      { step: '02', title: 'Laser-Leveled Framing', detail: 'Installing galvanized suspension channels for long-term stability.' },
      { step: '03', title: 'Artisan Casting & Screeding', detail: 'Crisp edges, balanced proportions, and seamless jointing.' },
      { step: '04', title: 'Lighting Integration', detail: 'Fitting warm 2700K–3000K strips and glare-free spotlights.' },
    ],
  },
  {
    slug: 'painting-wall-finishing',
    title: 'Painting & Wall Finishing',
    shortDesc:
      'Velvety limewash, Venetian plaster, fluted timber cladding, and flawless satin finishes built for lasting elegance.',
    image: IMAGES.africanContemporary,
    category: 'Finishing',
    timeline: '1 – 4 Weeks',
    overview:
      'Wall surfaces are the quiet backdrop of luxury living. We elevate walls beyond standard paint—offering mirror-smooth POP screeding, breathable matte mineral paints, artisanal limewash textures, wall moldings, and fluted oak feature paneling.',
    deliverables: [
      'Multi-coat POP screeding and primer preparation for zero surface waves',
      'Luxury matte, washable satin, and textured Venetian/limewash finishes',
      'Architectural wall paneling, picture-frame moldings, and fluted timber',
      'Exterior weather-shield coatings engineered for Lagos humidity',
    ],
    process: [
      { step: '01', title: 'Surface Prep & Damp Check', detail: 'Treating moisture, hairline cracks, and uneven plaster before priming.' },
      { step: '02', title: 'Sample Patch Testing', detail: 'Reviewing paint tones in your room’s actual morning and evening light.' },
      { step: '03', title: 'Precision Application', detail: 'Masking, multi-stage sanding, and clean brush/roller/trowel craft.' },
      { step: '04', title: 'Detail Inspection', detail: 'Raking-light inspection across every wall and trim corner.' },
    ],
  },
  {
    slug: 'space-planning-consultation',
    title: 'Space Planning & Consultation',
    shortDesc:
      'Strategic architectural layouts, furniture flow optimization, and pre-construction advisory before you commit capital.',
    image: IMAGES.modernKitchen,
    category: 'Advisory',
    timeline: '1 – 3 Weeks',
    overview:
      'Great interiors begin long before paint touches the wall. Our space planning and design consultations help homeowners, developers, and corporate teams unlock awkward floor plans, verify furniture clearances, and establish realistic budgets and material specifications.',
    deliverables: [
      'Measured spatial survey and optimized 2D furniture & circulation plans',
      'Natural daylight, ventilation, and sightline optimization',
      'Preliminary finish schedule and realistic budget guidance',
      'Actionable roadmap for phased renovation or turnkey build',
    ],
    process: [
      { step: '01', title: 'Site Walkthrough or Plan Review', detail: 'Analyzing architectural drawings or measuring existing rooms.' },
      { step: '02', title: 'Layout Options', detail: 'Exploring two to three spatial configurations for flow and function.' },
      { step: '03', title: 'Material & Budget Alignment', detail: 'Recommending smart investments that maximize architectural value.' },
      { step: '04', title: 'Consultation Dossier', detail: 'You receive clear drawings and next steps ready for execution.' },
    ],
  },
];

export const PROJECTS = [
  {
    slug: 'ikoyi-skyline-penthouse',
    title: 'Ikoyi Waterfront Living Suite',
    category: 'Interior Design',
    filterTags: ['Residential', 'Interior Design'],
    style: 'Scandinavian',
    location: 'Old Ikoyi, Lagos',
    year: '2026',
    area: '420 sqm',
    duration: '12 Weeks',
    heroImage: IMAGES.heroLiving,
    gallery: [IMAGES.heroLiving, IMAGES.modernKitchen, IMAGES.masterBedroom],
    summary:
      'A sunlit waterfront residence reimagined with curved cream bouclé seating, honed travertine surfaces, sheer linen drapery, and sculptural brass lighting.',
    challenge:
      'The apartment featured fragmented sightlines and harsh artificial lighting that obscured the lagoon breeze and afternoon sun.',
    solution:
      'We opened the main living axis, introduced floor-to-ceiling sheer cream drapery to soften glare, paired custom travertine coffee tables with organic indoor foliage, and layered warm architectural lighting.',
    highlights: [
      'Custom curved cream bouclé sofa and woven natural jute flooring',
      'Minimalist limewash plaster feature art and concealed curtain pelmets',
      'Integrated indoor botanical styling framing the terrace doors',
    ],
  },
  {
    slug: 'lekki-travertine-villa',
    title: 'Lekki Travertine Villa',
    category: 'Building Projects',
    filterTags: ['Residential', 'Building Projects'],
    style: 'Contemporary Luxury',
    location: 'Lekki Phase 1, Lagos',
    year: '2026',
    area: '680 sqm',
    duration: '14 Months',
    heroImage: IMAGES.luxuryVilla,
    gallery: [IMAGES.luxuryVilla, IMAGES.heroLiving, IMAGES.modernKitchen],
    summary:
      'Ground-up construction and architectural finishing of a five-bedroom contemporary villa featuring warm travertine stone cladding and cantilevered terraces.',
    challenge:
      'Delivering crisp cantilevered geometry and coastal weather resilience on a compact urban plot while maintaining indoor-outdoor privacy.',
    solution:
      'Our structural team engineered deep raft foundations and balanced cantilevers, clad the primary volume in sealed natural travertine, and wrapped the soffits in warm recessed LED channels.',
    highlights: [
      'Full structural build, MEP engineering, and tropical pool courtyard',
      'Bronze-framed floor-to-ceiling thermal glazing',
      'Turnkey interior decoration across all living suites',
    ],
  },
  {
    slug: 'victoria-island-executive-suite',
    title: 'Victoria Island Advisory Studio',
    category: 'Commercial',
    filterTags: ['Commercial', 'Interior Design'],
    style: 'Modern Minimalist',
    location: 'Victoria Island, Lagos',
    year: '2026',
    area: '310 sqm',
    duration: '9 Weeks',
    heroImage: IMAGES.executiveOffice,
    gallery: [IMAGES.executiveOffice, IMAGES.heroLiving],
    summary:
      'An executive commercial fit-out combining fluted warm oak paneling, travertine stone desks, and acoustic tranquility above the Victoria Island skyline.',
    challenge:
      'Transforming an echoing glass-curtain commercial shell into an intimate, high-trust headquarters for private client meetings.',
    solution:
      'We wrapped perimeter storage in floor-to-ceiling fluted oak acoustic joinery, paired solid travertine desk pedestals with walnut tops, and introduced warm recessed cove lighting.',
    highlights: [
      'Custom fluted oak storage walls with integrated warm display shelving',
      'Travertine and walnut executive desk crafted with concealed cable channels',
      'Bouclé client lounge seating for relaxed private consultations',
    ],
  },
  {
    slug: 'banana-island-primary-suite',
    title: 'Banana Island Sanctuary Suite',
    category: 'Residential',
    filterTags: ['Residential', 'Interior Design'],
    style: 'Classic Elegance',
    location: 'Banana Island, Lagos',
    year: '2025',
    area: '145 sqm',
    duration: '8 Weeks',
    heroImage: IMAGES.masterBedroom,
    gallery: [IMAGES.masterBedroom, IMAGES.heroLiving, IMAGES.africanContemporary],
    summary:
      'A tranquil primary bedroom renovation showcasing custom walnut wall paneling with brass inlays, tiered POP cove ceilings, and layered linen textures.',
    challenge:
      'An oversized master suite felt cavernous and lacked warmth, storage balance, and cohesive evening illumination.',
    solution:
      'We anchored the room with full-height walnut paneling accented by delicate champagne brass strips, built a stepped POP ceiling with warm perimeter lighting, and added fluted travertine bedside tables.',
    highlights: [
      'Laser-leveled recessed POP ceiling with dimmable 2700K cove lighting',
      'Walnut architectural headboard wall with brushed brass trim',
      'Custom cream upholstered bed and quiet reading nook',
    ],
  },
  {
    slug: 'ikeja-gra-culinary-kitchen',
    title: 'Ikeja GRA Culinary Kitchen',
    category: 'Residential',
    filterTags: ['Residential', 'Interior Design'],
    style: 'Scandinavian',
    location: 'Ikeja GRA, Lagos',
    year: '2026',
    area: '95 sqm',
    duration: '7 Weeks',
    heroImage: IMAGES.modernKitchen,
    gallery: [IMAGES.modernKitchen, IMAGES.heroLiving, IMAGES.luxuryVilla],
    summary:
      'Complete kitchen and dining remodeling featuring matte taupe cabinetry, natural oak upper shelves, and a monolithic travertine waterfall island.',
    challenge:
      'A dark, closed-off kitchen separated the host from dining guests and suffered from dated cabinetry and poor ventilation.',
    solution:
      'We removed the dividing partition, installed steel-framed garden windows, and anchored the room with a vein-matched travertine island and warm brass pendants.',
    highlights: [
      'Honed travertine waterfall island with mitered stone edges',
      'Matte warm taupe and natural oak bespoke joinery',
      'Herringbone oak flooring flowing seamlessly into the dining terrace',
    ],
  },
  {
    slug: 'vi-heritage-lounge',
    title: 'Afro-Modern Heritage Lounge',
    category: 'Interior Design',
    filterTags: ['Residential', 'Interior Design'],
    style: 'Modern African Interiors',
    location: 'Ikoyi, Lagos',
    year: '2026',
    area: '160 sqm',
    duration: '6 Weeks',
    heroImage: IMAGES.africanContemporary,
    gallery: [IMAGES.africanContemporary, IMAGES.heroLiving, IMAGES.masterBedroom],
    summary:
      'A dialogue between contemporary Scandinavian restraint and Nigerian craft—featuring carved walnut chairs, woven textile tapestries, and limewash plaster.',
    challenge:
      'Honoring rich West African craftsmanship without slipping into heavy, cluttered visual styling.',
    solution:
      'We kept the architectural shell serene with hand-troweled ivory limewash walls, then curated sculptural terracotta ceramics, hand-woven neutral wall hangings, and carved Nigerian timber chairs.',
    highlights: [
      'Hand-carved Nigerian walnut accent armchairs with cream linen cushions',
      'Bespoke woven textile art and artisan terracotta vessels',
      'Brushed brass drum side tables and natural jute area rug',
    ],
  },
];

export const INTERIOR_STYLES = [
  {
    id: 'modern-minimalist',
    title: 'Modern Minimalist',
    subtitle: 'Clean lines, calm proportions, purposeful restraint',
    image: IMAGES.modernKitchen,
  },
  {
    id: 'contemporary-luxury',
    title: 'Contemporary Luxury',
    subtitle: 'Natural stone, brass accents, architectural poise',
    image: IMAGES.luxuryVilla,
  },
  {
    id: 'scandinavian',
    title: 'Scandinavian',
    subtitle: 'Warm ivory tones, organic timber, abundant daylight',
    image: IMAGES.heroLiving,
  },
  {
    id: 'classic-elegance',
    title: 'Classic Elegance',
    subtitle: 'Walnut paneling, tiered POP ceilings, timeless comfort',
    image: IMAGES.masterBedroom,
  },
  {
    id: 'modern-african',
    title: 'Modern African Interiors',
    subtitle: 'Carved hardwood, woven textiles, limewash warmth',
    image: IMAGES.africanContemporary,
  },
];

export const WHY_CHOOSE_US = [
  {
    icon: 'ShieldCheck',
    title: 'Quality Workmanship',
    description:
      'From structural concrete to delicate cabinet joinery, every millimeter is checked against rigorous quality benchmarks.',
  },
  {
    icon: 'Sparkles',
    title: 'Creative Design Solutions',
    description:
      'We solve real spatial challenges—maximizing natural light, storage, and effortless circulation in every floor plan.',
  },
  {
    icon: 'Users',
    title: 'Professional Team',
    description:
      'Architects, site engineers, POP artisans, and interior stylists collaborating seamlessly under one roof.',
  },
  {
    icon: 'Ruler',
    title: 'Attention to Detail',
    description:
      'Shadow-gap ceiling trims, mitered stone edges, and hand-matched timber veneers that elevate the entire space.',
  },
  {
    icon: 'HeartHandshake',
    title: 'Customer Satisfaction',
    description:
      'Clear communication, transparent bills of quantities, and responsive walkthroughs at every milestone.',
  },
  {
    icon: 'CalendarCheck',
    title: 'Reliable Project Delivery',
    description:
      'Structured schedules and disciplined procurement so your home or office is handed over on time.',
  },
];

export const SAMPLE_TESTIMONIALS = [
  {
    id: 'sample-1',
    quote:
      'TIMEGOLD transformed our bare-shell apartment in Ikoyi into a calm, sunlit sanctuary. Their POP ceiling finishing and custom kitchen joinery exceeded every expectation.',
    author: 'Adebayo & Folake O.',
    projectType: 'Sample Review · Full Residential Interior Design, Ikoyi',
  },
  {
    id: 'sample-2',
    quote:
      'What stood out most was their discipline on site. Weekly progress updates were accurate, material quality never dropped, and our Victoria Island office opened right on schedule.',
    author: 'Chinedu K., Managing Partner',
    projectType: 'Sample Review · Executive Office Fit-Out, Victoria Island',
  },
  {
    id: 'sample-3',
    quote:
      'From structural remodeling in Lekki to selecting the final linen curtains and travertine tables, TIMEGOLD handled both construction and interior styling with rare taste.',
    author: 'Tosin A.',
    projectType: 'Sample Review · Villa Remodeling & Decoration, Lekki Phase 1',
  },
];

export const BLOG_ARTICLES = [
  {
    slug: '2026-interior-design-trends-in-nigeria',
    title: '2026 Interior Design Trends in Nigeria',
    category: 'Design Trends',
    date: 'November 2026',
    readTime: '5 min read',
    author: 'TIMEGOLD Editorial Studio',
    image: IMAGES.heroLiving,
    excerpt:
      'Why Lagos homeowners are moving away from overly ornate gloss finishes toward warm minimalism, natural travertine, and Afro-Scandinavian calm.',
    sections: [
      {
        heading: 'The Shift Toward Quiet, Sunlit Luxury',
        body: 'Across Ikoyi, Victoria Island, and Lekki, residential and commercial interiors in 2026 are embracing tactile warmth over visual noise. Rather than high-gloss tiles and heavy chandelier excesses, discerning clients are requesting matte limewash walls, warm ivory bouclé seating, and natural stone surfaces that age gracefully.',
      },
      {
        heading: 'Local Craft Meets Scandinavian Proportion',
        body: 'One of the most compelling movements in Nigerian interiors today is the marriage of Scandinavian spatial clarity with bespoke West African craftsmanship. Hand-carved Nigerian walnut armchairs, woven neutral textiles, and terracotta vessels feel effortlessly contemporary when framed against calm cream plaster and sheer linen curtains.',
      },
      {
        heading: 'Architectural Lighting & Recessed POP',
        body: 'Lighting is no longer an afterthought. Multi-layered lighting—combining hidden LED cove channels inside precision POP ceilings, warm 2700K wall sconces, and a single sculptural pendant—creates hotel-caliber ambiance after dusk while preserving clean ceiling lines by day.',
      },
    ],
  },
  {
    slug: 'how-to-transform-your-living-room-on-a-budget',
    title: 'How to Transform Your Living Room on a Budget',
    category: 'Interior Tips',
    date: 'October 2026',
    readTime: '4 min read',
    author: 'TIMEGOLD Editorial Studio',
    image: IMAGES.africanContemporary,
    excerpt:
      'Strategic, high-impact upgrades—from repainting in warm ivory to upgrading curtains and lighting—that elevate a sitting room without full demolition.',
    sections: [
      {
        heading: '1. Start With Wall Preparation & A Cohesive Neutral Coat',
        body: 'Nothing refreshes a room faster than properly screeded walls finished in a warm ivory or soft cream matte paint. Investing in wall preparation eliminates uneven shadows and instantly makes existing furniture look more refined.',
      },
      {
        heading: '2. Hang Floor-to-Ceiling Linen Curtains',
        body: 'Mounting curtain tracks as close to the ceiling as possible—ideally tucked behind a clean POP pelmet—draws the eye upward and creates the illusion of taller architecture. Sheer ivory drapery filters harsh afternoon sun into a soft editorial glow.',
      },
      {
        heading: '3. Edit Clutter and Anchor With One Large Rug',
        body: 'Instead of scattering several small accent pieces, ground your seating around a generously sized natural jute or woven wool rug so the front legs of every sofa and armchair rest comfortably on it.',
      },
    ],
  },
  {
    slug: 'modern-luxury-interior-design-ideas',
    title: 'Modern Luxury Interior Design Ideas',
    category: 'Architecture & Styling',
    date: 'October 2026',
    readTime: '6 min read',
    author: 'TIMEGOLD Editorial Studio',
    image: IMAGES.masterBedroom,
    excerpt:
      'Explore how fluted timber paneling, honed natural stone, and bespoke joinery create understated elegance in bedrooms, kitchens, and lounges.',
    sections: [
      {
        heading: 'Custom Wall Paneling & Brass Inlays',
        body: 'Full-height walnut or oak paneling behind a headboard or television wall brings immediate architectural depth. Adding subtle brushed champagne brass inlays creates refined rhythm without overwhelming the room.',
      },
      {
        heading: 'Mitered Stone Islands & Integrated Appliances',
        body: 'In modern kitchens, waterfall travertine or quartz islands with concealed cabinetry handles turn food preparation areas into social centerpieces worthy of formal entertaining.',
      },
      {
        heading: 'Indoor Botanicals as Living Sculpture',
        body: 'A mature fiddle-leaf fig or olive tree in a handcrafted terracotta or stone planter introduces organic movement and softens sharp architectural corners.',
      },
    ],
  },
  {
    slug: 'choosing-the-right-colours-for-your-home',
    title: 'Choosing the Right Colours for Your Home',
    category: 'Colour & Materials',
    date: 'September 2026',
    readTime: '5 min read',
    author: 'TIMEGOLD Editorial Studio',
    image: IMAGES.modernKitchen,
    excerpt:
      'How to balance warm ivory, soft cream, taupe, and rich timber undertones under Lagos’s bright tropical daylight.',
    sections: [
      {
        heading: 'Test Paint Against Tropical Sunlight',
        body: 'Nigeria’s equatorial daylight has strong golden warmth. Cool grey paints often read unexpectedly sterile or bluish indoors, whereas warm ivory (#F8F5F0), soft cream (#F2EAE0), and muted taupe (#A58F79) harmonize naturally with sunlight and wood grain.',
      },
      {
        heading: 'Follow the 60-30-10 Palette Balance',
        body: 'Keep 60% of the room in serene light neutrals (walls, ceilings, large upholstery), 30% in mid-tone textures (oak, walnut, travertine, jute), and reserve 10% for deep accents like dark espresso bronze frames or sculptural ceramics.',
      },
    ],
  },
  {
    slug: 'things-to-consider-before-starting-a-building-project',
    title: 'Things to Consider Before Starting a Building Project',
    category: 'Building Advisory',
    date: 'August 2026',
    readTime: '7 min read',
    author: 'TIMEGOLD Engineering Desk',
    image: IMAGES.luxuryVilla,
    excerpt:
      'Essential structural, financial, and architectural checklists for homeowners planning a new build or major renovation in Lagos.',
    sections: [
      {
        heading: 'Geotechnical Soil Testing & Foundation Engineering',
        body: 'Especially across coastal corridors like Lekki, Ikoyi, and Victoria Island, never begin foundation work without a certified soil test. Proper piling or reinforced raft foundations protect your interior finishes from settlement cracks years later.',
      },
      {
        heading: 'Integrate Interior Design Early in Construction',
        body: 'Involving your interior decoration team before electrical and plumbing first-fix saves costly rework. Ceiling lighting points, concealed curtain pockets, kitchen island plumbing, and AC drain lines should be coordinated on paper before concrete is poured.',
      },
      {
        heading: 'Work From a Detailed Bill of Quantities & Milestone Schedule',
        body: 'Transparent material specifications and staged inspections keep both quality and budgets predictable from foundation through final handover.',
      },
    ],
  },
];
