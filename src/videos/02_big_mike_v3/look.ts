// Big Mike: light story. Day by default, golden light for the last Big Mike and the 2019 farm.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [34.59, 'golden'], [36.18, 'day'], [52.02, 'golden'], [60.1, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;

/** v2b: the sun's shadow box follows the subject everywhere (plantations at x=300 and the greenhouse at z=300 were outside the downtown-only box) */
export const SUN_REMOTE = true;

/** v2b light tune for the OUTDOOR beats only (the grocery sidewalk beats keep the V1 light). Target: shadow area 0.35-0.40 (outdoor reference 0.38),
 *  brightness down from 0.58, saturation down from 0.50.  Warm low sun from the camera-right side (long shadows fall left / back across the rows),
 *  cool shade (lower sky + ground fill), crisper shadow edge. */
const OUT = {sunOff: [12, 3.2, 4.5] as [number, number, number], sunColor: '#ffd9a6', sun: 1.0, fill: 0.4, bounce: 0.45, rim: 0.35, skyFill: '#6f74b4', groundFill: '#8a7a76', shr: 4, satK: 0.75, ky: [0.0, 0.072, 0.18, 0.385, 0.65, 0.835, 0.96]};
const GOLD = {sun: 0.95, fill: 0.5, rim: 0.5, shr: 4, satK: 0.8, ky: [0.0, 0.08, 0.2, 0.42, 0.68, 0.86, 0.97]};
const OUTDOOR = ['plantation', 'rows', 'fungus', 'nocure', 'greenhouse', 'replace'];
export const LIGHT_TUNE = (shot: string) => OUTDOOR.includes(shot) ? OUT : (shot === 'lastmike' || shot === 'karibia') ? GOLD : null;

// ---------- V3 flags (engine hooks; V1 / V2b do not define them, so they render exactly as before) ----------
/** face ink: head outline + facial strokes x1.35, and never thinner than 1.6 screen px (distance-compensated) */
export const FACE_INK = {bold: 1.35, minPx: 1.6};
/** characters cast real silhouette shadows from the sun (replaces the round blob under the feet) */
export const CHAR_SHADOW = true;
/** smoother walk cycle: stride scales with speed, knee bend, opposite arm swing, bobbing */
export const WALK_V3 = true;
