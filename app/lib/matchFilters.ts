import { isFinishedMatchStatus, type IntelligenceMatch } from '@/lib/domain/intelligenceCenter';

const countryByCompetition: Array<{ country: string; pattern: RegExp }> = [
  { country: 'Argentina', pattern: /argentina|primera division/i },
  { country: 'Brasil', pattern: /brasileirao|brasil/i },
  { country: 'España', pattern: /la ?liga|copa del rey|españa/i },
  { country: 'Inglaterra', pattern: /premier league|fa cup|inglaterra/i },
  { country: 'Italia', pattern: /serie a|italia/i },
  { country: 'Alemania', pattern: /bundesliga|alemania/i },
  { country: 'Francia', pattern: /ligue 1|francia/i },
  { country: 'Portugal', pattern: /primeira liga|portugal/i },
  { country: 'Estados Unidos', pattern: /mls|usa|united states/i },
];

export const matchStatusFilters = [
  { value: 'all', label: 'Todos' },
  { value: 'FINALIZADO', label: 'Finalizados' },
  { value: 'EN VIVO', label: 'En juego' },
  { value: 'PROXIMO', label: 'Próximos juegos' },
  { value: 'ESPECIALES', label: 'Estados especiales' },
] as const;

export type MatchStatusFilter = (typeof matchStatusFilters)[number]['value'];

const liveStatuses = new Set(['EN VIVO', 'ENTRETIEMPO', 'PRÓRROGA', 'DESCANSO', 'PENALES']);
const specialStatuses = new Set(['POSTERGADO', 'CANCELADO', 'SUSPENDIDO', 'ABANDONADO', 'RETRASADO']);

export interface MatchFilterState {
  teamQuery: string;
  statusFilter: MatchStatusFilter;
  country: string;
  dateFilter: string;
  competition: string;
}

export const initialMatchFilters: MatchFilterState = {
  teamQuery: '',
  statusFilter: 'all',
  country: 'Todos los países',
  dateFilter: 'Todas las fechas',
  competition: 'Todas las competiciones',
};

export function getMatchCountry(match: IntelligenceMatch): string {
  if (match.country) {
    return match.country;
  }

  return countryByCompetition.find(({ pattern }) => pattern.test(match.competition))?.country ?? 'Internacional';
}

function matchesStatusFilter(match: IntelligenceMatch, filter: MatchStatusFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'ESPECIALES') return specialStatuses.has(match.status);
  if (filter === 'EN VIVO') return liveStatuses.has(match.status);
  if (filter === 'FINALIZADO') return isFinishedMatchStatus(match.status);
  return match.status === filter;
}

export function filterMatches(matches: IntelligenceMatch[], filters: MatchFilterState): IntelligenceMatch[] {
  const normalizedTeamQuery = filters.teamQuery.trim().toLowerCase();

  return matches
    .filter((match) => matchesStatusFilter(match, filters.statusFilter))
    .filter((match) => filters.country === 'Todos los países' || getMatchCountry(match) === filters.country)
    .filter((match) => filters.dateFilter === 'Todas las fechas' || match.dateTimeUtc?.slice(0, 10) === filters.dateFilter)
    .filter((match) => filters.competition === 'Todas las competiciones' || match.competition === filters.competition)
    .filter((match) => {
      if (!normalizedTeamQuery) return true;
      return [match.team1, match.team2].some((team) => team.toLowerCase().includes(normalizedTeamQuery));
    });
}
