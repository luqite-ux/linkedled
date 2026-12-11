export const R2 = {
  logo: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/brand/logo.png',
  faviconIco: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/brand/favicon.ico',
  iconPng: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/brand/icon.png',
  appleIconPng: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/brand/apple-icon.png',
  banner1: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/banners/banner-01.jpg',
  banner2: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/banners/banner-02.jpg',
  banner3: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/banners/banner-03.jpg',
  facilityBuilding: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/facility/facility-01-building-exterior.png',
  facilityExtrusion: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/facility/facility-02-extrusion-line.png',
  facilityCuring: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/facility/facility-03-curing-racks.png',
  facilityWarehouse: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/facility/facility-04-warehouse.png',
  facilitySoldering: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/facility/facility-05-soldering-station.png',
  facilitySphere: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/facility/facility-06-integrating-sphere.png',
  facilitySmt: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/facility/facility-07-smt-line.png',
  facilityLobby: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/facility/facility-08-reception-lobby.png',
  glassFacadeWide: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/glass/glass-case-facade-wide.jpg',
  glassP04: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/glass/glass-p04.jpg',
  glassP06: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/glass/glass-p06.jpg',
  glassP08: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/glass/glass-p08.jpg',
  glassP10: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/glass/glass-p10.jpg',
  glassP10Lit: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/glass/glass-p10-lit.jpg',
  glassP16: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/glass/glass-p16.jpg',
  glassP16Day: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/glass/glass-p16-day.jpg',
  glassP25: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/glass/glass-p25.jpg',
  glassP30: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/glass/glass-p30.jpg',
  glassP50: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/glass/glass-p50.jpg',
  glassP60: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/glass/glass-p60.jpg',
  glassBund: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/glass/glass-static-bund-balustrade.jpg',
  glassSculptural: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/glass/glass-static-sculptural-wall.jpg',
  glassEtched: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/glass/glass-static-etched-panels.jpg',
  certUlMain: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/certifications/ul-e490306-certificate-main.jpg',
  certUlAddendum: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linkedled/assets/certifications/ul-e490306-certificate-addendum.jpg',
} as const

export const COMPANY = {
  legalName: 'KunShan LinkedLED Optoelectronics Co.,Ltd',
  brandName: 'LinkedLED',
  phone: '+86 13817689826',
  telHref: 'tel:+8613817689826',
  email: 'info@linkedled.com',
  address: 'No. 38 Weijing Road, Qiandeng Town, Kunshan, Jiangsu, China',
  shortAddress: 'Kunshan, Jiangsu, China',
  founded: 2015,
  uscc: '91320583330887732F',
} as const

export const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/cases', label: 'Cases' },
  { href: '/about', label: 'About' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
] as const

export interface HeroSlide {
  id: string
  src: string
  alt: string
  safeZone: 'left' | 'right'
  eyebrow: string
  headline: string
  supporting: string
  ctaLabel: string
  ctaHref: string
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'banner-01',
    src: R2.banner1,
    alt: 'Architectural building illuminated with linear LED contour lighting',
    safeZone: 'left',
    eyebrow: 'Kunshan OEM / ODM Optoelectronics Since 2015',
    headline: 'Architectural Linear LED & Smart Optoelectronic Glass',
    supporting:
      'Dual-color co-extruded IP67 silicone neon, aerospace aluminum luminaires, and high-transparency media glazing engineered in Kunshan.',
    ctaLabel: 'Explore Product Catalog',
    ctaHref: '/products',
  },
  {
    id: 'banner-02',
    src: R2.banner2,
    alt: 'Automated dual silicone extrusion line inside LinkedLED Kunshan plant',
    safeZone: 'right',
    eyebrow: '2,000 m² Factory · 4 Production Lines',
    headline: 'Automated Extrusion Lines & EVERFINE Photometry',
    supporting:
      '50,000 meters monthly strip capacity across dedicated SMT, co-extrusion, curing, and EVERFINE photometric testing workshops.',
    ctaLabel: 'Tour Factory & Lab',
    ctaHref: '/about',
  },
  {
    id: 'banner-03',
    src: R2.banner3,
    alt: 'Glowing silicone neon profiles, architectural glass panels, and outdoor LED fixtures',
    safeZone: 'left',
    eyebrow: 'IATF 16949 · ISO 9001 · UL / CE / RoHS',
    headline: 'Custom Wavelengths, Profiles & Laminated Facade Modules',
    supporting:
      'Trusted by appliance, elevator, transit, and European OEM integrators from 4.5 mm micro-neon up to 3,500 mm curtain glazing.',
    ctaLabel: 'Configure 3D & Request Quote',
    ctaHref: '#quote',
  },
]

