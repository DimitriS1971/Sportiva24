'use client';

import type { IntelligenceMatch } from '@/lib/domain/intelligenceCenter';
import {
  matchStatusFilters,
  getMatchCountry,
  type MatchFilterState,
} from '@/app/lib/matchFilters';

interface MatchSearchFiltersProps {
  matches: IntelligenceMatch[];
  filters: MatchFilterState;
  onChange: (filters: MatchFilterState) => void;
  showFinishedFilter?: boolean;
  showStatusFilter?: boolean;
}

export default function MatchSearchFilters({
  matches,
  filters,
  onChange,
  showFinishedFilter = true,
  showStatusFilter = true,
}: MatchSearchFiltersProps) {
  const countries = ['Todos los países', ...Array.from(new Set(matches.map(getMatchCountry))).sort()];
  const dates = ['Todas las fechas', ...Array.from(new Set(matches.map((match) => match.dateTimeUtc?.slice(0, 10)).filter(Boolean))).sort()];
  const competitions = ['Todas las competiciones', ...Array.from(new Set(matches.map((match) => match.competition))).sort()];
  const availableStatusFilters = showFinishedFilter
    ? matchStatusFilters
    : matchStatusFilters.filter((filter) => filter.value !== 'FINALIZADO');

  const updateFilter = <Key extends keyof MatchFilterState,>(
    key: Key,
    value: MatchFilterState[Key],
  ) => onChange({ ...filters, [key]: value });

  return (
    <div className="mb-7 flex flex-col items-start gap-3 sm:flex-row sm:items-end">
      <div className="w-full sm:w-64">
        <label className="mb-2 block text-sm font-semibold text-gray-300" htmlFor="match-team-search">Equipo</label>
        <input
          id="match-team-search"
          type="text"
          value={filters.teamQuery}
          onChange={(event) => updateFilter('teamQuery', event.target.value)}
          placeholder="Buscar equipo"
          className="stadium-control h-11 w-full rounded-lg border border-blue-500/50 bg-slate-950 px-3 text-sm font-medium text-white placeholder:text-slate-400 outline-none transition-colors focus:border-blue-400"
        />
      </div>
      {showStatusFilter ? (
        <div className="w-full sm:w-52">
          <label className="mb-2 block text-sm font-semibold text-gray-300" htmlFor="match-status">Estado</label>
          <select
            id="match-status"
            value={filters.statusFilter}
            onChange={(event) => {
              const selectedFilter = availableStatusFilters.find((filter) => filter.value === event.target.value);
              if (selectedFilter) updateFilter('statusFilter', selectedFilter.value);
            }}
            className="stadium-control h-11 w-full rounded-lg border border-blue-500/50 bg-slate-950 px-3 text-sm font-semibold text-blue-200 outline-none transition-colors focus:border-blue-400"
          >
            {availableStatusFilters.map((filter) => <option key={filter.value} value={filter.value}>{filter.label}</option>)}
          </select>
        </div>
      ) : null}
      <div className="w-full sm:w-56">
        <label className="mb-2 block text-sm font-semibold text-gray-300" htmlFor="match-country">País</label>
        <select
          id="match-country"
          value={filters.country}
          onChange={(event) => updateFilter('country', event.target.value)}
          className="stadium-control h-11 w-full rounded-lg border border-blue-500/50 bg-slate-950 px-3 text-sm font-semibold text-blue-200 outline-none transition-colors focus:border-blue-400"
        >
          {countries.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </div>
      <div className="w-full sm:w-52">
        <label className="mb-2 block text-sm font-semibold text-gray-300" htmlFor="match-date">Fecha</label>
        <select
          id="match-date"
          value={filters.dateFilter}
          onChange={(event) => updateFilter('dateFilter', event.target.value)}
          className="stadium-control h-11 w-full rounded-lg border border-blue-500/50 bg-slate-950 px-3 text-sm font-semibold text-blue-200 outline-none transition-colors focus:border-blue-400"
        >
          {dates.map((option) => <option key={option} value={option}>{option === 'Todas las fechas' ? option : new Date(`${option}T12:00:00`).toLocaleDateString('es-ES')}</option>)}
        </select>
      </div>
      <div className="w-full sm:w-60">
        <label className="mb-2 block text-sm font-semibold text-gray-300" htmlFor="match-competition">Competición</label>
        <select
          id="match-competition"
          value={filters.competition}
          onChange={(event) => updateFilter('competition', event.target.value)}
          className="stadium-control h-11 w-full rounded-lg border border-blue-500/50 bg-slate-950 px-3 text-sm font-semibold text-blue-200 outline-none transition-colors focus:border-blue-400"
        >
          {competitions.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </div>
    </div>
  );
}
