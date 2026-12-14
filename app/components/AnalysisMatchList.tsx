'use client';

import { useState } from 'react';
import MatchCardNew from '@/app/components/MatchCardNew';
import type { IntelligenceMatch } from '@/lib/domain/intelligenceCenter';
import MatchSearchFilters from '@/app/components/MatchSearchFilters';
import {
  filterMatches,
  initialMatchFilters,
  type MatchFilterState,
} from '@/app/lib/matchFilters';

export default function AnalysisMatchList({ matches }: { matches: IntelligenceMatch[] }) {
  const [filters, setFilters] = useState<MatchFilterState>(initialMatchFilters);
  const filteredMatches = filterMatches(matches, filters);

  return (
    <>
      <MatchSearchFilters matches={matches} filters={filters} onChange={setFilters} showStatusFilter={false} />

      {filteredMatches.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredMatches.map((analysis) => (
            <MatchCardNew
              key={analysis.slug}
              competition={analysis.competition}
              time={analysis.time}
              dateTimeUtc={analysis.dateTimeUtc}
              status={analysis.status === 'PROXIMO' ? 'PRÓXIMO' : analysis.status}
              team1={analysis.team1}
              team1Logo={analysis.team1Logo}
              team2={analysis.team2}
              team2Logo={analysis.team2Logo}
              s24Index={analysis.s24Index}
              confidence={analysis.confidence}
              probability={analysis.probability}
              slug={analysis.slug}
              href={`/analisis/${analysis.slug}`}
              sourceLabel={analysis.sourceLabel}
              sourceTier={analysis.sourceTier}
              homeScore={analysis.homeScore}
              awayScore={analysis.awayScore}
              elapsedMinutes={analysis.elapsedMinutes}
            />
          ))}
        </div>
      ) : (
        <section className="rounded-2xl border border-gray-800 bg-gray-950/70 p-8 text-center">
          <h2 className="text-2xl font-semibold text-white">No hay análisis con esos filtros</h2>
          <p className="mt-2 text-gray-400">Prueba con otra búsqueda o ajusta los filtros seleccionados.</p>
        </section>
      )}
    </>
  );
}
