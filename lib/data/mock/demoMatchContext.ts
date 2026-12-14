import type { Match } from '@/lib/data/types/domain';
import type {
  RealMatchContext,
  RealRecentMatch,
  RealTeamStanding,
} from '@/lib/intelligence-s24/realMatchContext';
import { demoFootballMatches } from './demoFootballData';

function formatDemoDate(value: string): string {
  return new Date(value).toLocaleDateString('es-AR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'America/Argentina/Buenos_Aires',
  });
}

function getCompetitionStandings(competition: string): RealTeamStanding[] {
  const teams = new Map<string, {
    played: number;
    won: number;
    drawn: number;
    lost: number;
    goalsFor: number;
    goalsAgainst: number;
  }>();

  for (const match of demoFootballMatches.filter((item) => item.competition === competition)) {
    const home = teams.get(match.homeTeam.name) ?? { played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0 };
    const away = teams.get(match.awayTeam.name) ?? { played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0 };
    const homeGoals = match.homeScore ?? 0;
    const awayGoals = match.awayScore ?? 0;

    home.played += 1;
    away.played += 1;
    home.goalsFor += homeGoals;
    home.goalsAgainst += awayGoals;
    away.goalsFor += awayGoals;
    away.goalsAgainst += homeGoals;

    if (homeGoals > awayGoals) {
      home.won += 1;
      away.lost += 1;
    } else if (homeGoals < awayGoals) {
      away.won += 1;
      home.lost += 1;
    } else {
      home.drawn += 1;
      away.drawn += 1;
    }

    teams.set(match.homeTeam.name, home);
    teams.set(match.awayTeam.name, away);
  }

  return Array.from(teams.entries())
    .map(([teamName, stats], index) => ({
      teamId: index + 1,
      teamName,
      position: 0,
      played: stats.played,
      won: stats.won,
      drawn: stats.drawn,
      lost: stats.lost,
      goalsFor: stats.goalsFor,
      goalsAgainst: stats.goalsAgainst,
      goalDifference: stats.goalsFor - stats.goalsAgainst,
      points: (stats.won * 3) + stats.drawn,
    }))
    .sort((left, right) => (right.points ?? 0) - (left.points ?? 0) || (right.goalDifference ?? 0) - (left.goalDifference ?? 0))
    .map((team, index) => ({ ...team, position: index + 1 }));
}

function toRecentMatch(match: Match, teamName: string): RealRecentMatch {
  const isHome = match.homeTeam.name === teamName;
  const scored = isHome ? match.homeScore ?? 0 : match.awayScore ?? 0;
  const conceded = isHome ? match.awayScore ?? 0 : match.homeScore ?? 0;

  return {
    date: formatDemoDate(match.dateTimeUtc ?? ''),
    dateTimeUtc: match.dateTimeUtc,
    venue: isHome ? 'home' : 'away',
    opponent: isHome ? match.awayTeam.name : match.homeTeam.name,
    score: `${scored}-${conceded}`,
    result: scored > conceded ? 'V' : scored === conceded ? 'E' : 'D',
  };
}

function buildRecentForm(match: Match, teamName: string, side: 'home' | 'away'): RealRecentMatch[] {
  const kickoff = Date.parse(match.dateTimeUtc ?? '');
  const previous = demoFootballMatches
    .filter((item) => item.slug !== match.slug)
    .filter((item) => Date.parse(item.dateTimeUtc ?? '') < kickoff)
    .filter((item) => item.homeTeam.name === teamName || item.awayTeam.name === teamName)
    .sort((left, right) => Date.parse(right.dateTimeUtc ?? '') - Date.parse(left.dateTimeUtc ?? ''))
    .map((item) => toRecentMatch(item, teamName));
  const previousAtVenue = previous.filter((item) => item.venue === side).slice(0, 5);

  while (previousAtVenue.length < 5) {
    const sampleIndex = previousAtVenue.length + (side === 'home' ? 1 : 3);
    const scored = (sampleIndex + (side === 'home' ? 1 : 2)) % 4;
    const conceded = (sampleIndex + (side === 'home' ? 2 : 1)) % 3;
    const daysBefore = (previousAtVenue.length + 1) * 7;
    const dateTimeUtc = new Date(kickoff - daysBefore * 24 * 60 * 60 * 1000).toISOString();

    previousAtVenue.push({
      date: formatDemoDate(dateTimeUtc),
      dateTimeUtc,
      venue: side,
      opponent: `Rival de muestra ${sampleIndex}`,
      score: `${scored}-${conceded}`,
      result: scored > conceded ? 'V' : scored === conceded ? 'E' : 'D',
    });
  }

  return previousAtVenue.sort((left, right) => Date.parse(right.dateTimeUtc ?? '') - Date.parse(left.dateTimeUtc ?? ''));
}

