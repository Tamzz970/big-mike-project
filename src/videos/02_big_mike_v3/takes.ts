// Big Mike camera: one continuous take per beat. Subject + size + angle, the engine solves the framing.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {A, B} from './stage';
const G = 300;
export const PROPS: Props = {
  bigmikeHero: [[0.1, 0.75, 8.3], 0.6], cavCrate: [[1.9, 0.6, 6.6], 0.7], display: [[-1.6, 0.95, 6.2], [1.4, 0.7, 0.4]],
  treeA: [[A, 1.6, -5.4], 2.4], rowFar: [[A + 2.5, 1.4, -14], [2.4, 1.6, 4]], plantA: [[A, 1.5, -14], 17], plantB: [[A, 1.5, B - 14], 17],
  seedlings: [[A + 2.4, 0.5, 6.4], 0.6], lastBunch: [[A + 2.0, 0.5, 2.0], 0.55], cavPot: [[A + 0.45, 1.2, G - 3.3], 0.45], treeB: [[A, 1.4, B - 8.8], 1.6], sign19: [[A + 2.6, 1.6, B + 4], 0.7],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'shopper shows bananas, push in; the old man shakes his head at "kakekmu"', keys: [
    K(R.hook, ['shopper', 'man'], 'FS', 14, 8, 44, {push: 1.06}),
    K(T('hook', 'kakekmu'), 'man', 'MS', -12, 4, 40, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.05})]},
  {name: 'bigmike', why: 'push on the hero bunch at "Big Mike", then the happy family', keys: [
    K(R.bigmike, ['woman', 'youngman', 'kid'], 'FS', 0, 6, 46, {push: 1.04}),
    K(T('bigmike', 'Big'), 'prop:bigmikeHero', 'MS', 8, 14, 40, {move: 'dolly', lead: 0.3, dur: 0.8, push: 1.12}),
    K(T('bigmike', 'Besar'), ['woman', 'youngman'], 'MS', 12, 6, 52, {move: 'pullpush', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 'plantation', why: 'the bosses on the cleared land; pull back to show the rows', keys: [
    K(R.plantation, ['goldman', 'rancher'], 'MS', 8, 6, 42, {push: 1.04}),
    K(T('plantation', 'Hutan'), ['goldman', 'rancher'], 'WS', -14, 10, 44, {move: 'pullpush', lead: 0.4, dur: 1.2, push: 1.0})]},
  {name: 'rows', why: 'down the aisle: every tree identical', keys: [
    K(R.rows, 'man', 'MS', 0, 5, 40, {push: 1.04}),
    K(T('rows', 'klon.'), 'prop:rowFar', 'MS', 0, 4, 42, {move: 'dolly', lead: 0.3, dur: 1.2, push: 1.1})]},
  {name: 'fungus', why: 'push on the first tree, then pull back as the wave takes the field', keys: [
    K(R.fungus, 'prop:treeA', 'MS', 8, 30, 40, {push: 1.1}),
    K(T('fungus', 'Lalu', 2), 'man', 'WS', 0, 9, 50, {move: 'pullpush', lead: 0.3, dur: 1.4, push: 1.0})]},
  {name: 'nocure', why: 'boss shrugs, workers open the forest, spores ride in on the seedlings', keys: [
    K(R.nocure, ['goldman', 'rancher', 'man'], 'FS', 10, 6, 44, {push: 1.04}),
    K(T('nocure', 'Jamurnya'), 'prop:seedlings', 'MS', 6, 12, 38, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.12})]},
  {name: 'lastmike', why: 'the last Big Mike, alone', keys: [K(R.lastmike, 'prop:lastBunch', 'MS', 6, 10, 36, {push: 1.1})]},
  {name: 'greenhouse', why: 'botanist and the small Cavendish; the boss tastes it; "kebal" push on the pot', keys: [
    K(R.greenhouse, ['magee', 'goldman'], 'FS', 6, 6, 44, {push: 1.03}),
    K(T('greenhouse', 'dianggap'), 'goldman', 'MS', -10, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.04}),
    K(T('greenhouse', 'kebal.'), 'prop:cavPot', 'MS', 6, 8, 38, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.12})]},
  {name: 'replace', why: 'fresh rows of Cavendish, pull back', keys: [K(R.replace, ['goldman', 'rancher'], 'MS', 8, 6, 42, {push: 0.98})]},
  {name: 'shelf', why: 'one bunch, then pull back to the wall of identical bunches with the shoppers', keys: [
    K(R.shelf, ['prop:display', 'shopper'], 'MS', 10, 8, 44, {push: 1.04}),
    K(T('shelf', 'Dan'), ['prop:display', 'shopper', 'man'], 'FS', -4, 8, 50, {move: 'pullpush', lead: 0.4, dur: 1.0, push: 1.0})]},
  {name: 'karibia', why: '2019: the new fungus, one tree falls', keys: [
    K(R.karibia, ['rancher', 'man'], 'FS', 8, 6, 44, {push: 1.04}),
    K(T('karibia', 'Karibia.'), 'prop:treeB', 'MS', -6, 8, 38, {move: 'dolly', lead: 0.4, dur: 1.0, push: 1.1}),
    K(T('karibia', 'Lagi-lagi,'), 'rancher', 'MS', 6, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 'twist', why: 'the shopper looks at us; pull back on the same old store', keys: [
    K(R.twist, 'shopper', 'MS', 0, 4, 38, {push: 1.05}),
    K(T('twist', 'cuma'), ['shopper', 'man'], 'FS', 4, 6, 46, {move: 'pullpush', lead: 0.3, dur: 1.2, push: 1.0})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
