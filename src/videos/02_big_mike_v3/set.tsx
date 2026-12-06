// Big Mike set: the grocery sidewalk + workshop corner come from the kit; NEW here: banana bunches, banana trees (wilt wave),
// plantation A (Big Mike) and B (Cavendish), jungle wall, stumps, spores, crates, a display stand and signs.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {lookToon} from '../../engine/look/look';
import {drawSign} from '../../engine/look/draw';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
import {A, B} from './stage';
import type {Tod} from '../../engine/look/look';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};   // v1: no audio (added in the final mix)
type V3 = [number, number, number];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- geometry (built once) ----------
const fingerG = (L: number, r: number) => {
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.3 * L, 0.1 * L, 0), new THREE.Vector3(0.6 * L, 0.26 * L, 0), new THREE.Vector3(0.82 * L, 0.5 * L, 0)]);
  const g = new THREE.TubeGeometry(curve, 8, r, 5, false); return {g, end: curve.getPoint(1), start: curve.getPoint(0)};
};
const bunchGeo: Record<string, {fruit: THREE.BufferGeometry; tips: THREE.BufferGeometry; stem: THREE.BufferGeometry}> = {};
const bunch = (k: 'big' | 'cav') => bunchGeo[k] ??= (() => {
  const L = k === 'big' ? 0.5 : 0.36, r = k === 'big' ? 0.044 : 0.033, fr: THREE.BufferGeometry[] = [], tp: THREE.BufferGeometry[] = [];
  const n = k === 'big' ? 9 : 7;
  for (let i = 0; i < n; i++) {
    const lay = i % 2, a = (i / (n - 1) - 0.5) * 2.5, {g, end} = fingerG(L * (1 - 0.08 * lay), r * (1 - 0.08 * lay));
    const m = new THREE.Matrix4().compose(new THREE.Vector3(Math.sin(a) * 0.035, -0.03 * lay, Math.cos(a) * 0.01), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, a, 0.3 + 0.32 * lay, 'YXZ')), new THREE.Vector3(1, 1, 1));
    g.applyMatrix4(m); fr.push(g);
    const t = new THREE.SphereGeometry(r * 0.85, 6, 5); t.translate(end.x, end.y, end.z); t.applyMatrix4(m); tp.push(t);
  }
  const stem = new THREE.CylinderGeometry(0.025, 0.035, 0.26, 6); stem.translate(0, 0.07, 0);
  return {fruit: mergeGeometries(fr)!, tips: mergeGeometries(tp)!, stem};
})();
const leafG = (() => {
  const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(0.42, 0.35, 0.4, 1.4, 0, 2.0); s.bezierCurveTo(-0.4, 1.4, -0.42, 0.35, 0, 0);
  const g = new THREE.ShapeGeometry(s, 6); g.rotateX(Math.PI / 2); return g;   // length along +z, lying flat
})();
const trunkG = new THREE.CylinderGeometry(0.1, 0.16, 1.5, 7); trunkG.translate(0, 0.75, 0);
const crateG = new THREE.BoxGeometry(1, 1, 1), sphG = new THREE.SphereGeometry(1, 8, 6), cylG = new THREE.CylinderGeometry(1, 1, 1, 8), planeG = new THREE.PlaneGeometry(1, 1);
const forest = (() => {
  const tr: THREE.BufferGeometry[] = [], cr: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 90; i++) {
    const side = i % 2 ? 1 : -1, x = side * (13 + rnd(i) * 26), z = -50 + rnd(i + 99) * 66, h = 5 + rnd(i + 7) * 4;
    if (Math.abs(x) < 15 && z > -3) continue;
    const t = new THREE.CylinderGeometry(0.25, 0.4, h, 6); t.translate(x, h / 2, z); tr.push(t);
    const c = new THREE.SphereGeometry(2.4 + rnd(i + 3) * 1.4, 8, 6); c.scale(1, 0.8, 1); c.translate(x, h + 0.6, z); cr.push(c);
  }
  return {trunks: mergeGeometries(tr)!, crowns: mergeGeometries(cr)!};
})();

