/**
 * Identity / branding — the single source of truth for who the site is about.
 * This module is intentionally PURE (no `import.meta.env`).
 */

export const BRAND_NAME = 'Zafaran';
export const OWNER_NAME = 'Zafaran';
export const LEGAL_NAME = 'M Hafidz Al Zafaran';
export const OWNER_ALIAS = 'Zafaran';
export const JOB_TITLE = 'Web Developer & UI/UX Designer';
export const HEADLINE =
  'Zafaran adalah mahasiswa Teknik Informatika dan web developer dari Indonesia yang fokus pada UI/UX design, frontend, dan backend development.';
export const YEARS_OF_EXPERIENCE = 2;
export const CLIENTS_SATISFIED = 0;
export const COUNTRY = 'Indonesia';
export const COUNTRY_CODE = 'ID';
export const LANGUAGES = ['Bahasa Indonesia'];
export const CONTACT_EMAIL = 'zafaranal29@gmail.com';
export const BUSINESS_EMAIL = 'zafaranal29@gmail.com';
export const CONTACT_PHONE = '+62881025379822';
export const WHATSAPP_NUMBER = '62881025379822';
export const TWITTER_HANDLE = '';
export const GA_MEASUREMENT_ID = '';
export const SITE_ORIGIN = 'https://zafaranhz.vercel.app';
export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/zafaranhz/',
  tiktok: '',
  youtube: '',
  linkedin: '',
  github: '',
  threads: '',
} as const;
export const GITHUB_USERNAME = '';
export const WAKATIME_USERNAME = '';
export const TIMEZONE = 'Asia/Jakarta';
export const TIMEZONE_LABEL = 'WIB';
export const RESUME = {
  creativeEn: '/pdf/cv.pdf',
  creativeId: '/pdf/cv.pdf',
  atsEn: '/pdf/cv.pdf',
  atsId: '/pdf/cv.pdf',
} as const;
export const PORTRAIT_IMAGE = '/img/profile.webp';
export const COMPANY = {
  name: '',
  url: '',
  aiUrl: '',
  educationUrl: '',
  marketplaceUrl: '',
  templatesUrl: '',
  image: '',
} as const;

export const whatsappUrl = (message?: string): string => {
  const base = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const mailtoUrl = (email: string = CONTACT_EMAIL): string => `mailto:${email}`;