function sumGoals(matches: RealRecentMatch[]) {
  return matches.reduce((totals, item) => {
    const [goalsFor, goalsAgainst] = item.score.split('-').map(Number);
    if (!Number.isFinite(goalsFor) || !Number.isFinite(goalsAgainst)) return totals;
    return {
      goalsFor: totals.goalsFor + goalsFor,
      goalsAgainst: totals.goalsAgainst + goalsAgainst,
    };
  }, { goalsFor: 0, goalsAgainst: 0 });
}

function buildHeadToHead(match: Match): RealMatchContext['headToHead'] {
  const kickoff = Date.parse(match.dateTimeUtc ?? '');
  const results = [
    { homeGoals: 2, awayGoals: 1 },
    { homeGoals: 1, awayGoals: 1 },
    { homeGoals: 0, awayGoals: 2 },
  ];
  const matches = results.map((result, index) => {
    const dateTimeUtc = new Date(kickoff - (index + 1) * 180 * 24 * 60 * 60 * 1000).toISOString();
    return {
      date: formatDemoDate(dateTimeUtc),
      dateTimeUtc,
      homeTeam: match.homeTeam.name,
      awayTeam: match.awayTeam.name,
      score: `${result.homeGoals}-${result.awayGoals}`,
    };
  });

  return {
    matches,
    homeWins: results.filter((result) => result.homeGoals > result.awayGoals).length,
    draws: results.filter((result) => result.homeGoals === result.awayGoals).length,
    awayWins: results.filter((result) => result.homeGoals < result.awayGoals).length,
  };
}