export const KPI_METRICS = [
  { key: 'founded', target: 2015, from: 1995, separator: '', prefix: '', suffix: '', label: 'Founded in Kunshan', note: '10+ years of OEM lighting engineering' },
  { key: 'area', target: 2000, from: 1200, separator: ',', prefix: '', suffix: '+ m²', label: 'Facility Footprint', note: '3 workshops · 4 automated & custom lines' },
  { key: 'output', target: 50000, from: 32000, separator: ',', prefix: '', suffix: ' m/mo', label: 'Silicone Extrusion Capacity', note: '100 m MOQ per custom specification' },
  { key: 'dispatch', target: 15, from: 5, separator: '', prefix: '', suffix: '-Day', label: 'Standard Order Dispatch', note: '7-day standard sample preparation' },
] as const

export const INDUSTRIES = [
  {
    code: 'SECTOR 01',
    title: 'White Appliances',
    summary: 'Low-voltage DC12V/24V ultra-slim bare SMD & diffused silicone accent strips tailored for refrigeration interiors, range hoods, and architectural cabinetry.',
    keySpec: 'NFL01 / TFL01 · 5–10 mm FPC',
  },
  {
    code: 'SECTOR 02',
    title: 'Industrial Robotics',
    summary: 'Vibration-resistant silicone encapsulated machine status strips and high-contrast optical work-zone lighting engineered for compact robotic cells.',
    keySpec: 'IP67 Silicone · Custom Leads',
  },
  {
    code: 'SECTOR 03',
    title: 'High-Speed Rail & Automotive',
    summary: 'Interior contour ambient lighting systems built under disciplined IATF 16949 quality controls for cab trims, luggage racks, and transit bulkheads.',
    keySpec: 'IATF 16949 Quality System',
  },
  {
    code: 'SECTOR 04',
    title: 'Commercial Architecture & Curtain Walls',
    summary: 'Pixel-addressable architectural linear luminaires, flexible wall washers, and up to 99%-transparency laminated media glazing for landmark facades.',
    keySpec: 'P4–P60 Glass · IP65–IP68',
  },
] as const

export const PARTNERS = [
  {
    name: 'Mitsubishi Elevator',
    region: 'Domestic End Client',
    scope: 'Cab contour & shaft ambient silicone lighting',
    basis: 'Confirmed in LinkedLED Corporate Profile (Excel)',
  },
  {
    name: 'Konka Electric',
    region: 'Appliance OEM Partner',
    scope: 'Integrated linear illumination modules for white appliances',
    basis: 'Confirmed in LinkedLED Corporate Profile (Excel)',
  },
  {
    name: 'Changzhou Xingyu',
    region: 'Automotive Lighting Tier',
    scope: 'IATF 16949 controlled interior & exterior automotive LED strips',
    basis: 'Confirmed in LinkedLED Corporate Profile (Excel)',
  },
  {
    name: 'European Brand ODM/OEM Partner',
    region: 'Export ODM / OEM',
    scope: 'Custom silicone cross-sections, spectrum tuning & UL/CE compliance',
    basis: 'Confirmed Export ODM Relationship (Excel)',
  },
] as const

