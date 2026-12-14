import { describe, expect, it } from 'vitest';

import { getAnalysisFootballMatches } from '@/app/lib/realSportsData';
import { filterFinishedMatches } from '@/lib/domain/intelligenceCenter';
import { getIntelligenceCenterData } from '@/lib/intelligence-s24/intelligence-center/centerService';
import { buildMatchPredictionFeatures } from '@/lib/intelligence-s24/v2/featureBuilder';
import { buildMatchPredictionV2 } from '@/lib/intelligence-s24/v2/engine';
import { buildDemoMatchContext } from './demoMatchContext';
import { demoFootballMatches } from './demoFootballData';

describe('historical demo football data', () => {
  it('provides a completed fictional match for every analysis sample', () => {
    expect(demoFootballMatches).toHaveLength(12);
    expect(demoFootballMatches.every((match) => match.status === 'FINALIZADO')).toBe(true);
    expect(demoFootballMatches.every((match) => match.slug.startsWith('demo-match-'))).toBe(true);
    expect(demoFootballMatches.every((match) => match.dateTimeUtc?.startsWith('2025-'))).toBe(true);
  });

  it('populates all intelligence-center views with explicitly simulated records', async () => {
    const center = await getIntelligenceCenterData();

    expect(center.demoMode).toBe(true);
    expect(center.sourceCount).toBe(12);
    expect(center.panoramaGeneral.equiposMayorCrecimiento.length).toBeGreaterThan(0);
    expect(center.clubes.rankingS24.length).toBeGreaterThan(0);
    expect(center.competiciones.rankingsPorLiga.length).toBeGreaterThan(0);
    expect(center.tendencias.mejoresAtaques.length).toBeGreaterThan(0);
    expect(center.rankings.topS24Index.length).toBeGreaterThan(0);
    expect(center.alertas.items.length).toBeGreaterThan(0);
    expect(center.insightsGlobales.items.length).toBeGreaterThan(0);
  });

  it('fills match details with historical demo context', () => {
    const context = buildDemoMatchContext(demoFootballMatches[0]);

    expect(context.source).toBe('mock-demo');
    expect(context.headToHead.matches).toHaveLength(3);
    expect(context.recentForm.home).toHaveLength(5);
    expect(context.recentForm.away).toHaveLength(5);
    expect(context.leagueStandings.length).toBeGreaterThan(0);
    expect(context.lineups).toHaveLength(2);
    expect(context.liveStatistics).toHaveLength(2);
    expect(context.seasonStatistics).toHaveLength(2);
    expect(context.unavailableData).toHaveLength(0);
  });

  it('provides complete venue-specific samples and probabilities for every demo analysis', () => {
    for (const match of demoFootballMatches) {
      const context = buildDemoMatchContext(match);
      const prediction = buildMatchPredictionV2(buildMatchPredictionFeatures(match, context, '2025-01-01T00:00:00.000Z'));

      expect(context.recentForm.home.filter((item) => item.venue === 'home')).toHaveLength(5);
      expect(context.recentForm.away.filter((item) => item.venue === 'away')).toHaveLength(5);
      expect(prediction.status).toBe('ready');
      expect(prediction.probabilities).toBeDefined();
      expect(prediction.markets).toBeDefined();
      expect(prediction.correctScores?.length).toBeGreaterThan(0);
      expect(prediction.dataQuality.score).toBe(100);
    }
  });

  it('keeps completed demo matches in the analysis session', async () => {
    const analyses = await getAnalysisFootballMatches();

    expect(analyses).toHaveLength(demoFootballMatches.length);
    expect(filterFinishedMatches(analyses)).toEqual(analyses);
    expect(analyses.every((match) => match.sourceTier === 'mock' && match.slug.startsWith('demo-match-'))).toBe(true);
  });
});
