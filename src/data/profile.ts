import type { AccentTone, LocalizedList, LocalizedText } from '../types/portfolio';

/**
 * ============================================================================
 * PROFILE DATA (Hero, About, & Education Coursework)
 * Edit bio, headlines, highlight cards, and coursework here.
 * ============================================================================
 */
export const HERO_DATA = {
  badge: {
    en: 'ACCOUNTING & FINANCE PROFESSIONAL',
    id: 'PROFESIONAL AKUNTANSI & KEUANGAN',
  },
  headline: {
    prefix: { en: 'Turning', id: 'Mengubah' },
    gradient: { en: 'Financial Data', id: 'Data Keuangan' },
    middle: { en: 'Into Meaningful', id: 'Menjadi Wawasan' },
    underline: { en: 'Business Insights.', id: 'Bisnis Bermakna.' },
  },
  bio: {
    intro: { en: "Hello, I'm", id: 'Halo, saya' },
    body: {
      en: '. I have an academic background in Accounting from Universitas Terbuka (Indonesia Open University), with an interest in financial reporting, accounting operations, and financial analysis. I enjoy transforming financial information into accurate reports and meaningful insights.',
      id: '. Saya memiliki latar belakang akademik di bidang Akuntansi dari Universitas Terbuka, dengan minat pada pelaporan keuangan, operasional akuntansi, dan analisis keuangan. Saya senang mengolah informasi keuangan menjadi laporan yang akurat serta wawasan yang bernilai.',
    },
  },
  cta: {
    primary: { en: 'Explore My Portfolio', id: 'Lihat Portofolio Saya' },
    secondary: { en: 'Get In Touch', id: 'Hubungi Saya' },
  },
  specialtiesLabel: {
    en: 'Core Specialties',
    id: 'Spesialisasi Utama',
  },
  specialties: [
    {
      id: 'reporting',
      tone: 'lavender' as AccentTone,
      label: { en: 'Financial Reporting', id: 'Pelaporan Keuangan' },
    },
    {
      id: 'bookkeeping',
      tone: 'mint' as AccentTone,
      label: { en: 'Bookkeeping', id: 'Pembukuan' },
    },
    {
      id: 'admin',
      tone: 'pink' as AccentTone,
      label: { en: 'Business Administration', id: 'Administrasi Bisnis' },
    },
  ],
  portraitAlt: {
    en: 'Portrait of Nasrul Hayati',
    id: 'Potret Nasrul Hayati',
  },
  floatingCards: [
    {
      id: 'education',
      tone: 'lavender' as AccentTone,
      icon: 'education' as const,
      label: { en: 'Education', id: 'Pendidikan' },
      value: { en: 'Bachelor of Accounting', id: 'Sarjana Akuntansi' },
    },
    {
      id: 'focus',
      tone: 'mint' as AccentTone,
      icon: 'focus' as const,
      label: { en: 'Focus', id: 'Fokus' },
      value: { en: 'Accounting & Finance', id: 'Akuntansi & Keuangan' },
    },
    {
      id: 'interest',
      tone: 'pink' as AccentTone,
      icon: 'interest' as const,
      label: { en: 'Interest', id: 'Minat' },
      value: { en: 'Financial Analysis', id: 'Analisis Keuangan' },
    },
  ],
};

export interface AboutCardData {
  id: string;
  tone: AccentTone;
  icon: 'academic' | 'interests' | 'values';
  title: LocalizedText;
  description: LocalizedText;
}

