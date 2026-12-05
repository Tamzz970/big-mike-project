// Big Mike: who stands where. Sidewalk of the corner grocery (x 0, z 7.5), plantation A (x 300), plantation B (z 150), botanist corner (x 12).
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export const A = 300, B = 150;   // plantation A at (A, 0, 0); plantation B at (A, 0, B)
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  switch (s.name) {
    case 'hook':
      P.push({who: 'shopper', p: [0.7, 0, 7.4], ...seq(lf, [[0, 'idle', 'happy'], [W('hook', 'supermarket'), 'present', 'proud']]), gaze: 'cam'});
      P.push({who: 'man', p: [-0.9, 0, 7.5], ...seq(lf, [[0, 'cross', 'neutral'], [W('hook', 'kakekmu'), 'shrug', 'smirk']])});
      break;
    case 'bigmike':
      P.push({who: 'woman', p: [-1.0, 0, 7.5], ...seq(lf, [[0, 'idle', 'happy'], [W('bigmike', 'Besar'), 'cheer', 'happy']])});
      P.push({who: 'youngman', p: [0.1, 0, 7.3], ...seq(lf, [[0, 'idle', 'happy'], [W('bigmike', 'Namanya'), 'present', 'proud']])});
      P.push({who: 'kid', p: [1.15, 0, 7.6], ...seq(lf, [[0, 'bounce', 'happy'], [W('bigmike', 'manis,'), 'cheer', 'happy']])});
      break;
    case 'plantation':
      P.push({who: 'goldman', p: [A - 1.0, 0, 6], ...seq(lf, [[0, 'cross', 'smug'], [W('plantation', 'Hutan'), 'point', 'proud']])});
      P.push({who: 'rancher', p: [A + 1.1, 0, 6.3], ...seq(lf, [[0, 'idle', 'happy'], [W('plantation', 'ribuan'), 'flex', 'proud']])});
      break;
    case 'rows':
      { const w = W('rows', 'klon.'), u = Math.min(1, Math.max(0, (lf - w) / 60)), e = u * u * (3 - 2 * u);   // he walks away down the aisle after "klon"
      P.push({who: 'man', p: [A + 2.5, 0, -1 - 8 * e], ...seq(lf, [[0, 'idle', 'neutral'], [w, 'lookSide', 'worried'], [w + 15, 'walk', 'worried']]), view: 'auto'}); }
      break;
    case 'fungus':
      P.push({who: 'man', p: [A + 2.5, 0, -1], ...seq(lf, [[0, 'idle', 'neutral'], [W('fungus', 'layu.'), 'shrug', 'worried'], [W('fungus', 'semua'), 'slump', 'sad']]), gaze: [A, 1.4, -4]});
      break;
    case 'nocure':
      P.push({who: 'goldman', p: [A - 1.6, 0, 5], ...seq(lf, [[0, 'idle', 'worried'], [W('nocure', 'Obatnya'), 'shrug', 'angry']])});
      P.push({who: 'rancher', p: [A + 1.6, 0, 4.2], ...seq(lf, [[0, 'idle', 'tired'], [W('nocure', 'membuka'), 'push', 'tired']])});
      P.push({who: 'man', p: [A + 0.2, 0, 3.0], ...seq(lf, [[0, 'idle', 'tired'], [W('nocure', 'membuka'), 'pull', 'tired']])});
      break;
    case 'lastmike': break;
    case 'greenhouse':
      P.push({who: 'magee', p: [A - 0.9, 0, 299.0], ...seq(lf, [[0, 'present', 'proud'], [W('greenhouse', 'hambar.'), 'think', 'neutral'], [W('greenhouse', 'kebal.'), 'proud', 'smug']])});
      P.push({who: 'goldman', p: [A + 1.5, 0, 299.6], ...seq(lf, [[0, 'idle', 'neutral'], [W('greenhouse', 'Rasanya'), 'tired', 'tired'], [W('greenhouse', 'kebal.'), 'idle', 'surprised']])});
      break;
    case 'replace':
      P.push({who: 'goldman', p: [A - 0.8, 0, B + 6], ...seq(lf, [[0, 'proud', 'proud']])});
      P.push({who: 'rancher', p: [A + 1.2, 0, B + 6.3], ...seq(lf, [[0, 'cheer', 'happy']])});
      break;
    case 'shelf':
      P.push({who: 'shopper', p: [-1.9, 0, 7.6], ...seq(lf, [[0, 'idle', 'happy'], [W('shelf', 'klon.'), 'think', 'worried']])});
      P.push({who: 'man', p: [-0.5, 0, 7.7], ...seq(lf, [[0, 'idle', 'neutral'], [W('shelf', 'klon.'), 'cross', 'smirk']])});
      break;
    case 'karibia':
      P.push({who: 'rancher', p: [A - 1.2, 0, B + 5], ...seq(lf, [[0, 'idle', 'neutral'], [W('karibia', 'ditemukan'), 'lookSide', 'worried'], [W('karibia', 'Lagi-lagi,'), 'slump', 'sad']])});
      P.push({who: 'man', p: [A + 1.0, 0, B + 5.6], ...seq(lf, [[0, 'idle', 'neutral'], [W('karibia', 'ditemukan'), 'shrug', 'worried']])});
      break;
    case 'twist':
      P.push({who: 'shopper', p: [0.4, 0, 7.5], ...seq(lf, [[0, 'think', 'neutral'], [W('twist', 'cuma'), 'idle', 'smirk']]), gaze: 'cam'});
      P.push({who: 'man', p: [-0.9, 0, 7.6], ...seq(lf, [[0, 'cross', 'neutral'], [W('twist', 'cuma'), 'shrug', 'smirk']])});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
