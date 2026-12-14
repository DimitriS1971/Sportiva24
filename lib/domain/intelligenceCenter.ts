export type MatchStatus =
  | 'EN VIVO' | 'PROXIMO' | 'PRÓXIMO' | 'FINALIZADO'
  | 'POSTERGADO' | 'CANCELADO' | 'SUSPENDIDO' | 'ABANDONADO' | 'ADJUDICADO'
  | 'DESPUÉS DE PRÓRROGA' | 'PENALES' | 'ENTRETIEMPO' | 'PRÓRROGA' | 'DESCANSO' | 'RETRASADO';

const finishedMatchStatuses: ReadonlySet<string> = new Set([
  'FINALIZADO',
  'DESPUÉS DE PRÓRROGA',
  'ADJUDICADO',
]);

export function isFinishedMatchStatus(status: string): boolean {
  return finishedMatchStatuses.has(status);
}

export function filterFinishedMatches<T extends { status: string }>(matches: readonly T[]): T[] {
  return matches.filter((match) => isFinishedMatchStatus(match.status));
}

export function filterUnfinishedMatches<T extends { status: string }>(matches: readonly T[]): T[] {
  return matches.filter((match) => !isFinishedMatchStatus(match.status));
}

export type ConfidenceLevel = 'Alta' | 'Media' | 'Baja';

export interface IntelligenceLeague {
  name: string;
  logo?: string;
  badge?: string;
}

export interface IntelligenceMatch {
  competition: string;
  country?: string;
  time: string;
  dateTimeUtc?: string;
  status: MatchStatus;
  team1: string;
  team1Logo: string;
  team2: string;
  team2Logo: string;
  s24Index: number;
  confidence: ConfidenceLevel;
  probability: number;
  slug: string;
  href?: string;
  sourceLabel?: string;
  sourceTier?: 'free' | 'paid' | 'mock';
  homeScore?: number;
  awayScore?: number;
  elapsedMinutes?: number;
}

export interface IntelligenceArticle {
  category: string;
  date: string;
  title: string;
  excerpt: string;
  href?: string;
  teams: [
    { name: string; logo: string },
    { name: string; logo: string }
  ];
}

export interface IntelligenceNewsItem {
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image?: string;
  href?: string;
  team: { name: string; badge: string };
}

export interface IntelligenceRankingItem {
  name: string;
  score: number;
}

export interface IntelligenceEvent {
  day: string;
  month: string;
  title: string;
  time: string;
  note: string;
}

export interface IntelligenceCalendarDay {
  label: string;
  day: string;
  active: boolean;
}

export interface IntelligenceCenterContent {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    image: { src: string; alt: string; width: number; height: number };
  };
  leagues: {
    intro: string;
    title: string;
    helper: string;
    chipLabel: string;
    items: IntelligenceLeague[];
  };
  matches: {
    intro: string;
    title: string;
    ctaLabel: string;
    ctaHref: string;
    items: IntelligenceMatch[];
  };
  analysis: {
    intro: string;
    title: string;
    description: string;
    items: IntelligenceArticle[];
  };
  news: {
    intro: string;
    title: string;
    ctaLabel: string;
    ctaHref: string;
    items: IntelligenceNewsItem[];
  };
  premium: {
    intro: string;
    title: string;
    description: string;
    badge: string;
    headline: string;
    subheadline: string;
  };
  ranking: {
    intro: string;
    title: string;
    items: IntelligenceRankingItem[];
  };
  events: {
    intro: string;
    title: string;
    calendarLabel: string;
    items: IntelligenceEvent[];
    calendarDays?: IntelligenceCalendarDay[];
  };
  newsletter: {
    intro: string;
    title: string;
    description: string;
    emailPlaceholder: string;
    buttonLabel: string;
  };
}