export interface CaseProject {
  slug: string
  title: string
  category: string
  pitchSpec: string
  transmittance: string
  image: string
  summary: string
  engineeringNotes: string[]
}

export const CASES: CaseProject[] = [
  {
    slug: 'p16-architectural-media-pavilion',
    title: 'P16 Architectural Media Pavilion Roof & Skylight',
    category: 'Smart Optoelectronic Glass',
    pitchSpec: 'P16 · 16 mm Matrix',
    transmittance: '~95% Daylight Permeability',
    image: R2.glassP16,
    summary: 'Full-color dynamic media content integrated seamlessly inside structural skylight glass panels without obstructing daytime interior illumination.',
    engineeringNotes: [
      'Tempered double-layer laminated safety glass construction',
      'Embedded micro-mesh circuit trace ≤40 μm width',
      'Dynamic night playback paired with daylight pavilion views',
    ],
  },
  {
    slug: 'curved-facade-static-glazing',
    title: 'Curved Curtain-Wall Entrance & Illuminated Mullions',
    category: 'Static Optoelectronic Glass',
    pitchSpec: 'Custom Static Matrix',
    transmittance: '>92% Architectural View',
    image: R2.glassFacadeWide,
    summary: 'Custom curved laminated entrance facade combining architectural daylight clarity with precision-etched static patterned interlayers.',
    engineeringNotes: [
      'Edge-to-edge uniform laminated light diffusion across bent bays',
      'Weatherproof edge busbar concealment within anodized mullions',
      'Zero external visible wiring across the street elevation',
    ],
  },
  {
    slug: 'p10-commercial-atrium-media',
    title: 'P10 High-Resolution Commercial Curtain Wall',
    category: 'Smart Optoelectronic Glass',
    pitchSpec: 'P10 · 10 mm Pixel Pitch',
    transmittance: '93% Transparency',
    image: R2.glassP10Lit,
    summary: 'High-density P10 pixel glass delivering crisp commercial graphics at medium viewing distances while maintaining 93% daylight openness.',
    engineeringNotes: [
      'SMD2121 / SMD1515 RGB encapsulated pixels',
      'Modular panel widths configurable per mullion bay',
      'Continuous synchronous controller bus over RS485/Art-Net',
    ],
  },
  {
    slug: 'p25-p60-curtain-wall-bridge',
    title: 'P25 & P60 High-Transparency Curtain & Bridge Glazing',
    category: 'Smart Optoelectronic Glass',
    pitchSpec: 'P25 – P60 Span',
    transmittance: '98% – 99% Transparency',
    image: R2.glassP60,
    summary: 'Ultra-sparse pixel spacing engineered for urban bridges, high-rise curtain walls, and riverfront promenades where unobstructed transparency leads.',
    engineeringNotes: [
      'Near-invisible micro-conductive grid at >98% light transmission',
      'Outdoor weather-resistant edge lamination up to 3,500 × 1,800 mm',
      'Synchronized architectural motion graphics along spans',
    ],
  },
  {
    slug: 'p4-indoor-flagship-retail',
    title: 'P4 & P8 Fine-Pitch Indoor Flagship Display Glass',
    category: 'Smart Optoelectronic Glass',
    pitchSpec: 'P4 / P8 Fine Pitch',
    transmittance: '85% – 90% Transparency',
    image: R2.glassP04,
    summary: 'Tight-pitch indoor optoelectronic glass panels designed for showroom partitions, boutique windows, and cultural museum vitrines.',
    engineeringNotes: [
      '62,500 pixels/m² at P4 pitch for close-range legibility',
      'Frameless architectural partition integration',
      'Low glare surface suitable for interior retail lighting',
    ],
  },
  {
    slug: 'waterfront-balustrade-static-glass',
    title: 'Waterfront Promenade Static Patterned Balustrade',
    category: 'Static Optoelectronic Glass',
    pitchSpec: 'Decorative Static Glass',
    transmittance: 'Tempered Safety Lamination',
    image: R2.glassBund,
    summary: 'Riverfront guardrail and plaza divider glazing featuring crisp luminous motifs laminated between twin tempered panes.',
    engineeringNotes: [
      'Custom CNC laser pattern engraving inside interlayer',
      'Zero exterior exposed emitters or lenses',
      'Low-power architectural perimeter injection',
    ],
  },
]