// ---------- materials ----------
const useBM = () => useMemo(() => {
  const L = (c: string) => lookToon({color: c}), D = (c: string) => lookToon({color: c, side: THREE.DoubleSide});
  const lerpC = (a: string, b: string, t: number) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
  const lv = [0, 0.34, 0.67, 1];
  return {
    big: L('#f2c23a'), cav: L('#e6d558'), tipB: L('#5a3a1e'), stem: L('#7f8f3a'), dirt: L('#7a6450'), grass: L('#7c8a66'), grass2: L('#86ad4f'),
    leafA: lv.map((t) => D(lerpC('#5a8350', '#8f8458', t))), leafC: lv.map((t) => D(lerpC('#72965c', '#8f8458', t))), trunkA: lv.map((t) => L(lerpC('#8c9868', '#76694c', t))), trunkC: lv.map((t) => L(lerpC('#98a572', '#76694c', t))),
    tuft: lookToon({color: '#a3b070', side: THREE.DoubleSide}), jungleT: L('#5a3d28'), jungleC: L('#3d6a50'), log: L('#8a5a32'), stump: L('#a87a48'), wood: L('#c79a5c'), woodD: L('#7a3b22'), pot: L('#c8432a'), spore: new THREE.MeshBasicMaterial({color: '#d27cf0', transparent: true, opacity: 0.9}), seed: L('#7bc04a'),
    floor: L('#a8987c'), iron: L('#2e3a3d'), glass: lookToon({color: '#bfe3d8', transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false}),
    signBig: lookToon({map: drawSign(['BIG MIKE'], {w: 512, h: 256, bg: '#f2c23a', fg: '#7a3b22'})}), signCav: lookToon({map: drawSign(['CAVENDISH'], {w: 512, h: 256, bg: '#e9d445', fg: '#2f6f73'})}),
    sign19: lookToon({map: drawSign(['2019', 'CARIBBEAN'], {w: 512, h: 512, bg: '#2f6f73', fg: '#f4ead6', border: '#f4ead6'})}), signBot: lookToon({map: drawSign(['BOTANICAL GARDEN'], {w: 1024, h: 256, bg: '#2f6f73', fg: '#f4ead6', border: '#f4ead6'})}),
  };
}, []);
type BM = ReturnType<typeof useBM>;

// ---------- props ----------
const Bunch: React.FC<{m: BM; k: 'big' | 'cav'; p: V3; ry?: number; sc?: number; hang?: boolean}> = ({m, k, p, ry = 0, sc = 1, hang}) => {
  const b = bunch(k);
  return (<group position={p} rotation={[hang ? Math.PI : 0, ry, 0]} scale={sc}>
    <mesh geometry={b.fruit} material={k === 'big' ? m.big : m.cav} castShadow /><mesh geometry={b.tips} material={m.tipB} /><mesh geometry={b.stem} material={m.stem} /></group>);
};
const Crate: React.FC<{m: BM; p: V3; sign?: 'signBig' | 'signCav'; ry?: number}> = ({m, p, sign, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh geometry={crateG} material={m.wood} position={[0, 0.2, 0]} scale={[0.9, 0.4, 0.6]} castShadow receiveShadow />
    {sign && <mesh geometry={planeG} material={m[sign]} position={[0, 0.2, 0.31]} scale={[0.7, 0.3, 1]} />}
  </group>);
const Tree: React.FC<{m: BM; p: V3; w: number; cav?: boolean; sc?: number; seed?: number; fruit?: boolean}> = ({m, p, w, cav, sc = 1, seed = 0, fruit = true}) => {
  const q = Math.min(3, Math.round(w * 3)), n = 7, droop = ss(w);
  return (<group position={p} scale={[sc, sc * (cav ? 0.86 : 1), sc]} rotation={[0, seed * 6.28, 0]}>
    <mesh geometry={trunkG} material={(cav ? m.trunkC : m.trunkA)[q]} castShadow />
    {Array.from({length: n}, (_, i) => <group key={i} position={[0, 1.5, 0]} rotation={[0, (i / n) * 6.28 + seed, 0]}>
      <mesh geometry={leafG} material={(cav ? m.leafC : m.leafA)[q]} rotation={[-0.95 + 2.15 * droop * (0.8 + 0.2 * rnd(i + seed * 9)), 0, 0]} scale={[1.15, 1, 1.15 * (0.85 + 0.3 * rnd(i + seed * 5))]} castShadow />
    </group>)}
    {fruit && <Bunch m={m} k={cav ? 'cav' : 'big'} p={[0.16, 1.32, 0]} hang sc={0.7} ry={seed} />}
  </group>);
};
/** wilt level 0..1 of tree (row r, col c) at time t: starts at the centre tree, spreads outward */
export const WILT_T0 = 23.9;
const wiltA = (r: number, c: number, t: number) => ss((t - (WILT_T0 + 0.1 * Math.hypot((r - 2) * 5, (c - 1) * 3.4))) / 1.3);
const ROWS = [-10, -5, 0, 5, 10], COLS = 10;
const Plantation: React.FC<{m: BM; o: V3; t: number; cav?: boolean}> = ({m, o, t, cav}) => (<group position={o}>
  <mesh geometry={planeG} material={m.grass} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.004, -20]} scale={[420, 420, 1]} receiveShadow />
  {ROWS.map((x) => <mesh key={x} geometry={planeG} material={m.dirt} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.004, -20]} scale={[1.1, 44, 1]} receiveShadow />)}
  {ROWS.map((x, r) => Array.from({length: COLS}, (_, c) => {
    let w = 0;
    if (!cav && t > WILT_T0 - 1) w = wiltA(r, c, t);
    if (cav && r === 2 && c === 2) w = ss((t - 55.2) / 1.2);
    return <Tree key={r + '_' + c} m={m} p={[x + (rnd(r * 13 + c) - 0.5) * 0.4, 0, -2 - c * 3.4]} w={w} cav={cav} seed={rnd(r * 31 + c * 7)} sc={0.82 + 0.1 * rnd(r + c * 3)} fruit={cav ? true : t < 27.5 || w < 0.5} />;
  }))}
  <mesh geometry={forest.trunks} material={m.jungleT} castShadow /><mesh geometry={forest.crowns} material={m.jungleC} castShadow />
  <Grass m={m} o={[0, 0, 0]} />
