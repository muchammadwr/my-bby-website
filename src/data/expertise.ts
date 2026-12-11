import type { AccentTone, LocalizedList, LocalizedText } from '../types/portfolio';

/**
 * ============================================================================
 * HIGHLIGHTS & EXPERTISE DATA
 * Add, remove, or reorder skills and expertise cards here.
 * ============================================================================
 */
export interface HighlightData {
  id: string;
  icon: 'reporting' | 'bookkeeping' | 'analysis' | 'operations' | 'admin';
  label: LocalizedText;
}

export const HIGHLIGHTS_DATA: HighlightData[] = [
  {
    id: 'reporting',
    icon: 'reporting',
    label: { en: 'Financial Reporting', id: 'Pelaporan Keuangan' },
  },
  {
    id: 'bookkeeping',
    icon: 'bookkeeping',
    label: { en: 'Bookkeeping', id: 'Pembukuan' },
  },
  {
    id: 'analysis',
    icon: 'analysis',
    label: { en: 'Financial Analysis', id: 'Analisis Keuangan' },
  },
  {
    id: 'operations',
    icon: 'operations',
    label: { en: 'Accounting Operations', id: 'Operasional Akuntansi' },
  },
  {
    id: 'admin',
    icon: 'admin',
    label: { en: 'Business Administration', id: 'Administrasi Bisnis' },
  },
];

export interface ExpertiseData {
  id: string;
  tone: AccentTone;
  icon: 'accounting' | 'reporting' | 'analysis' | 'bookkeeping' | 'excel' | 'admin';
  title: LocalizedText;
  description: LocalizedText;
  skills: LocalizedList;
}

export const EXPERTISE_DATA: ExpertiseData[] = [
  {
    id: 'financial-accounting',
    tone: 'lavender',
    icon: 'accounting',
    title: { en: 'Financial Accounting', id: 'Akuntansi Keuangan' },
    description: {
      en: 'Maintaining accurate accounting cycles and structured ledger records in alignment with accounting principles.',
      id: 'Menjaga siklus akuntansi yang akurat dan catatan buku besar yang terstruktur sesuai prinsip akuntansi.',
    },
    skills: {
      en: ['Financial statements', 'Journal entries', 'General ledger'],
      id: ['Laporan keuangan', 'Entri jurnal', 'Buku besar'],
    },
  },
  {
    id: 'financial-reporting',
    tone: 'mint',
    icon: 'reporting',
    title: { en: 'Financial Reporting', id: 'Pelaporan Keuangan' },
    description: {
      en: 'Compiling clear, well-organised financial reports to reflect organisational financial position and cash movement.',
      id: 'Menyusun laporan keuangan yang jelas dan terorganisir untuk mencerminkan posisi keuangan serta arus kas organisasi.',
    },
    skills: {
      en: ['Income statements', 'Balance sheets', 'Cash flow statements'],
      id: ['Laporan laba rugi', 'Neraca', 'Laporan arus kas'],
    },
  },
  {
    id: 'financial-analysis',
    tone: 'pink',
    icon: 'analysis',
    title: { en: 'Financial Analysis', id: 'Analisis Keuangan' },
    description: {
      en: 'Evaluating financial health, variance trends, and operational efficiency to support informed decisions.',
      id: 'Mengevaluasi kesehatan keuangan, tren varians, dan efisiensi operasional untuk mendukung keputusan yang tepat.',
    },
    skills: {
      en: ['Financial performance', 'Budget analysis', 'Financial ratios'],
      id: ['Kinerja keuangan', 'Analisis anggaran', 'Rasio keuangan'],
    },
  },
  {
    id: 'bookkeeping',
    tone: 'lavender',
    icon: 'bookkeeping',
    title: { en: 'Bookkeeping', id: 'Pembukuan' },
    description: {
      en: 'Ensuring day-to-day financial transactions are systematically documented, verified, and reconciled.',
      id: 'Memastikan transaksi keuangan harian terdokumentasi, terverifikasi, dan terekonsiliasi secara sistematis.',
    },
    skills: {
      en: ['Transaction recording', 'Account reconciliation', 'Expense tracking'],
      id: ['Pencatatan transaksi', 'Rekonsiliasi akun', 'Pelacakan pengeluaran'],
    },
  },
  {
    id: 'microsoft-excel',
    tone: 'mint',
    icon: 'excel',
    title: { en: 'Microsoft Excel', id: 'Microsoft Excel' },
    description: {
      en: 'Organising, summarising, and validating financial datasets using structured spreadsheet workflows.',
      id: 'Mengelola, merangkum, dan memvalidasi dataset keuangan menggunakan alur kerja spreadsheet yang terstruktur.',
    },
    skills: {
      en: ['Formulas and functions', 'Pivot Tables', 'Financial data management'],
      id: ['Rumus dan fungsi', 'Pivot Table', 'Pengelolaan data keuangan'],
    },
  },
  {
    id: 'business-administration',
    tone: 'pink',
    icon: 'admin',
    title: { en: 'Business Administration', id: 'Administrasi Bisnis' },
    description: {
      en: 'Supporting smooth administrative workflows, record archiving, and cross-functional documentation.',
      id: 'Mendukung kelancaran alur kerja administratif, pengarsipan dokumen, dan dokumentasi lintas fungsi.',
    },
    skills: {
      en: ['Documentation', 'Administrative reporting', 'Business operations'],
      id: ['Dokumentasi', 'Pelaporan administratif', 'Operasional bisnis'],
    },
  },
];
