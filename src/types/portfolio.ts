export type Theme = 'light' | 'dark';

export type Language = 'en' | 'id';

export type AccentTone = 'lavender' | 'mint' | 'pink';

export interface LocalizedText {
  en: string;
  id: string;
}

export interface LocalizedList {
  en: string[];
  id: string[];
}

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

export interface FloatingCardItem {
  id: string;
  label: string;
  value: string;
  tone: AccentTone;
  icon: 'education' | 'focus' | 'interest';
}

export interface WorkspaceRowItem {
  id: string;
  label: string;
  status: string;
  tone: AccentTone;
}
