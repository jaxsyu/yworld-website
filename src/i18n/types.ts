export type Locale = 'en' | 'zh';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FormatCard {
  tag: string;
  title: string;
  bullets: string[];
}

export interface FlowStep {
  title: string;
  description: string;
}

export interface FeatureItem {
  title: string;
  description: string;
}

export interface CompareRow {
  label: string;
  yworld: string;
  markdownOnly: string;
  office: string;
}

export interface ChangelogEntry {
  title: string;
  date: string;
  htmlUrl: string;
  note: string;
  isCurrent?: boolean;
}

export interface AppWindowTab {
  id: string;
  label: string;
  outlineTitle: string;
  outlineLines: string[];
  pageTitle: string;
  /** Plain segments; use ** around text for bold in markdown demo only */
  pageParagraphs: string[][];
  pdfMode?: boolean;
  pdfNote?: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    themeColorLight: string;
    themeColorDark: string;
  };
  header: {
    logoLabel: string;
    nav: {
      formats: string;
      safety: string;
      features: string;
      changelog: string;
      faq: string;
    };
    switchToZh: string;
    switchToEn: string;
    themeToDark: string;
    themeToLight: string;
    githubReleases: string;
  };
  hero: {
    pill: string;
    title: string;
    subtitle: string;
    downloadBeta: string;
    seeFormats: string;
    note: string;
    windowAria: string;
  };
  appWindow: {
    tabs: AppWindowTab[];
    pdfToolbar: string[];
    pdfSegOutline: string;
    pdfSegThumbnails: string;
  };
  formats: {
    title: string;
    subtitle: string;
    cards: FormatCard[];
  };
  safety: {
    title: string;
    subtitle: string;
    steps: FlowStep[];
    cards: { title: string; body: string }[];
  };
  features: {
    title: string;
    items: FeatureItem[];
    comingSoon: string;
  };
  compare: {
    title: string;
    subtitle: string;
    colEmpty: string;
    colYworld: string;
    colMarkdown: string;
    colOffice: string;
    rows: CompareRow[];
  };
  changelog: {
    title: string;
    currentTag: string;
    entries: ChangelogEntry[];
  };
  faq: {
    title: string;
    items: FaqItem[];
  };
  finalCta: {
    title: string;
    subtitle: string;
    downloadMac: string;
    allReleases: string;
  };
  footer: {
    tagline: string;
    githubReleases: string;
  };
}