export interface CertificationDocument {
  label: string
  image: string
  alt: string
}

export interface CertificationCard {
  code: string
  category: 'Management System' | 'Enterprise Qualification' | 'Product Compliance'
  name: string
  scope: string
  referenceBasis: string
  documents?: CertificationDocument[]
}

export const CERTIFICATIONS: CertificationCard[] = [
  {
    code: 'ISO 9001:2015',
    category: 'Management System',
    name: 'Quality Management System',
    scope: 'Governs product design validation, incoming semiconductor inspection, automated co-extrusion process control, and pre-dispatch testing.',
    referenceBasis: 'Registered in KunShan LinkedLED Corporate Questionnaire & Capabilities Profile',
  },
  {
    code: 'IATF 16949',
    category: 'Management System',
    name: 'Automotive Quality Management',
    scope: 'Applied to in-vehicle ambient strips, rail interior lighting programs, and tier-1 automotive components supplied to Changzhou Xingyu.',
    referenceBasis: 'Registered in KunShan LinkedLED Corporate Questionnaire (Automotive & Transit Line)',
  },
  {
    code: 'IPMS GB/T 29490',
    category: 'Management System',
    name: 'Intellectual Property Management System',
    scope: 'Enterprise intellectual property governance framework protecting proprietary dual-durometer silicone tooling, co-extrusion dies, and OEM customer drawings.',
    referenceBasis: 'Confirmed Enterprise Certification Record',
  },
  {
    code: 'High-Tech Enterprise',
    category: 'Enterprise Qualification',
    name: 'National High-Tech Enterprise Recognition',
    scope: 'R&D recognition covering continuous linear LED optics, thermal silicone formulation, and micro-mesh laminated optoelectronic glass processes.',
    referenceBasis: 'Confirmed in LinkedLED PPTX2 Enterprise Overview (Slide 2)',
  },
  {
    code: 'CE Conformity',
    category: 'Product Compliance',
    name: 'European Union Conformity (CE)',
    scope: 'EMC and electrical conformity documentation available on applicable low-voltage DC24V architectural strips and outdoor luminaires.',
    referenceBasis: 'Listed Product Compliance for European OEM Export Supply',
  },
  {
    code: 'RoHS Compliant',
    category: 'Product Compliance',
    name: 'Restriction of Hazardous Substances',
    scope: 'Lead-free SMT assembly, optical-grade silicone extrusion compounds, and verified halogen/heavy-metal screening for international buyers.',
    referenceBasis: 'Listed Material Compliance across Linear & Silicone Families',
  },
  {
    code: 'UL / cUL Recognized · E490306',
    category: 'Product Compliance',
    name: 'UL 879 & CAN/CSA-C22.2 No. 207-15',
    scope: 'UL Recognized Electric Sign Components (USR / CNR) covering LED Modules (MIBxx, MISxx, MPSxx), LED Neon, LED Strip, and MAC series tested to UL 879 and CAN/CSA-C22.2 No. 207-15.',
    referenceBasis: 'UL LLC Certificate of Compliance E490306 · Report Ref. E490306-20170310 (Issued Dec 9, 2021)',
    documents: [
      {
        label: 'Certificate E490306 (Main)',
        image: R2.certUlMain,
        alt: 'UL Certificate of Compliance E490306 issued to Kunshan LinkedLED Optoelectronics Co Ltd for UL 879 and CAN/CSA-C22.2 No. 207-15',
      },
      {
        label: 'Addendum (Covered Models)',
        image: R2.certUlAddendum,
        alt: 'UL Certificate of Compliance E490306 Addendum listing USR/CNR LED Module models MIBxx, MISxx, MPSxx, LED Neon, LED Strip, and MAC',
      },
    ],
  },
]