</group>);
const Spores: React.FC<{m: BM; c: V3; t: number; t0: number; t1: number; n?: number; R?: number; sz?: number}> = ({m, c, t, t0, t1, n = 30, R = 1.6, sz = 0.075}) => {
  if (t < t0 || t > t1) return null;
  const u = (t - t0) / (t1 - t0), a = Math.min(1, Math.min(u, 1 - u) * 5);
  return (<>{Array.from({length: n}, (_, i) => {
    const ph = rnd(i) * 6.28, r = 0.15 + rnd(i + 5) * R, y = 0.4 + ((rnd(i + 2) * 2 + t * (0.25 + 0.2 * rnd(i + 8))) % 2.4);
    return <mesh key={i} geometry={sphG} material={m.spore} position={[c[0] + Math.cos(ph + t * 0.7) * r, c[1] + y, c[2] + Math.sin(ph + t * 0.6) * r]} scale={sz * a + 0.0001} />;
  })}</>);
};


export const G = 300;   // greenhouse z
const Greenhouse: React.FC<{m: BM}> = ({m}) => (<group position={[A, 0, G]}>
  <mesh geometry={planeG} material={m.grass} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} scale={[300, 300, 1]} receiveShadow />
  <mesh geometry={planeG} material={m.floor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, -1]} scale={[11, 9, 1]} receiveShadow />
  {/* iron roof frame: rafters + purlins throw crisp stripes on the floor (glass stays see-through) */}
  {Array.from({length: 11}, (_, k) => <mesh key={'r' + k} geometry={crateG} material={m.iron} position={[-5 + k * 1.0, 3.3, -0.9]} scale={[0.09, 0.11, 9.2]} castShadow />)}
  {Array.from({length: 7}, (_, k) => <mesh key={'p' + k} geometry={crateG} material={m.iron} position={[0, 3.3, -5.3 + k * 1.5]} scale={[11, 0.08, 0.08]} castShadow />)}
  <mesh geometry={planeG} material={m.glass} rotation={[Math.PI / 2, 0, 0]} position={[0, 3.31, -0.9]} scale={[11, 9.2, 1]} />
  {/* glass back + side walls with iron frames */}
  {[[0, -5.4, 0, 11], [-5.5, -1, Math.PI / 2, 9], [5.5, -1, Math.PI / 2, 9]].map(([x, z, ry, w], i) => <group key={i} position={[x, 0, z]} rotation={[0, ry, 0]}>
    <mesh geometry={planeG} material={m.glass} position={[0, 1.6, 0]} scale={[w, 3.2, 1]} />
    {Array.from({length: Math.round(w / 1.1) + 1}, (_, k) => <mesh key={k} geometry={crateG} material={m.iron} position={[-w / 2 + k * (w / Math.round(w / 1.1)), 1.6, 0]} scale={[0.07, 3.2, 0.07]} castShadow />)}
    {[0.05, 1.1, 2.15, 3.2].map((y) => <mesh key={y} geometry={crateG} material={m.iron} position={[0, y, 0]} scale={[w, 0.07, 0.07]} />)}
  </group>)}
  <mesh geometry={planeG} material={m.signBot} position={[0, 2.55, -5.34]} scale={[3.4, 0.85, 1]} />
  {/* bench with pots */}
  <mesh geometry={crateG} material={m.wood} position={[0, 0.8, -3.3]} scale={[4.2, 0.08, 1.0]} castShadow receiveShadow />
  {[-1.9, 1.9].map((x) => <mesh key={x} geometry={crateG} material={m.woodD} position={[x, 0.4, -3.3]} scale={[0.1, 0.8, 0.9]} castShadow />)}
  {[-1.4, -0.7, 1.4].map((x, i) => <group key={x}><mesh geometry={cylG} material={m.pot} position={[x, 0.9, -3.3]} scale={[0.1, 0.1, 0.1]} /><Tree m={m} p={[x, 0.95, -3.3]} w={i === 0 ? 1 : 0} cav={i !== 0} sc={0.3} seed={0.2 + i * 0.3} fruit={false} /></group>)}
  <group><mesh geometry={cylG} material={m.pot} position={[0.45, 0.9, -3.3]} scale={[0.12, 0.1, 0.12]} /><Tree m={m} p={[0.45, 0.95, -3.3]} w={0} cav sc={0.36} seed={0.7} fruit={false} /></group>
