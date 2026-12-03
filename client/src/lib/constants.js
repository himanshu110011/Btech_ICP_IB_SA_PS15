import { ROUTES } from './routes';

export const SITE_META = {
  name: 'The Angaar Labs',
  shortName: 'Angaar Labs',
  tagline: 'Igniting high-craft digital products, web platforms, and brand systems.',
  email: 'hello@angaarlabs.example',
  location: 'India • Working Globally',
  availability: 'Booking Q1 / Q2 Studio Sprints',
};

export const NAV_LINKS = [
  { label: 'Home', to: ROUTES.HOME },
  { label: 'About', to: ROUTES.ABOUT },
  { label: 'Story', to: ROUTES.STORY },
  { label: 'Services', to: ROUTES.SERVICES },
  { label: 'Work', to: ROUTES.WORK },
];

export const FOOTER_NAV = {
  studio: [
    { label: 'Home', to: ROUTES.HOME },
    { label: 'About Us', to: ROUTES.ABOUT },
    { label: 'Our Story', to: ROUTES.STORY },
    { label: 'Contact', to: ROUTES.CONTACT },
  ],
  capabilities: [
    { label: 'Web Design & Engineering', to: ROUTES.SERVICES },
    { label: 'E-Commerce Platforms', to: ROUTES.SERVICES },
    { label: 'Custom CRM & Portals', to: ROUTES.SERVICES },
    { label: 'Selected Work', to: ROUTES.WORK },
  ],
  industries: [
    { label: 'Real Estate', to: `${ROUTES.WORK}?industry=REAL_ESTATE` },
    { label: 'Cafes & Hospitality', to: `${ROUTES.WORK}?industry=CAFE` },
    { label: 'Clothing & D2C', to: `${ROUTES.WORK}?industry=CLOTHING` },
    { label: 'Healthcare & CRM', to: `${ROUTES.WORK}?industry=HEALTHCARE` },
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