export const ABOUT_DATA = {
  eyebrow: { en: 'ABOUT ME', id: 'TENTANG SAYA' },
  heading: {
    prefix: { en: 'More Than Numbers, Creating', id: 'Lebih dari Sekadar Angka, Menciptakan' },
    gradient: { en: 'Financial Clarity.', id: 'Kejelasan Finansial.' },
  },
  paragraphs: {
    firstPrefix: { en: 'I am', id: 'Saya' },
    firstMiddle: {
      en: ', an accounting and finance professional with an academic foundation in the Bachelor of Accounting programme at',
      id: ', seorang profesional akuntansi dan keuangan dengan fondasi akademik pada program Sarjana Akuntansi di',
    },
    firstSuffix: {
      en: '. My work centres on organising financial records with precision, preparing reliable reports, and supporting transparent business administration.',
      id: '. Pekerjaan saya berfokus pada penataan catatan keuangan secara presisi, penyusunan laporan yang andal, serta dukungan administrasi bisnis yang transparan.',
    },
    second: {
      en: 'I believe that well-structured accounting goes beyond compliance—it provides clarity that empowers sound operational and strategic decisions. By combining methodical bookkeeping with data-driven financial analysis, I aim to turn raw figures into clear, actionable narratives.',
      id: 'Saya percaya bahwa akuntansi yang terstruktur bukan sekadar kepatuhan—melainkan memberikan kejelasan untuk mendukung keputusan operasional dan strategis yang tepat. Dengan memadukan pembukuan yang metodis dan analisis keuangan berbasis data, saya mengubah angka mentah menjadi narasi yang jelas dan dapat ditindaklanjuti.',
    },
  },
  workspace: {
    title: {
      en: 'Structured Financial Clarity',
      id: 'Kejelasan Keuangan Terstruktur',
    },
    colAccount: { en: 'Account Classification', id: 'Klasifikasi Akun' },
    colStatus: { en: 'Verification', id: 'Verifikasi' },
    rows: [
      {
        id: 'ledger',
        tone: 'mint' as AccentTone,
        label: {
          en: 'General Ledger & Journal Entries',
          id: 'Buku Besar & Entri Jurnal',
        },
        status: { en: 'Reconciled', id: 'Terekonsiliasi' },
      },
      {
        id: 'position',
        tone: 'lavender' as AccentTone,
        label: {
          en: 'Statement of Financial Position',
          id: 'Laporan Posisi Keuangan',
        },
        status: { en: 'Balanced', id: 'Seimbang' },
      },
      {
        id: 'cashflow',
        tone: 'pink' as AccentTone,
        label: {
          en: 'Cash Flow & Budget Review',
          id: 'Arus Kas & Tinjauan Anggaran',
        },
        status: { en: 'Structured', id: 'Terstruktur' },
      },
    ],
  },
  cards: [
    {
      id: 'academic',
      tone: 'lavender',
      icon: 'academic',
      title: { en: 'Academic Background', id: 'Latar Belakang Akademik' },
      description: {
        en: 'Bachelor of Accounting at Universitas Terbuka (Indonesia Open University), building strong theoretical and practical fluency in accounting standards and financial management.',
        id: 'Sarjana Akuntansi di Universitas Terbuka, membangun penguasaan teori dan praktik yang kuat dalam standar akuntansi serta manajemen keuangan.',
      },
    },
    {
      id: 'interests',
      tone: 'mint',
      icon: 'interests',
      title: { en: 'Professional Interests', id: 'Minat Profesional' },
      description: {
        en: 'Financial reporting, systematic bookkeeping, financial performance analysis, Excel-based financial modelling, and structured business administration.',
        id: 'Pelaporan keuangan, pembukuan sistematis, analisis kinerja keuangan, pemodelan keuangan berbasis Excel, dan administrasi bisnis terstruktur.',
      },
    },
    {
      id: 'values',
      tone: 'pink',
      icon: 'values',
      title: { en: 'Core Values', id: 'Nilai Utama' },
      description: {
        en: 'Accuracy, integrity, accountability, and continuous improvement in delivering clear and dependable financial documentation.',
        id: 'Ketelitian, integritas, akuntabilitas, dan perbaikan berkelanjutan dalam menyajikan dokumentasi keuangan yang jelas dan terpercaya.',
      },
    },
  ] satisfies AboutCardData[],
};

export const EDUCATION_DATA = {
  eyebrow: { en: 'ACADEMIC FOUNDATION', id: 'FONDASI AKADEMIK' },
  heading: {
    prefix: { en: 'Education', id: 'Pendidikan' },
    gradient: { en: '& Coursework.', id: '& Mata Kuliah.' },
  },
  levelLabel: { en: 'Higher Education', id: 'Pendidikan Tinggi' },
  graduationPrefix: { en: 'Graduation Year:', id: 'Periode Studi:' },
  courseworkHeading: { en: 'Relevant Coursework', id: 'Mata Kuliah Relevan' },
  coursework: {
    en: [
      'Financial Accounting',
      'Managerial Accounting',
      'Financial Statement Analysis',
      'Auditing & Assurance',
      'Taxation',
      'Accounting Information Systems',
      'Financial Management',
      'Business Administration',
    ],
    id: [
      'Akuntansi Keuangan',
      'Akuntansi Manajerial',
      'Analisis Laporan Keuangan',
      'Pengauditan & Asurans',
      'Perpajakan',
      'Sistem Informasi Akuntansi',
      'Manajemen Keuangan',
      'Administrasi Bisnis',
    ],
  } satisfies LocalizedList,
};