export function buildDemoMatchContext(match: Match): RealMatchContext {
  const fixtureIndex = demoFootballMatches.findIndex((item) => item.slug === match.slug);
  const index = Math.max(0, fixtureIndex);
  const standings = getCompetitionStandings(match.competition);
  const homeRecent = buildRecentForm(match, match.homeTeam.name, 'home');
  const homeAwayRecent = buildRecentForm(match, match.homeTeam.name, 'away');
  const awayHomeRecent = buildRecentForm(match, match.awayTeam.name, 'home');
  const awayRecent = buildRecentForm(match, match.awayTeam.name, 'away');
  const homeStanding = standings.find((team) => team.teamName === match.homeTeam.name);
  const awayStanding = standings.find((team) => team.teamName === match.awayTeam.name);
  const homePossession = 53 + (index % 8);
  const awayPossession = 100 - homePossession;
  const homeGoals = match.homeScore ?? 0;
  const awayGoals = match.awayScore ?? 0;
  const homeGoalTotals = sumGoals(homeRecent);
  const homeAwayGoalTotals = sumGoals(homeAwayRecent);
  const awayHomeGoalTotals = sumGoals(awayHomeRecent);
  const awayGoalTotals = sumGoals(awayRecent);

  return {
    source: 'mock-demo',
    fixture: {
      competition: match.competition,
      country: match.country,
      round: `Fecha de muestra ${index + 1}`,
      scheduledAt: match.dateTimeUtc,
      venue: `Estadio de Muestra ${index + 1}`,
      referee: `Árbitro de demostración ${index + 1}`,
    },
    headToHead: buildHeadToHead(match),
    recentForm: {
      home: homeRecent,
      away: awayRecent,
    },
    standings: [homeStanding, awayStanding].filter((team): team is RealTeamStanding => Boolean(team)),
    leagueStandings: standings,
    lineups: [
      {
        teamName: match.homeTeam.name,
        formation: '4-3-3',
        starters: Array.from({ length: 11 }, (_, playerIndex) => `Demo ${String(playerIndex + 1).padStart(2, '0')}`),
        substitutes: Array.from({ length: 5 }, (_, playerIndex) => `Suplente demo ${playerIndex + 1}`),
      },
      {
        teamName: match.awayTeam.name,
        formation: '4-2-3-1',
        starters: Array.from({ length: 11 }, (_, playerIndex) => `Muestra ${String(playerIndex + 12).padStart(2, '0')}`),
        substitutes: Array.from({ length: 5 }, (_, playerIndex) => `Reserva demo ${playerIndex + 1}`),
      },
    ],
    liveStatistics: [
      {
        teamName: match.homeTeam.name,
        totalShots: 11 + (index % 7),
        shotsOnTarget: 4 + (index % 4),
        shotsOffTarget: 3 + (index % 3),
        blockedShots: 2,
        yellowCards: index % 4,
        redCards: 0,
        corners: 4 + (index % 5),
        fouls: 10 + (index % 8),
        goalkeeperSaves: 2 + (awayGoals % 3),
        totalPasses: 380 + (index * 7),
        accuratePasses: 310 + (index * 6),
        possession: `${homePossession}%`,
      },
      {
        teamName: match.awayTeam.name,
        totalShots: 8 + (index % 6),
        shotsOnTarget: 3 + (index % 3),
        shotsOffTarget: 2 + (index % 4),
        blockedShots: 1 + (index % 3),
        yellowCards: (index + 1) % 4,
        redCards: 0,
        corners: 3 + (index % 4),
        fouls: 12 + (index % 7),
        goalkeeperSaves: 3 + (homeGoals % 3),
        totalPasses: 330 + (index * 5),
        accuratePasses: 260 + (index * 5),
        possession: `${awayPossession}%`,
      },
    ],
    seasonStatistics: [
      {
        teamId: homeStanding?.teamId ?? 1,
        teamName: match.homeTeam.name,
        homePlayed: homeRecent.length,
        awayPlayed: homeAwayRecent.length,
        homeGoalsFor: homeGoalTotals.goalsFor,
        awayGoalsFor: homeAwayGoalTotals.goalsFor,
        homeGoalsAgainst: homeGoalTotals.goalsAgainst,
        awayGoalsAgainst: homeAwayGoalTotals.goalsAgainst,
        homeCleanSheets: homeRecent.filter((item) => Number(item.score.split('-')[1]) === 0).length,
        awayCleanSheets: homeAwayRecent.filter((item) => Number(item.score.split('-')[1]) === 0).length,
      },
      {
        teamId: awayStanding?.teamId ?? 2,
        teamName: match.awayTeam.name,
        homePlayed: awayHomeRecent.length,
        awayPlayed: awayRecent.length,
        homeGoalsFor: awayHomeGoalTotals.goalsFor,
        awayGoalsFor: awayGoalTotals.goalsFor,
        homeGoalsAgainst: awayHomeGoalTotals.goalsAgainst,
        awayGoalsAgainst: awayGoalTotals.goalsAgainst,
        homeCleanSheets: awayHomeRecent.filter((item) => Number(item.score.split('-')[1]) === 0).length,
        awayCleanSheets: awayRecent.filter((item) => Number(item.score.split('-')[1]) === 0).length,
      },
    ],
    playerAvailability: [
      {
        teamId: homeStanding?.teamId ?? 1,
        teamName: match.homeTeam.name,
        unavailablePlayers: [{ name: 'Jugador de muestra 1', type: 'rotación', reason: 'dato ficticio' }],
      },
      {
        teamId: awayStanding?.teamId ?? 2,
        teamName: match.awayTeam.name,
        unavailablePlayers: [{ name: 'Jugador de muestra 2', type: 'duda', reason: 'dato ficticio' }],
      },
    ],
    marketConsensus: {
      bookmakers: 5,
      home: 0.46,
      draw: 0.28,
      away: 0.26,
    },
    summary: `${match.homeTeam.name} ${homeGoals}-${awayGoals} ${match.awayTeam.name}. Contexto histórico generado con cifras ficticias para una demostración visual.`,
    unavailableData: [],
  };
}
