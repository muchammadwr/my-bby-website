export type Theme = 'light' | 'dark';

export type AccentTone = 'lavender' | 'mint' | 'pink';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  cardDescription: string;
  summary: string;
  deliverables: string[];
  tools: string[];
  liveUrl: string;
  liveLabel: string;
  tone: AccentTone;
  mockupType: 'ratio' | 'budget' | 'ledger';
}

export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  skills: string[];
  tone: AccentTone;
  icon: 'accounting' | 'reporting' | 'analysis' | 'bookkeeping' | 'excel' | 'admin';
}

export interface HighlightItem {
  id: string;
  label: string;
  icon: 'reporting' | 'bookkeeping' | 'analysis' | 'operations' | 'admin';
}

export interface AboutCardItem {
  id: string;
  title: string;
  description: string;
  tone: AccentTone;
  icon: 'academic' | 'interests' | 'values';
}
