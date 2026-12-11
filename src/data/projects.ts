import type { AccentTone, LocalizedList, LocalizedText } from '../types/portfolio';

/**
 * ============================================================================
 * PORTFOLIO PROJECTS DATA
 * Add, edit, or reorder portfolio projects here.
 * Each project keeps English (UK) and Indonesian text side-by-side.
 * ============================================================================
 */
export interface ProjectData {
  id: string;
  tone: AccentTone;
  mockupType: 'ratio' | 'budget' | 'ledger';
  liveUrl: string;
  category: LocalizedText;
  title: LocalizedText;
  cardDescription: LocalizedText;
  summary: LocalizedText;
  deliverables: LocalizedList;
  tools: LocalizedList;
  liveLabel: LocalizedText;
}

export const PROJECTS_DATA: ProjectData[] = [
  {
    id: 'project-1',
    tone: 'lavender',
    mockupType: 'ratio',
    liveUrl: 'https://example.com/project-1',
    category: {
      en: 'Financial Statement Analysis',
      id: 'Analisis Laporan Keuangan',
    },
    title: {
      en: 'Comparative Financial Ratio & Liquidity Study',
      id: 'Studi Komparatif Rasio Keuangan & Likuiditas',
    },
    cardDescription: {
      en: 'Structured evaluation of liquidity, solvency, and profitability ratios across multi-period financial statements to assess operational stability.',
      id: 'Evaluasi terstruktur terhadap rasio likuiditas, solvabilitas, dan profitabilitas lintas periode untuk menilai stabilitas operasional.',
    },
    summary: {
      en: 'A structured financial analysis exercise examining multi-period Balance Sheets and Income Statements to evaluate short-term liquidity, capital structure solvency, and operating profitability.',
      id: 'Latihan analisis keuangan terstruktur yang mengkaji Neraca dan Laporan Laba Rugi lintas periode untuk mengevaluasi likuiditas jangka pendek, solvabilitas struktur modal, dan profitabilitas operasional.',
    },
    deliverables: {
      en: [
        'Horizontal and vertical common-size financial statement schedules',
        'Current ratio, quick ratio, debt-to-equity, and net profit margin calculations',
        'Concise executive commentary translating financial ratios into clear operational observations',
      ],
      id: [
        'Jadwal laporan keuangan common-size secara horizontal dan vertikal',
        'Perhitungan rasio lancar, rasio cepat, utang terhadap ekuitas, dan margin laba bersih',
        'Ringkasan eksekutif yang menerjemahkan rasio keuangan menjadi observasi operasional yang jelas',
      ],
    },
    tools: {
      en: ['Financial Ratios', 'Balance Sheet', 'Income Statement', 'Microsoft Excel'],
      id: ['Rasio Keuangan', 'Neraca', 'Laporan Laba Rugi', 'Microsoft Excel'],
    },
    liveLabel: {
      en: 'View Project Details',
      id: 'Lihat Detail Proyek',
    },
  },
  {
    id: 'project-2',
    tone: 'mint',
    mockupType: 'budget',
    liveUrl: 'https://example.com/project-2',
    category: {
      en: 'Budget Planning & Analysis',
      id: 'Perencanaan & Analisis Anggaran',
    },
    title: {
      en: 'Operational Budget & Variance Tracking Workbook',
      id: 'Workbook Anggaran Operasional & Pelacakan Varians',
    },
    cardDescription: {
      en: 'Departmental expense allocation and budget-versus-actual variance template designed to monitor monthly spending discipline.',
      id: 'Template alokasi biaya departemen dan varians anggaran terhadap realisasi untuk memantau disiplin pengeluaran bulanan.',
    },
    summary: {
      en: 'An organised budget planning and expense monitoring spreadsheet designed to compare planned allocations against actual monthly expenditures and highlight key variances.',
      id: 'Spreadsheet perencanaan anggaran dan pemantauan pengeluaran yang terorganisir untuk membandingkan alokasi rencana dengan realisasi bulanan serta menyoroti varians utama.',
    },
    deliverables: {
      en: [
        'Monthly operating expense budget template categorised by cost centre',
        'Automated variance formulas (favourable vs. unfavourable deviations)',
        'Pivot Table summary views for rapid monthly management review',
      ],
      id: [
        'Template anggaran biaya operasional bulanan yang dikelompokkan per pusat biaya',
        'Rumus varians otomatis (deviasi menguntungkan vs. tidak menguntungkan)',
        'Tampilan ringkasan Pivot Table untuk tinjauan manajemen bulanan yang cepat',
      ],
    },
    tools: {
      en: ['Budget Analysis', 'Pivot Tables', 'Expense Tracking', 'Excel Formulas'],
      id: ['Analisis Anggaran', 'Pivot Table', 'Pelacakan Biaya', 'Rumus Excel'],
    },
    liveLabel: {
      en: 'Open Live Workbook',
      id: 'Buka Workbook',
    },
  },
  {
    id: 'project-3',
    tone: 'pink',
    mockupType: 'ledger',
    liveUrl: 'https://example.com/project-3',
    category: {
      en: 'Accounting Reporting',
      id: 'Pelaporan Akuntansi',
    },
    title: {
      en: 'End-to-End General Ledger & Financial Reporting Cycle',
      id: 'Siklus Buku Besar & Pelaporan Keuangan Menyeluruh',
    },
    cardDescription: {
      en: 'Complete bookkeeping workflow from journal entries and trial balance reconciliation to Income Statement, Balance Sheet, and Cash Flow preparation.',
      id: 'Alur kerja pembukuan lengkap mulai dari entri jurnal dan rekonsiliasi neraca saldo hingga penyusunan Laporan Laba Rugi, Neraca, dan Arus Kas.',
    },
    summary: {
      en: 'A complete accounting cycle workflow demonstrating methodical transaction recording, account reconciliation, adjusting entries, and core financial statement preparation.',
      id: 'Alur siklus akuntansi lengkap yang menampilkan pencatatan transaksi secara metodis, rekonsiliasi akun, jurnal penyesuaian, serta penyusunan laporan keuangan inti.',
    },
    deliverables: {
      en: [
        'Chronological general journal entries and categorised general ledger accounts',
        'Unadjusted and adjusted trial balance reconciliation schedules',
        'Formatted Income Statement, Statement of Financial Position, and Cash Flow Statement',
      ],
      id: [
        'Entri jurnal umum kronologis dan pengelompokan akun buku besar',
        'Jadwal rekonsiliasi neraca saldo sebelum dan sesudah penyesuaian',
        'Laporan Laba Rugi, Laporan Posisi Keuangan, dan Laporan Arus Kas terformat rapi',
      ],
    },
    tools: {
      en: [
        'General Ledger',
        'Journal Entries',
        'Account Reconciliation',
        'Financial Reporting',
      ],
      id: [
        'Buku Besar',
        'Entri Jurnal',
        'Rekonsiliasi Akun',
        'Pelaporan Keuangan',
      ],
    },
    liveLabel: {
      en: 'View Full Report',
      id: 'Lihat Laporan Lengkap',
    },
  },
];