</group>);


// ---------- short toon grass tufts (V3): one InstancedMesh per plantation, kept low and away from the people / the aisle the walker uses ----------
const tuftG = (() => {
  const bl: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 3; i++) {
    const g = new THREE.BufferGeometry(), w = 0.03, h = 0.12 + 0.035 * i;
    g.setAttribute('position', new THREE.Float32BufferAttribute([-w, 0, 0, w, 0, 0, 0.012 * (i - 1), h, 0], 3)); g.setIndex([0, 1, 2]); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3));   // normals up: tufts shade like the ground, no dark faces
    g.rotateY((i - 1) * 0.9); g.translate((i - 1) * 0.045, 0, (i % 2) * 0.02); bl.push(g);
  }
  return mergeGeometries(bl)!;
})();
const TUFTS: V3[] = (() => {
  const out: V3[] = [];
  const keep = (x: number, z: number) => {
    if (Math.abs(x - 2.5) < 1.25 && z < 1.5 && z > -11) return false;      // the aisle the walking man uses
    if (z > 1.8 && z < 8.2 && Math.abs(x) < 4.6) return false;                  // where people stand in the plantation beats
    return true;
  };
  for (let i = 0; i < 2400 && out.length < 1300; i++) {
    const near = i % 3 !== 0, x = near ? -9 + rnd(i * 3.1) * 18 : -16 + rnd(i * 3.1) * 32, z = near ? -4 + rnd(i * 5.7) * 17 : -34 + rnd(i * 5.7) * 40;
    if (keep(x, z)) out.push([x, 0, z]);
  }
  return out;
})();
const Grass: React.FC<{m: BM; o: V3}> = ({m, o}) => {
  const ref = React.useRef<THREE.InstancedMesh>(null);
  React.useLayoutEffect(() => {
    const im = ref.current; if (!im) return; const d = new THREE.Object3D();
    TUFTS.forEach(([x, , z], i) => { d.position.set(x, 0.002, z); d.rotation.set(0, rnd(i * 1.3) * 6.28, 0); const s = 0.75 + 0.7 * rnd(i * 2.9); d.scale.set(s, s * (0.8 + 0.5 * rnd(i * 4.1)), s); d.updateMatrix(); im.setMatrixAt(i, d.matrix); });
    im.instanceMatrix.needsUpdate = true;
  }, []);
  return <instancedMesh ref={ref} args={[tuftG, m.tuft, TUFTS.length]} position={o} frustumCulled={false} receiveShadow />;
};

