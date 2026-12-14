import { describe, expect, it } from 'vitest';
import {
  filterFinishedMatches,
  filterUnfinishedMatches,
  type IntelligenceMatch,
} from '@/lib/domain/intelligenceCenter';
import {
  filterMatches,
  getMatchCountry,
  initialMatchFilters,
} from './matchFilters';

function createMatch(overrides: Partial<IntelligenceMatch> = {}): IntelligenceMatch {
  return {
    competition: 'Premier League',
    time: '18:00',
    dateTimeUtc: '2026-12-12T18:00:00Z',
    status: 'PROXIMO',
    team1: 'Arsenal',
    team1Logo: '',
    team2: 'Chelsea',
    team2Logo: '',
    s24Index: 75,
    confidence: 'Alta',
    probability: 0.62,
    slug: 'arsenal-chelsea',
    ...overrides,
  };
}

describe('shared match filters', () => {
  const matches = [
    createMatch(),
    createMatch({
      competition: 'La Liga',
      country: 'España',
      team1: 'Real Madrid',
      team2: 'Barcelona',
      dateTimeUtc: '2026-12-13T20:00:00Z',
      slug: 'real-madrid-barcelona',
    }),
    createMatch({
      status: 'EN VIVO',
      country: 'España',
      slug: 'live-match',
    }),
  ];

  it('uses competition to infer a missing country', () => {
    expect(getMatchCountry(matches[0])).toBe('Inglaterra');
  });

  it('filters by team, status, country, date, and competition together', () => {
    const filtered = filterMatches(matches, {
      ...initialMatchFilters,
      teamQuery: 'barcelona',
      statusFilter: 'PROXIMO',
      country: 'España',
      dateFilter: '2026-12-13',
      competition: 'La Liga',
    });

    expect(filtered.map((match) => match.slug)).toEqual(['real-madrid-barcelona']);
  });

  it('treats every terminal result as finalized while keeping it available to shared filters', () => {
    const finishedMatches = [
      createMatch({ status: 'FINALIZADO', slug: 'finished' }),
      createMatch({ status: 'DESPUÉS DE PRÓRROGA', slug: 'after-extra-time' }),
      createMatch({ status: 'ADJUDICADO', slug: 'awarded' }),
    ];
    const liveMatch = createMatch({ status: 'PENALES', slug: 'penalties' });
    const allMatches = [...finishedMatches, liveMatch];

    expect(filterFinishedMatches(allMatches)).toEqual(finishedMatches);
    expect(filterUnfinishedMatches(allMatches)).toEqual([liveMatch]);
    expect(filterMatches(allMatches, initialMatchFilters)).toEqual(allMatches);
    expect(filterMatches(allMatches, { ...initialMatchFilters, statusFilter: 'FINALIZADO' })).toEqual(finishedMatches);
  });
});
