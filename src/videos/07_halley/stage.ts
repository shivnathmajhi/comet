// STAGE - "Halley and his comet" (1705-1758): who / what is where per frame. Identity timeline: frame f = voice time f / 30.
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {O, STUDY, FIELD, type LondonFx} from '../../engine/kits/london/london';
import {sceneOf} from './scenes';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: LondonFx};
const F = (s: number) => Math.round(s * 30);
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const add = (o: V3, p: V3): V3 => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];
const onOrbit = (a: number) => ({x: Math.cos(a) * 3.3, y: 3.6 + Math.sin(a) * 1.9, z: -4.6, s: 0.9, rot: a});

export function stage(f: number): Stage {
  const P: PersonP[] = [], sc = sceneOf(f);
  const fx: LondonFx = {scene: sc, cards: []};
  const card = (t: string, at: number, x: number, y: number, z: number, wd: number, h: number) => { if (f >= at) fx.cards!.push({t, k: k01(f, at, at + 10), x, y, z, w: wd, h}); };
  switch (sc) {
    case 'study': {
      P.push({who: 'magee', p: add([O.study, 0, 0], STUDY.hero), ...seq(f, [[0, 'idle', 'neutral'], [F(R.halley), 'present', 'happy'], [F(R.one) - 2, 'think', 'neutral'], [w('one', 'comet') - 3, 'point', 'happy'], [F(R.predict), 'point', 'proud'], [F(R.died) - 2, 'slump', 'tired'], [w('died', 'died') + 8, 'tired', 'closed']]), gaze: 'cam'});
      if (f < F(R.one) ) card('1705', F(R.date), 0.4, 2.7, -0.4, 2.0, 0.85);
      if (f >= F(R.one) && f < F(R.predict)) card('ONE COMET', F(R.one) + 4, 0.4, 2.7, -0.4, 2.8, 0.85);
      if (f >= F(R.predict) && f < F(R.died)) card('1758', w('predict', '1758') - 4, 0.4, 2.7, -0.4, 2.0, 0.85);
      if (f >= F(R.died)) card('1742', w('died', '1742') - 4, 0.4, 2.7, -0.4, 2.0, 0.85);
      break;
    }
    case 'night': {
      fx.dome = 'night';
      const name = f >= F(R.name);
      if (f < F(R.apart)) {
        fx.comets = [{x: -2.6, y: 3.8, z: -4.6, s: 0.9, rot: 0.4}, {x: 0, y: 4.5, z: -4.6, s: 0.9, rot: 0.2}, {x: 2.6, y: 3.8, z: -4.6, s: 0.9, rot: -0.3}];
        card('1531', w('noticed', 'three') - 6, -2.6, 2.1, -4.0, 1.6, 0.7); card('1607', w('noticed', 'three') + 6, 0, 2.8, -4.0, 1.6, 0.7); card('1682', w('noticed', 'comets') - 2, 2.6, 2.1, -4.0, 1.6, 0.7);
      } else if (f < F(R.one)) {
        fx.orbit = k01(f, F(R.apart), F(R.apart) + 40); fx.comets = [0.3, 2.4, 4.4].map(onOrbit);
      } else if (f < F(R.predict)) {
        fx.orbit = 1; fx.comets = [onOrbit(Math.PI * 2 * k01(f, F(R.return), F(R.predict)) + 0.3)];
        card('EVERY 76 YEARS', w('return', 'every') - 4, 0, 1.0, -3.2, 3.4, 0.95);
      } else if (f < F(R.xmas)) {
        fx.orbit = 1; card('16 YEARS', F(R.early), 0, 3.6, -3.2, 2.8, 0.95);
      } else if (name) {
        fx.comets = [{x: 0.4, y: 3.8, z: -3.6, s: 2.2, rot: 0.55}];
        card("HALLEY'S COMET", w('name', 'comet') - 3, 0, 1.3, -2.6, 3.8, 1.0);
      }
      break;
    }
    case 'field': {
      fx.dome = 'night';
      P.push({who: 'rancher', p: add([O.field, 0, 0], FIELD.farmer), ...seq(f, [[0, 'idle', 'neutral'], [w('farmer', 'spotted') - 8, 'point', 'surprised'], [F(R.time), 'cheer', 'happy']]), gaze: 'cam'});
      if (f < F(R.farmer)) card('CHRISTMAS|NIGHT 1758', F(R.xmas), 0, 3.4, -0.4, 3.0, 1.3);
      if (f >= w('farmer', 'spotted') - 8) fx.comets = [{x: 0.6, y: 5.0, z: -3.2, s: 1.5, rot: 0.45}];
      if (f >= F(R.farmer) && f < w('farmer', 'spotted') - 10) card('JOHANN GEORG|PALITZSCH', w('farmer', 'Johann') - 2, 0, 3.0, -0.4, 3.4, 1.3);
      if (f >= F(R.time)) card('RIGHT ON TIME', F(R.time), 0, 3.0, -0.4, 3.4, 0.95);
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0, fx};
}
