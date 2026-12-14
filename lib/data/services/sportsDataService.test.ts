import { describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/data/config/providers', () => ({
  getProviderPriority: () => [
    { id: 'mock', enabled: true, timeoutMs: 100, ttlSeconds: 30 },
  ],
}));

import { SportsDataService } from './sportsDataService';
import { demoFootballMatches } from '@/lib/data/mock/demoFootballData';

describe('SportsDataService today matches', () => {
  it.each(['football', 'basketball'] as const)('returns an empty list when no %s matches are available', async (sport) => {
    const service = new SportsDataService();

    await expect(service.getTodayMatches(sport)).resolves.toEqual([]);
  });

  it('resolves a demo match directly for its detail page', async () => {
    const service = new SportsDataService();

    await expect(service.getMatchBySlugWithMeta(demoFootballMatches[0].slug)).resolves.toMatchObject({
      match: demoFootballMatches[0],
      providerId: 'mock-demo',
    });
  });
});