export const FACILITY_ITEMS = [
  {
    step: 'LAB 01',
    title: 'EVERFINE Photometric Sphere Lab',
    metric: 'Spectral & <5 SDCM Binning Check',
    image: R2.facilitySphere,
    text: 'In-house Kunshan EVERFINE integrating sphere verifies luminous flux, CRI (Ra > 80 / > 90), CCT coordinates, and SDCM color consistency per production batch.',
  },
  {
    step: 'WORKSHOP 02',
    title: 'Dual Automated Silicone Extrusion Lines',
    metric: '50,000 m/month Capacity',
    image: R2.facilityExtrusion,
    text: 'Continuous dual-durometer optical silicone co-extrusion combining opaque structural bases with uniform diffusing jackets in a single pass.',
  },
  {
    step: 'WORKSHOP 03',
    title: 'Precision SMT Assembly Line',
    metric: 'Up to 840 LEDs/m COB & SMD',
    image: R2.facilitySmt,
    text: 'Automated pick-and-place and reflow soldering for narrow 5–12 mm flexible FPC strips and constant-current cascaded assemblies.',
  },
  {
    step: 'WORKSHOP 04',
    title: 'Thermal Curing & Aging Racks',
    metric: 'IP67 / IP68 Sealing Validation',
    image: R2.facilityCuring,
    text: 'Controlled curing chambers and power-on aging racks validate end-cap silicone encapsulation and thermal stability prior to staging.',
  },
  {
    step: 'WORKSHOP 05',
    title: 'Dedicated Soldering & Customization Bench',
    metric: 'Cut-to-Length & Connector Leads',
    image: R2.facilitySoldering,
    text: 'Two custom production lines handle bespoke project lengths, waterproof mold-over connectors, and custom DMX/SPI wiring harnesses.',
  },
  {
    step: 'DISPATCH 06',
    title: 'Finished Goods Warehouse & Kunshan HQ',
    metric: 'No. 38 Weijing Rd, Building No. 6',
    image: R2.facilityWarehouse,
    text: 'Organized staging racks for standard 15-day dispatch and 7-day sample fulfillment from Shipu, Qiandeng Town, Kunshan.',
  },
] as const

export interface FaqEntry {
  q: string
  a: string
}

export interface FaqGroup {
  group: string
  items: FaqEntry[]
}

