'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import { filterUnfinishedMatches, type IntelligenceMatch } from '@/lib/domain/intelligenceCenter';
import { sortMatchesByImportance } from '@/app/lib/footballMatchPriority';
import {
  filterMatches,
  initialMatchFilters,
  type MatchFilterState,
} from '@/app/lib/matchFilters';
import MatchCardNew from './MatchCardNew';
import MatchSearchFilters from './MatchSearchFilters';

const liveStatuses = new Set(['EN VIVO', 'ENTRETIEMPO', 'PRÓRROGA', 'DESCANSO', 'PENALES']);
const upcomingStatuses = new Set(['PROXIMO', 'PRÓXIMO', 'POSTERGADO', 'RETRASADO']);

function statusGroup(status: string): 'live' | 'upcoming' | 'special' {
  if (liveStatuses.has(status)) return 'live';
  if (upcomingStatuses.has(status)) return 'upcoming';
  return 'special';
}

function sortUpcomingMatchesByKickoff(matches: IntelligenceMatch[]): IntelligenceMatch[] {
  return [...matches].sort((first, second) => {
    const firstTime = first.dateTimeUtc ? new Date(first.dateTimeUtc).getTime() : Number.MAX_SAFE_INTEGER;
    const secondTime = second.dateTimeUtc ? new Date(second.dateTimeUtc).getTime() : Number.MAX_SAFE_INTEGER;
    return firstTime - secondTime;
  });
}

export default function MatchExplorer({ matches }: { matches: IntelligenceMatch[] }) {
  const router = useRouter();
  const [filters, setFilters] = useState<MatchFilterState>(initialMatchFilters);
  const availableMatches = filterUnfinishedMatches(matches);
  const filteredMatches = filterMatches(availableMatches, filters);
  const visibleMatches = [
    ...sortMatchesByImportance(filteredMatches.filter((match) => statusGroup(match.status) === 'live')).slice(0, 20),
    ...sortUpcomingMatchesByKickoff(filteredMatches.filter((match) => statusGroup(match.status) === 'upcoming')).slice(0, 30),
    ...sortMatchesByImportance(filteredMatches.filter((match) => statusGroup(match.status) === 'special')),
  ];

  useEffect(() => {
    const refreshInterval = window.setInterval(() => router.refresh(), 30_000);
    return () => window.clearInterval(refreshInterval);
  }, [router]);

  return (
    <div className="mx-auto max-w-7xl">
      <MatchSearchFilters matches={availableMatches} filters={filters} onChange={setFilters} showFinishedFilter={false} />

      {visibleMatches.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleMatches.map((match, index) => {
            const group = statusGroup(match.status);
            const previousGroup = visibleMatches[index - 1] ? statusGroup(visibleMatches[index - 1].status) : undefined;
            const sectionTitle = group === 'live'
              ? 'En vivo'
              : group === 'upcoming'
                ? 'Próximos partidos'
                : 'Estados especiales';

            return (
              <div key={match.slug} className="contents">
                {previousGroup !== group ? (
                  <div className="col-span-full mt-4 flex items-center justify-between border-b border-slate-800 pb-3 first:mt-0">
                    <h2 className="text-2xl font-semibold text-white">{sectionTitle}</h2>
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">{match.status === 'EN VIVO' ? 'Prioridad en tiempo real' : 'Por importancia'}</span>
                  </div>
                ) : null}
                <MatchCardNew
                  competition={match.competition}
                  time={match.time}
                  status={match.status === 'PROXIMO' ? 'PRÓXIMO' : match.status}
                  dateTimeUtc={match.dateTimeUtc}
                  team1={match.team1}
                  team1Logo={match.team1Logo}
                  team2={match.team2}
                  team2Logo={match.team2Logo}
                  s24Index={match.s24Index}
                  confidence={match.confidence}
                  probability={match.probability}
                  slug={match.slug}
                  href={`/match/${match.slug}`}
                  sourceLabel={match.sourceLabel}
                  sourceTier={match.sourceTier}
                  homeScore={match.homeScore}
                  awayScore={match.awayScore}
                  elapsedMinutes={match.elapsedMinutes}
                />
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 px-5 py-4 text-sm text-amber-200">
          {filters.teamQuery.trim()
            ? `No hay partidos para “${filters.teamQuery.trim()}” con los filtros actuales.`
            : 'No hay partidos confiables para mostrar con este filtro.'}
        </div>
      )}
    </div>
  );
}