import type { GolfCase } from '../../types/game';
import { MAUX_QUOTIDIEN_CASES } from './mauxQuotidien';
import { HERBORISTE_AROMA_CASES } from './herboristeAroma';
import { POTAGER_VERGER_SUD_CASES } from './potagerVergerSud';
import { FLEURS_MASSIFS_SUD_CASES } from './fleursMassifsSud';

export const ALL_CASES: readonly GolfCase[] = [
  ...MAUX_QUOTIDIEN_CASES,
  ...HERBORISTE_AROMA_CASES,
  ...POTAGER_VERGER_SUD_CASES,
  ...FLEURS_MASSIFS_SUD_CASES,
];

export {
  MAUX_QUOTIDIEN_CASES,
  HERBORISTE_AROMA_CASES,
  POTAGER_VERGER_SUD_CASES,
  FLEURS_MASSIFS_SUD_CASES,
};
