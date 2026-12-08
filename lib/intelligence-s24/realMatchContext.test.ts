import { describe, expect, it } from 'vitest';

import { mapLeagueStandings } from './realMatchContext';

describe('mapLeagueStandings', () => {
  it('maps all standings fields and returns teams in position order', () => {
    const standings = mapLeagueStandings([
      {
        rank: 2,
        team: { id: 2, name: 'Team B', logo: 'https://example.com/team-b.png' },
        points: 18,
        goalsDiff: 6,
        form: 'WWDLW',
        goals: { for: 20, against: 14 },
        all: { played: 8, win: 5, draw: 3, lose: 0 },
      },
      {
        rank: 1,
        team: { id: 1, name: 'Team A' },
        points: 21,
        goalsDiff: 12,
        all: { played: 8, win: 7, draw: 0, lose: 1 },
      },
      { rank: 3, team: { name: 'Missing ID' } },
      { rank: 4, team: { id: 4 } },
    ]);

    expect(standings).toEqual([
      {
        teamId: 1,
        teamName: 'Team A',
        teamLogo: undefined,
        position: 1,
        points: 21,
        played: 8,
        won: 7,
        drawn: 0,
        lost: 1,
        goalsFor: undefined,
        goalsAgainst: undefined,
        goalDifference: 12,
        form: undefined,
      },
      {
        teamId: 2,
        teamName: 'Team B',
        teamLogo: 'https://example.com/team-b.png',
        position: 2,
        points: 18,
        played: 8,
        won: 5,
        drawn: 3,
        lost: 0,
        goalsFor: 20,
        goalsAgainst: 14,
        goalDifference: 6,
        form: 'WWDLW',
      },
    ]);
  });
});
