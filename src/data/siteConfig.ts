import logoSvg from '../assets/icons/nh.svg';
import portraitImg from '../assets/images/haya.png';

/**
 * ============================================================================
 * SITE CONFIGURATION
 * Edit personal details, contact links, and core metadata in this single file.
 * ============================================================================
 */
export const SITE_CONFIG = {
  brandName: 'Nasrul Hayati',
  contact: {
    email: 'nasrul.hayati@example.com',
    linkedinUrl: 'https://www.linkedin.com/in/nasrul-hayati',
  },
  education: {
    period: '2022 - 2026',
    institution: {
      en: 'Universitas Terbuka (Indonesia Open University)',
      id: 'Universitas Terbuka',
    },
    degree: {
      en: 'Bachelor of Accounting',
      id: 'Sarjana Akuntansi (S.Ak.)',
    },
  },
  assets: {
    logo: logoSvg,
    portrait: portraitImg,
  },
  documentTitle: {
    en: 'Nasrul Hayati | Accounting & Finance Professional',
    id: 'Nasrul Hayati | Profesional Akuntansi & Keuangan',
  },
} as const;
