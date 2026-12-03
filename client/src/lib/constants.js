export const SITE_META = {
  name: 'The Angaar Labs',
  shortName: 'Angaar Labs',
  tagline: 'Igniting high-craft digital products, web platforms, and brand systems.',
  email: 'hello@angaarlabs.example',
  location: 'India • Working Globally',
  availability: 'Booking Q1 / Q2 Studio Sprints',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Story', to: '/story' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
];

export const FOOTER_NAV = {
  studio: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Our Story', to: '/story' },
    { label: 'Contact', to: '/contact' },
  ],
  capabilities: [
    { label: 'Web Design & Engineering', to: '/services' },
    { label: 'E-Commerce Platforms', to: '/services' },
    { label: 'Custom CRM & Portals', to: '/services' },
    { label: 'Selected Work', to: '/work' },
  ],
  industries: [
    { label: 'Real Estate', to: '/work?industry=REAL_ESTATE' },
    { label: 'Cafes & Hospitality', to: '/work?industry=CAFE' },
    { label: 'Clothing & D2C', to: '/work?industry=CLOTHING' },
    { label: 'Healthcare & CRM', to: '/work?industry=HEALTHCARE' },
  ],
};

export const INDUSTRIES = [
  { value: 'ALL', label: 'All Industries' },
  { value: 'REAL_ESTATE', label: 'Real Estate' },
  { value: 'CAFE', label: 'Cafes & Food' },
  { value: 'CLOTHING', label: 'Clothing & D2C' },
  { value: 'HEALTHCARE', label: 'Healthcare' },
  { value: 'CRM', label: 'CRM & Internal Tools' },
  { value: 'ECOMMERCE', label: 'E-Commerce' },
  { value: 'OTHER', label: 'Other' },
];