export const FAQ_GROUPS: FaqGroup[] = [
  {
    group: 'Products & Customization',
    items: [
      { q: 'What product specifications and models are available?', a: 'Our portfolio covers 89 specifications across 9 lines: LED silicone neon flex, transparent silicone strips, flexible wall washers, COB strips, bare SMD strips, silicone linear profiles, rigid aluminum linear bars, outdoor landscape luminaires, and P4–P60 optoelectronic glass.' },
      { q: 'Do you support custom dimensions, materials, colors, and processes?', a: 'Yes. We customize extrusion cross-sections, silicone color pairs, PCB length, input voltage, cut intervals, connector leads, and pixel pitch against your engineering drawing.' },
      { q: 'Can you supply samples before placing a bulk order?', a: 'Yes. Standard strip, neon flex, and luminaire samples are available for photometric and mechanical verification before bulk production.' },
      { q: 'Do you provide technical datasheets and photometric test reports?', a: 'Yes. Technical datasheets, dimension drawings, and in-house EVERFINE integrating-sphere photometric reports are supplied upon inquiry.' },
      { q: 'Which industries and applications do your products serve?', a: 'Our lighting and laminated glass systems serve commercial facade illumination, white appliances (Konka Electric), elevator cabins (Mitsubishi Elevator), industrial robotics, and automotive/rail interiors (Changzhou Xingyu).' },
      { q: 'Do you support OEM and ODM cooperation?', a: 'Yes. We operate as an experienced OEM/ODM supplier for domestic leaders and European lighting brands, supporting private labeling and tooling customization.' },
    ],
  },
  {
    group: 'Minimum Order & Pricing',
    items: [
      { q: 'What is the minimum order quantity (MOQ)?', a: 'Standard silicone neon flex and LED strip orders start at 100 meters (100M) per specification. Architectural luminaires and optoelectronic glass are quoted per project schedule.' },
      { q: 'Do you offer tiered pricing by volume?', a: 'Yes. Unit quotations scale by total order meterage, reel quantity, or glass square meterage across recurring schedules.' },
      { q: 'Are packaging, inland freight, and taxes included in quotes?', a: 'Standard factory quotes include export packaging and local tax terms; international shipping and freight forwarder fees are quoted separately per Incoterm.' },
      { q: 'Do you support long-term framework agreements and volume discounts?', a: 'Yes. Long-term OEM supply contracts receive dedicated extrusion line scheduling and negotiated bulk pricing.' },
      { q: 'Can raw material costs or exchange rates affect quotations?', a: 'Quotes carry an agreed validity window since semiconductor chips, copper FPC, optical silicone, and FX rates move with market indices.' },
    ],
  },
  {
    group: 'Samples & Tooling Validation',
    items: [
      { q: 'Can physical samples be shipped internationally?', a: 'Yes. Small sample quantities can be dispatched via international courier; shipping charges are borne by the buyer.' },
      { q: 'Are samples charged or complimentary?', a: 'Small quantities of standard catalog stock can be supplied free of sample charge (buyer covers courier shipping); custom dies are quoted separately.' },
      { q: 'What is the typical sample preparation lead time?', a: 'Standard stock configurations are prepared and dispatched within 7 days of confirmation.' },
      { q: 'Do you support pre-production sample approval before mass manufacturing?', a: 'Yes. Every customized extrusion profile, wavelength target, or laminated glass sample is signed off before bulk production begins.' },
      { q: 'How do bulk shipments compare to approved pre-production samples?', a: 'Mass production follows identical BOM components, co-extrusion tooling, and EVERFINE color-binning limits verified on the approved sample.' },
    ],
  },
  {
    group: 'Production & Delivery Scheduling',
    items: [
      { q: 'What is the standard production lead time after order confirmation?', a: 'Standard catalog and confirmed OEM production schedules typically dispatch within 15 days.' },
      { q: 'How stable are delivery schedules for recurring bulk orders?', a: 'With standing demand forecasts, two automated silicone extrusion lines and two custom workshops maintain reliable 15-day dispatch cycles.' },
      { q: 'Can peak seasonal demand affect lead times?', a: 'Large architectural facade or peak seasonal schedules may require slightly extended lead time, communicated clearly at order confirmation.' },
      { q: 'Can you accommodate urgent or expedited production runs?', a: 'Yes. Dedicated custom lines allow prioritized production slots when urgent project deadlines require expedited fulfillment.' },
      { q: 'Do you provide real-time production progress updates?', a: 'Yes. Our Kunshan engineering and order coordination team shares milestone updates from SMT and extrusion through curing and inspection.' },
    ],
  },
  {
    group: 'Quality Control & Inspection',
    items: [
      { q: 'What quality management processes govern manufacturing?', a: 'Production runs under ISO 9001:2015 and IATF 16949 quality controls covering IQC raw materials, in-process co-extrusion tolerances, aging, and photometric QC.' },
      { q: 'Do you accept third-party pre-shipment inspection?', a: 'Yes. Buyers may appoint SGS, TÜV, or client QA representatives for pre-shipment inspection at our Kunshan plant.' },
      { q: 'Are factory inspection records available for shipments?', a: 'Yes. Batch factory inspection records, photometric sphere data, and dimension check sheets accompany qualified lots.' },
      { q: 'How are non-conforming goods resolved upon inspection?', a: 'Any confirmed manufacturing non-conformance verified to originate from factory production is promptly replenished by our Kunshan production team.' },
    ],
  },
]

