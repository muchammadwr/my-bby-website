import type { LocalizedText } from '../types/portfolio';

/**
 * ============================================================================
 * UI COPY & NAVIGATION LABELS
 * Centralised interface labels for navigation, sections, modals, and footer.
 * ============================================================================
 */
export interface NavItemData {
  id: string;
  href: string;
  label: LocalizedText;
}

export const NAV_DATA: NavItemData[] = [
  { id: 'home', href: '#home', label: { en: 'Home', id: 'Beranda' } },
  { id: 'about', href: '#about', label: { en: 'About', id: 'Tentang' } },
  { id: 'expertise', href: '#expertise', label: { en: 'Expertise', id: 'Keahlian' } },
  { id: 'portfolio', href: '#portfolio', label: { en: 'Portfolio', id: 'Portofolio' } },
  { id: 'education', href: '#education', label: { en: 'Education', id: 'Pendidikan' } },
  { id: 'contact', href: '#contact', label: { en: 'Contact', id: 'Kontak' } },
];

export const UI_TEXT = {
  navbar: {
    ariaNav: { en: 'Primary Navigation', id: 'Navigasi Utama' },
    homeAria: { en: 'Nasrul Hayati Home', id: 'Beranda Nasrul Hayati' },
    logoAlt: { en: 'NH Monogram Logo', id: 'Logo Monogram NH' },
    switchToLight: { en: 'Switch to light mode', id: 'Ubah ke mode terang' },
    switchToDark: { en: 'Switch to dark mode', id: 'Ubah ke mode gelap' },
    openMenu: { en: 'Open navigation menu', id: 'Buka menu navigasi' },
    languageAria: { en: 'Select language', id: 'Pilih bahasa' },
  },
  highlights: {
    ariaLabel: { en: 'Professional Focus Areas', id: 'Area Fokus Profesional' },
  },
  expertise: {
    eyebrow: { en: 'CAPABILITIES', id: 'KAPABILITAS' },
    headingPrefix: { en: 'Areas of', id: 'Bidang' },
    headingGradient: { en: 'Expertise.', id: 'Keahlian.' },
    subtitle: {
      en: 'Core competencies across accounting operations, financial reporting, spreadsheet management, and business administration.',
      id: 'Kompetensi inti dalam operasional akuntansi, pelaporan keuangan, pengelolaan spreadsheet, dan administrasi bisnis.',
    },
  },
  portfolio: {
    eyebrow: { en: 'PORTFOLIO', id: 'PORTOFOLIO' },
    headingPrefix: { en: 'Selected', id: 'Proyek &' },
    headingGradient: { en: 'Projects & Work.', id: 'Karya Pilihan.' },
    subtitle: {
      en: 'Academic and applied accounting work samples showcasing structured financial templates, reporting cycles, and analyses.',
      id: 'Contoh karya akuntansi akademik dan terapan yang menampilkan template keuangan terstruktur, siklus pelaporan, dan analisis.',
    },
    viewProject: { en: 'View Project', id: 'Lihat Proyek' },
    openDetailsPrefix: { en: 'Open details for', id: 'Buka detail untuk' },
  },
  modal: {
    closeAria: { en: 'Close project details', id: 'Tutup detail proyek' },
    deliverablesHeading: {
      en: 'Scope & Key Deliverables',
      id: 'Ruang Lingkup & Hasil Utama',
    },
    toolsHeading: {
      en: 'Tools & Competencies Applied',
      id: 'Alat & Kompetensi yang Digunakan',
    },
    defaultLiveLabel: { en: 'View Project Details', id: 'Lihat Detail Proyek' },
  },
  contact: {
    eyebrow: { en: 'GET IN TOUCH', id: 'HUBUNGI SAYA' },
    heading: {
      en: "Let's Connect and Create Financial Value.",
      id: 'Mari Terhubung dan Ciptakan Nilai Finansial.',
    },
    subtitle: {
      en: "I'm always open to connecting with professionals, discussing opportunities, and exploring ways to contribute through accounting and financial insights.",
      id: 'Saya selalu terbuka untuk terhubung dengan para profesional, mendiskusikan peluang, dan mengeksplorasi kontribusi melalui wawasan akuntansi serta keuangan.',
    },
    emailBtn: { en: 'Email Me', id: 'Kirim Email' },
    linkedinBtn: { en: 'Connect on LinkedIn', id: 'Terhubung di LinkedIn' },
    copyTitle: {
      en: 'Click to copy email address',
      id: 'Klik untuk menyalin alamat email',
    },
    copyIdle: { en: 'Copy', id: 'Salin' },
    copySuccess: { en: 'Copied!', id: 'Tersalin!' },
    copyFallback: { en: 'Select & Copy', id: 'Pilih & Salin' },
  },
  footer: {
    tagline: {
      en: 'Accounting & Finance Professional dedicated to accurate financial reporting, structured bookkeeping, and clear business insights.',
      id: 'Profesional Akuntansi & Keuangan yang berdedikasi pada pelaporan keuangan akurat, pembukuan terstruktur, dan wawasan bisnis yang jelas.',
    },
    navigationHeading: { en: 'Navigation', id: 'Navigasi' },
    connectHeading: { en: 'Connect', id: 'Terhubung' },
    linkedinLabel: { en: 'LinkedIn Profile', id: 'Profil LinkedIn' },
    rightsReserved: { en: 'All rights reserved.', id: 'Hak cipta dilindungi.' },
  },
  backToTop: {
    label: { en: 'Back to top', id: 'Kembali ke atas' },
  },
} as const;
