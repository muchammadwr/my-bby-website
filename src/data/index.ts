import type {
  AboutCardItem,
  ExpertiseItem,
  FloatingCardItem,
  HighlightItem,
  Language,
  NavItem,
  ProjectItem,
  WorkspaceRowItem,
} from '../types/portfolio';
import { EXPERTISE_DATA, HIGHLIGHTS_DATA } from './expertise';
import { ABOUT_DATA, EDUCATION_DATA, HERO_DATA } from './profile';
import { PROJECTS_DATA } from './projects';
import { SITE_CONFIG } from './siteConfig';
import { NAV_DATA, UI_TEXT } from './uiText';

export { SITE_CONFIG } from './siteConfig';

/**
 * Resolves all portfolio content into a clean, strongly-typed object
 * for the active language ('en' for English UK, 'id' for Bahasa Indonesia).
 */
export function getPortfolioContent(lang: Language) {
  const navItems: NavItem[] = NAV_DATA.map((item) => ({
    id: item.id,
    href: item.href,
    label: item.label[lang],
  }));

  const highlights: HighlightItem[] = HIGHLIGHTS_DATA.map((item) => ({
    id: item.id,
    icon: item.icon,
    label: item.label[lang],
  }));

  const floatingCards: FloatingCardItem[] = HERO_DATA.floatingCards.map(
    (card) => ({
      id: card.id,
      tone: card.tone,
      icon: card.icon,
      label: card.label[lang],
      value: card.value[lang],
    })
  );

  const workspaceRows: WorkspaceRowItem[] = ABOUT_DATA.workspace.rows.map(
    (row) => ({
      id: row.id,
      tone: row.tone,
      label: row.label[lang],
      status: row.status[lang],
    })
  );

  const aboutCards: AboutCardItem[] = ABOUT_DATA.cards.map((card) => ({
    id: card.id,
    tone: card.tone,
    icon: card.icon,
    title: card.title[lang],
    description: card.description[lang],
  }));

  const expertiseItems: ExpertiseItem[] = EXPERTISE_DATA.map((item) => ({
    id: item.id,
    tone: item.tone,
    icon: item.icon,
    title: item.title[lang],
    description: item.description[lang],
    skills: item.skills[lang],
  }));

  const projects: ProjectItem[] = PROJECTS_DATA.map((project) => ({
    id: project.id,
    tone: project.tone,
    mockupType: project.mockupType,
    liveUrl: project.liveUrl,
    category: project.category[lang],
    title: project.title[lang],
    cardDescription: project.cardDescription[lang],
    summary: project.summary[lang],
    deliverables: project.deliverables[lang],
    tools: project.tools[lang],
    liveLabel: project.liveLabel[lang],
  }));

  return {
    site: {
      brandName: SITE_CONFIG.brandName,
      contact: SITE_CONFIG.contact,
      assets: SITE_CONFIG.assets,
      documentTitle: SITE_CONFIG.documentTitle[lang],
      education: {
        period: SITE_CONFIG.education.period,
        institution: SITE_CONFIG.education.institution[lang],
        degree: SITE_CONFIG.education.degree[lang],
      },
    },
    navItems,
    navbar: {
      ariaNav: UI_TEXT.navbar.ariaNav[lang],
      homeAria: UI_TEXT.navbar.homeAria[lang],
      logoAlt: UI_TEXT.navbar.logoAlt[lang],
      switchToLight: UI_TEXT.navbar.switchToLight[lang],
      switchToDark: UI_TEXT.navbar.switchToDark[lang],
      openMenu: UI_TEXT.navbar.openMenu[lang],
      languageAria: UI_TEXT.navbar.languageAria[lang],
    },
    hero: {
      badge: HERO_DATA.badge[lang],
      headline: {
        prefix: HERO_DATA.headline.prefix[lang],
        gradient: HERO_DATA.headline.gradient[lang],
        middle: HERO_DATA.headline.middle[lang],
        underline: HERO_DATA.headline.underline[lang],
      },
      bio: {
        intro: HERO_DATA.bio.intro[lang],
        body: HERO_DATA.bio.body[lang],
      },
      cta: {
        primary: HERO_DATA.cta.primary[lang],
        secondary: HERO_DATA.cta.secondary[lang],
      },
      specialtiesLabel: HERO_DATA.specialtiesLabel[lang],
      specialties: HERO_DATA.specialties.map((item) => ({
        id: item.id,
        tone: item.tone,
        label: item.label[lang],
      })),
      portraitAlt: HERO_DATA.portraitAlt[lang],
      floatingCards,
    },
    highlights: {
      ariaLabel: UI_TEXT.highlights.ariaLabel[lang],
      items: highlights,
    },
    about: {
      eyebrow: ABOUT_DATA.eyebrow[lang],
      heading: {
        prefix: ABOUT_DATA.heading.prefix[lang],
        gradient: ABOUT_DATA.heading.gradient[lang],
      },
      paragraphs: {
        firstPrefix: ABOUT_DATA.paragraphs.firstPrefix[lang],
        firstMiddle: ABOUT_DATA.paragraphs.firstMiddle[lang],
        firstSuffix: ABOUT_DATA.paragraphs.firstSuffix[lang],
        second: ABOUT_DATA.paragraphs.second[lang],
      },
      workspace: {
        title: ABOUT_DATA.workspace.title[lang],
        colAccount: ABOUT_DATA.workspace.colAccount[lang],
        colStatus: ABOUT_DATA.workspace.colStatus[lang],
        rows: workspaceRows,
      },
      cards: aboutCards,
    },
    expertise: {
      eyebrow: UI_TEXT.expertise.eyebrow[lang],
      headingPrefix: UI_TEXT.expertise.headingPrefix[lang],
      headingGradient: UI_TEXT.expertise.headingGradient[lang],
      subtitle: UI_TEXT.expertise.subtitle[lang],
      items: expertiseItems,
    },
    portfolio: {
      eyebrow: UI_TEXT.portfolio.eyebrow[lang],
      headingPrefix: UI_TEXT.portfolio.headingPrefix[lang],
      headingGradient: UI_TEXT.portfolio.headingGradient[lang],
      subtitle: UI_TEXT.portfolio.subtitle[lang],
      viewProject: UI_TEXT.portfolio.viewProject[lang],
      openDetailsPrefix: UI_TEXT.portfolio.openDetailsPrefix[lang],
      projects,
    },
    modal: {
      closeAria: UI_TEXT.modal.closeAria[lang],
      deliverablesHeading: UI_TEXT.modal.deliverablesHeading[lang],
      toolsHeading: UI_TEXT.modal.toolsHeading[lang],
      defaultLiveLabel: UI_TEXT.modal.defaultLiveLabel[lang],
    },
    education: {
      eyebrow: EDUCATION_DATA.eyebrow[lang],
      heading: {
        prefix: EDUCATION_DATA.heading.prefix[lang],
        gradient: EDUCATION_DATA.heading.gradient[lang],
      },
      levelLabel: EDUCATION_DATA.levelLabel[lang],
      graduationPrefix: EDUCATION_DATA.graduationPrefix[lang],
      courseworkHeading: EDUCATION_DATA.courseworkHeading[lang],
      coursework: EDUCATION_DATA.coursework[lang],
    },
    contact: {
      eyebrow: UI_TEXT.contact.eyebrow[lang],
      heading: UI_TEXT.contact.heading[lang],
      subtitle: UI_TEXT.contact.subtitle[lang],
      emailBtn: UI_TEXT.contact.emailBtn[lang],
      linkedinBtn: UI_TEXT.contact.linkedinBtn[lang],
      copyTitle: UI_TEXT.contact.copyTitle[lang],
      copyIdle: UI_TEXT.contact.copyIdle[lang],
      copySuccess: UI_TEXT.contact.copySuccess[lang],
      copyFallback: UI_TEXT.contact.copyFallback[lang],
    },
    footer: {
      tagline: UI_TEXT.footer.tagline[lang],
      navigationHeading: UI_TEXT.footer.navigationHeading[lang],
      connectHeading: UI_TEXT.footer.connectHeading[lang],
      linkedinLabel: UI_TEXT.footer.linkedinLabel[lang],
      rightsReserved: UI_TEXT.footer.rightsReserved[lang],
    },
    backToTop: {
      label: UI_TEXT.backToTop.label[lang],
    },
  };
}

export type PortfolioContent = ReturnType<typeof getPortfolioContent>;
