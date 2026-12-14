import { demoS24EvaluationRecords } from '@/lib/data/mock/demoFootballData';
import { buildIntelligenceCenterData } from '@/lib/intelligence-s24/intelligence-center/centerEngine';
import type { IntelligenceCenterData } from '@/lib/intelligence-s24/intelligence-center/centerTypes';

export async function getIntelligenceCenterData(): Promise<IntelligenceCenterData> {
  return buildIntelligenceCenterData(demoS24EvaluationRecords);
}
