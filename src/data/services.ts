export const BUSINESS_NAME = 'Dubai Appliance Repairi';
export const WHATSAPP_NUMBER = '971551984080';
export const DISPLAY_PHONE = '+971 55 198 4080';
export const TEL_HREF = 'tel:+971551984080';
export const CONTACT_EMAIL = 'info@dubaiappliancerepairi.ae';

export const MEDIA_ASSETS = {
  heroTechnician: '/src/assets/images/hero_dubai_hvac_technician_1796409816555.jpg',
  acRepair: '/src/assets/images/service_ac_duct_repair_1796409816417.jpg',
  fridgeWineCooler: '/src/assets/images/service_fridge_wine_cooler_1796409816937.jpg',
  washerDishwasher: '/src/assets/images/service_washer_dishwasher_1796409817258.jpg',
  coverageVan: '/src/assets/images/coverage_dubai_service_van_1796409816519.jpg',
  oemParts: '/src/assets/images/proof_oem_compressor_tools_1796409817593.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface CoreServiceTile {
  id: string;
  title: string;
  priceTag: string;
  description: string;
  iconKey: 'fridge' | 'wine' | 'dishwasher' | 'washer' | 'ac' | 'duct';
  whatsappMessage: string;
}

export const CORE_SERVICES: CoreServiceTile[] = [
  {
    id: 'fridge-repair',
    title: 'Fridge & Freezer Repair',
    priceTag: 'From AED 120 inspection',
    description: 'Inverter compressors, cooling loss, gas refill & thermostat replacement.',
    iconKey: 'fridge',
    whatsappMessage:
      'Hi Dubai Appliance Repairi, my Refrigerator / Freezer needs repair. Please share technician availability.',
  },
  {
    id: 'wine-chiller',
    title: 'Wine Chiller Servicing',
    priceTag: 'From AED 160 diagnostic',
    description: 'Dual-zone temperature calibration, NTC sensors & silent fan servicing.',
    iconKey: 'wine',
    whatsappMessage:
      'Hi Dubai Appliance Repairi, my Wine Chiller needs servicing in Dubai. Please confirm technician availability.',
  },
  {
    id: 'dishwasher-repair',
    title: 'Dishwasher Maintenance',
    priceTag: 'From AED 120 inspection',
    description: 'Drain pump clearing, heating elements, AquaStop valves & leak repair.',
    iconKey: 'dishwasher',
    whatsappMessage:
      'Hi Dubai Appliance Repairi, my Dishwasher needs repair in Dubai. Please share an available slot.',
  },
  {
    id: 'washing-machine',
    title: 'Washing Machine Repair',
    priceTag: 'From AED 120 inspection',
    description: 'Drum bearings, door lock faults, spin error codes & drainage repair.',
    iconKey: 'washer',
    whatsappMessage:
      'Hi Dubai Appliance Repairi, my Washing Machine needs repair in Dubai. Please confirm technician ETA.',
  },
  {
    id: 'ac-maintenance',
    title: 'Air Conditioning Maintenance',
    priceTag: 'From AED 120 inspection',
    description: 'Split & ducted AC repair, R410A/R32 gas top-up & chiller actuator valves.',
    iconKey: 'ac',
    whatsappMessage:
      'Hi Dubai Appliance Repairi, my Air Conditioner needs repair or maintenance in Dubai.',
  },
  {
    id: 'kitchen-exhaust',
    title: 'Coil & Exhaust Duct Cleaning',
    priceTag: 'From AED 249 per unit',
    description: 'Deep evaporator coil descaling, drain flushing & kitchen hood ducting care.',
    iconKey: 'duct',
    whatsappMessage:
      'Hi Dubai Appliance Repairi, I want to book AC Coil / Kitchen Exhaust Duct Cleaning in Dubai.',
  },
];

export interface CalloutHighlight {
  id: string;
  title: string;
  description: string;
}

export const CALLOUT_HIGHLIGHTS: CalloutHighlight[] = [
  {
    id: 'adhoc',
    title: 'Ad-Hoc Repair and Maintenance Services',
    description:
      'Get instant same-day solutions for unforeseen refrigerator, AC, dishwasher, or washing machine breakdowns anywhere in Dubai.',
  },
  {
    id: 'dedicated',
    title: 'Full Time & Priority Technician Provision',
    description:
      'Get the help of a dedicated certified specialist to ensure your villa, apartment, or kitchen appliances consistently perform at their best.',
  },
];