export const LAB_EXTRUSION_MODELS = [
  { id: 'NFL13', label: 'NFL13', dims: '16 × 16 mm', w: 16, h: 16, watts: '12–16 W/m', ip: 'IP67', app: '360° contour & dual-view trim lighting for elevator cabs, appliance frames, and architectural coves.' },
  { id: 'TFL01', label: 'TFL01', dims: '10 × 5 mm', w: 10, h: 5, watts: '8–12 W/m', ip: 'IP67', app: 'Slim transparent silicone ambient strip with 20 m continuous cascade for refrigerator doors & robot channels.' },
  { id: 'FWW3D', label: 'FWW3D', dims: '35 × 30 mm', w: 35, h: 30, watts: '18–24 W/m', ip: 'IP67', app: '3D multi-axis flexible wall washer with asymmetric optical lens for curved building soffits & parapets.' },
  { id: '802845', label: '802845 Bar', dims: '28 × 45 mm', w: 28, h: 45, watts: '18–24 W/m', ip: 'IP66/67', app: 'Anodized 6063 aluminum rigid architectural bar with DMX512 pixel options for building outlines & bridges.' },
] as const

export const LAB_GLASS_MODELS = [
  { id: 'P4', label: 'P4 Indoor', pitch: 4, transparency: 85, brightness: '1,200 nits', app: 'Close-range flagship retail partitions, cultural showrooms, and interior display glazing.' },
  { id: 'P10', label: 'P10 Curtain', pitch: 10, transparency: 93, brightness: '3,500 nits', app: 'Architectural curtain walls, shopping atriums, and daylight-critical transit hubs.' },
  { id: 'P25', label: 'P25 Facade', pitch: 25, transparency: 98, brightness: '4,000 nits', app: 'High-transparency exterior glazing spans, commercial canopies, and elevator lobbies.' },
  { id: 'P60', label: 'P60 Bridge', pitch: 60, transparency: 99, brightness: '4,500 nits', app: 'Bridge balustrades and monumental glass envelopes where daylight openness stays near 99%.' },
] as const

export const LAB_SPECTRUMS = [
  { id: '2700K', label: '2700K Warm', hex: '#ffb35c', description: 'Warm Architectural Glow (2700K ±150K)' },
  { id: '4000K', label: '4000K Neutral', hex: '#fff2dc', description: 'Neutral Commercial Light (4000K ±180K)' },
  { id: '6000K', label: '6000K Daylight', hex: '#e2f1ff', description: 'Crisp Industrial Daylight (6000K)' },
  { id: 'RGB', label: 'RGB Pixel', hex: '#10b981', description: 'DMX512 / SPI Dynamic RGB Matrix' },
] as const

export const LAB_EXTRUSION_STEPS = [
  { n: '01', title: 'SMT PCB Mounting', detail: 'High-density copper FPC & resistor array assembly' },
  { n: '02', title: 'Dual Co-Extrusion', detail: 'Opaque & optical silicone merged in one pass' },
  { n: '03', title: 'IP67 Sealing', detail: 'Injection-molded end caps & controlled thermal curing' },
  { n: '04', title: 'EVERFINE QC', detail: 'Integrating sphere <5 SDCM & flux check' },
] as const

export const LAB_GLASS_STEPS = [
  { n: '01', title: 'Tempered Substrate', detail: 'Ultra-clear architectural front & rear glass panes' },
  { n: '02', title: 'Micro-Mesh Etching', detail: 'Laser-patterned ≤40 μm invisible conductor grid' },
  { n: '03', title: 'PVB Lamination', detail: 'Autoclave optical bonding of SMD1515 / 2121 pixels' },
  { n: '04', title: 'Transmittance Test', detail: '85%–99% light transmission & burn-in check' },
] as const
