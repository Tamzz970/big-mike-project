// Big Mike: light story. Day by default, golden light for the last Big Mike and the 2019 farm.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [34.59, 'golden'], [36.18, 'day'], [52.02, 'golden'], [60.1, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;

/** v2: the sun's shadow box follows the subject everywhere (the plantations at x=300 and the greenhouse used to sit outside the downtown-only box, so they had no cast shadows) */
export const SUN_REMOTE = true;