export interface OfferPillar {
  id: string;
  title: string;
  description: string;
}

export const OFFER_PILLARS: OfferPillar[] = [
  {
    id: 'amc',
    title: 'Annual Maintenance Contracts',
    description:
      'Ensure consistent cooling and appliance performance year-round with scheduled preventive maintenance and priority emergency callouts.',
  },
  {
    id: 'emergency-repair',
    title: 'Same-Day Emergency Repair',
    description:
      'On-the-spot diagnostics with genuine OEM compressors, relays, pumps, and thermostats carried directly inside our mobile vans.',
  },
];

export interface ValueCard {
  id: string;
  title: string;
  description: string;
  variant: 'orange' | 'dark';
}

export const VALUE_CARDS: ValueCard[] = [
  {
    id: 'all-in-all',
    title: 'All in All Service',
    description:
      'We offer comprehensive solutions tailored to your home needs. Our services include annual maintenance contracts, ad-hoc repairs, and priority technician visits, ensuring consistent performance throughout the year.',
    variant: 'orange',
  },
  {
    id: 'experienced',
    title: 'Experienced Professionals',
    description:
      'Our technicians are certified specialists in AC, refrigerator, wine chiller, dishwasher, and washing machine repair—ensuring your appliances are handled with transparent pricing and care.',
    variant: 'orange',
  },
  {
    id: 'emergency-247',
    title: '24x7 Emergency Service',
    description:
      'Cooling loss in Dubai summer or a warm fridge full of groceries cannot wait. Our standby mobile vans operate across Dubai zones for 45-minute emergency arrival.',
    variant: 'dark',
  },
];

export interface GoogleReviewItem {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  timeAgo: string;
  area: string;
  service: string;
  shortQuote: string;
  fullQuote: string;
}

export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Tariq Mansoor',
    initials: 'T',
    avatarBg: '#0D9488',
    timeAgo: '2 months ago',
    area: 'JVC District 12',
    service: 'LG Fridge & AC Repair',
    shortQuote:
      'I called for emergency Fridge & AC Maintenance, and the Dubai Appliance Repairi team handled my booking very well. The technician arrived in 40 minutes...',
    fullQuote:
      'I called for emergency Fridge & AC Maintenance, and the Dubai Appliance Repairi team handled my booking very well. The technician arrived in 40 minutes with an OEM inverter relay in his van, restored fridge cooling to 3°C on the spot, and waived the AED 120 inspection fee.',
  },
  {
    id: 'rev-2',
    name: 'Aghiad Ali',
    initials: 'A',
    avatarBg: '#00426B',
    timeAgo: '1 month ago',
    area: 'Dubai Marina',
    service: 'Wine Chiller & Dishwasher',
    shortQuote:
      'I would like to express my appreciation for the fast treatment and clean service I received for our built-in wine chiller and Bosch dishwasher...',
    fullQuote:
      'I would like to express my appreciation for the fast treatment and clean service I received for our built-in wine chiller and Bosch dishwasher. Clear AED quote upfront, genuine spare valve installed, and written 90-day warranty sent directly on WhatsApp.',
  },
  {
    id: 'rev-3',
    name: 'Kheiy Fernandez',
    initials: 'K',
    avatarBg: '#2563EB',
    timeAgo: '3 weeks ago',
    area: 'Business Bay',
    service: 'Washing Machine & Split AC',
    shortQuote:
      'Great experience with the team. Fixed our front-load washer drainage pump and cleaned the living room split AC coils in one visit...',
    fullQuote:
      'Great experience with the team. Fixed our front-load washer drainage pump and cleaned the living room split AC coils in one visit. Clean work bags kept the walls spotless and everything tested perfectly before payment.',
  },
];

export const DUBAI_AREAS = [
  'Dubai Marina & JBR',
  'Downtown & Business Bay',
  'JVC, JVT & Springs',
  'Palm Jumeirah & JLT',
  'Arabian Ranches & Dubai Hills',
  'Al Quoz, Deira & Bur Dubai',
];