// ---------- the set ----------
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const useSetData = () => { const d = useMats(); const bm = useBM(); return useMemo(() => Object.assign(d, {bm}), [d, bm]) as Mats & {bm: BM}; };
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const m = (d as any).bm as BM, t = f / 30;
  const u = cl((t - 30.4) / 1.25), treeAngle = 1.38 * Math.pow(u, 2.2) + (t > 31.65 ? 0.018 * Math.sin((t - 31.65) * 14) * Math.exp(-(t - 31.65) * 5) : 0);   // eased-in fall (accelerates), rests on its crown, tiny settle bounce; positive z-angle = falls to the left
  return (<>
    <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
    {/* sidewalk props appear only in their beats: Cavendish crate (hook, shelf, twist), Big Mike crate (bigmike), display stand (shelf) */}
    {(t < 3.5 || t > 45.9) && <><Crate m={m} p={[0.1, 0, 8.3]} sign="signCav" /><Bunch m={m} k="cav" p={[-0.12, 0.42, 8.3]} ry={0.4} sc={1.4} /><Bunch m={m} k="cav" p={[0.32, 0.42, 8.3]} ry={-0.5} sc={1.4} /></>}
    {t >= 3.3 && t < 9.8 && <><Crate m={m} p={[0.1, 0, 8.3]} sign="signBig" /><Bunch m={m} k="big" p={[0.1, 0.42, 8.3]} ry={0.2} sc={1.6} /></>}
    {t >= 45.9 && t < 52.2 && <>
      {[0, 1, 2].map((row) => Array.from({length: 5}, (_, c) => <Bunch key={row + '_' + c} m={m} k="cav" p={[-2.6 + c * 0.5, 0.52 + row * 0.42, 6.2 - row * 0.12]} ry={0.2} sc={0.8} />))}
      {[0, 1, 2].map((row) => <mesh key={row} geometry={crateG} material={m.wood} position={[-1.6, 0.4 + row * 0.42, 6.25 - row * 0.12]} scale={[2.7, 0.06, 0.55]} castShadow />)}
      {[-2.9, -0.3].map((x) => <mesh key={x} geometry={crateG} material={m.woodD} position={[x, 0.55, 6.1]} scale={[0.06, 1.1, 0.5]} castShadow />)}</>}
    {/* botanical-garden greenhouse at (A, 0, G): glass walls, stone floor, bench, pots (NEW; the kit workshop is hidden behind a street facade) */}
    <Greenhouse m={m} />
    {/* plantations, stumps, logs, seedlings, spores, sign */}
    <Plantation m={m} o={[A, 0, 0]} t={t} />
    <Plantation m={m} o={[A, 0, B]} t={t} cav />
    {[[-3.2, 7.5], [-0.2, 8.6], [3.4, 8.2], [-5.5, 4.5], [6, 5.5]].map(([x, z], i) => <group key={i} position={[A + x, 0, z]}><mesh geometry={cylG} material={m.stump} position={[0, 0.2, 0]} scale={[0.32, 0.4, 0.32]} castShadow /></group>)}
    {[[-2.2, 8.4, 0.3], [2.4, 7.9, -0.4]].map(([x, z, r], i) => <mesh key={i} geometry={cylG} material={m.log} position={[A + x, 0.2, z]} rotation={[0, r, Math.PI / 2]} scale={[0.22, 1.8, 0.22]} castShadow />)}
    {/* falling jungle tree: ONE group hinged at the base (stump stays); trunk 0..6 m, crown centred on the trunk top; it falls to the left and rests on its crown */}
    <mesh geometry={cylG} material={m.stump} position={[A - 2.5, 0.25, -3]} scale={[0.34, 0.5, 0.34]} castShadow />
    <group position={[A - 2.5, 0.3, -3]} rotation={[0, 0, treeAngle]}>
      <mesh geometry={cylG} material={m.jungleT} position={[0, 3.0, 0]} scale={[0.3, 6.0, 0.3]} castShadow />
      <mesh geometry={sphG} material={m.jungleC} position={[0, 6.2, 0]} scale={[1.9, 1.5, 1.9]} castShadow />
    </group>
    <Crate m={m} p={[A + 2.4, 0, 6.4]} />{[0, 1, 2, 3].map((i) => <mesh key={i} geometry={sphG} material={m.seed} position={[A + 2.2 + i * 0.12, 0.5, 6.4]} scale={[0.06, 0.16, 0.06]} />)}
    {t >= 34.3 && t < 36.4 && <><Bunch m={m} k="big" p={[A + 2.0, 0.22, 2.0]} ry={0.5} sc={1.6} /><mesh geometry={sphG} material={m.stump} position={[A + 2.0, 0.04, 2.0]} scale={[0.7, 0.04, 0.5]} /></>}
    <Spores m={m} c={[A, 0, -4]} t={t} t0={21.8} t1={26.5} n={34} /><Spores m={m} c={[A + 3.1, 0.1, 6.4]} t={t} t0={33.0} t1={34.5} n={12} R={0.2} sz={0.03} /><Spores m={m} c={[A, 0, B - 8.8]} t={t} t0={53.8} t1={58.5} n={26} />
    <group position={[A + 2.6, 0, B + 4]} rotation={[0, -0.35, 0]}><mesh geometry={cylG} material={m.woodD} position={[0, 0.8, 0]} scale={[0.05, 0.8, 0.05]} /><mesh geometry={planeG} material={m.sign19} position={[0, 1.7, 0.04]} scale={[0.9, 0.9, 1]} /></group>
  </>);
};
export const SetAfter: React.FC<P> = () => null;
