// CAMERA - "Halley and his comet": one take per location, push-ins on the words, hard cuts on scene changes.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {O, STUDY} from '../../engine/kits/london/london';
export const PROPS: Props = {
  threecomets: [[O.night, 3.4, -4.4], [3.4, 1.6, 0.5]], orbit: [[O.night, 3.4, -4.4], [3.6, 2.4, 0.5]], bigcomet: [[O.night, 3.0, -3.4], [2.0, 1.8, 0.5]],
  chartprop: [[O.study + STUDY.chart[0], STUDY.chart[1], STUDY.chart[2]], [1.5, 0.95, 0.1]], fcomet: [[O.field + 0.6, 5.0, -3.2], [1.5, 1.2, 0.5]], studycard: [[O.study + 0.4, 2.7, -0.4], [1.2, 0.45, 0.1]],
};
const t = T;
export const TAKES: Take[] = [
  {name: 'date', why: 'candle-lit study, 1705: Halley at his desk', keys: [
    K(R.date, ['magee', 'prop:studycard'], 'MS', -8, 4, 40, {push: 1.03}),
    K(R.halley, 'magee', 'MCU', 8, 3, 34, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.04})]},
  {name: 'noticed', why: 'cut: the night sky - three comets, then the path they share', keys: [
    K(R.noticed, 'prop:threecomets', 'MS', 0, 0, 40, {push: 1.03}),
    K(R.apart, 'prop:orbit', 'MS', -8, 2, 40, {move: 'dolly', lead: 0.2, dur: 0.9, push: 1.03})]},
  {name: 'one', why: 'cut: back in the study - one comet', keys: [
    K(R.one, ['magee', 'prop:studycard'], 'MS', 8, 4, 40, {push: 1.03})]},
  {name: 'return', why: 'cut: one comet loops its orbit every 76 years', keys: [
    K(R.return, 'prop:orbit', 'MS', 0, 0, 40, {push: 1.02})]},
  {name: 'predict', why: 'cut: Halley predicts 1758, then dies in 1742', keys: [
    K(R.predict, ['magee', 'prop:studycard'], 'MS', -8, 4, 40, {push: 1.03}),
    K(R.died, ['magee', 'prop:studycard'], 'MS', 4, 3, 38, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.04})]},
  {name: 'early', why: 'cut: the empty night sky - sixteen years of waiting', keys: [
    K(R.early, 'prop:orbit', 'MS', 0, 0, 40, {push: 1.03})]},
  {name: 'xmas', why: 'cut: Christmas night 1758 - a German farmer in a field, the comet appears', keys: [
    K(R.xmas, 'rancher', 'MS', -10, 4, 38, {push: 1.03}),
    K(R.farmer, 'rancher', 'MCU', 8, 3, 34, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.04}),
    K(t('farmer', 'spotted') - 0.3, 'prop:fcomet', 'MS', 0, -10, 40, {move: 'dolly', lead: 0.2, dur: 0.8}),
    K(R.time, 'rancher', 'MCU', 0, 3, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05})]},
  {name: 'name', why: 'cut: the comet, named for Halley', keys: [
    K(R.name, 'prop:bigcomet', 'MS', 0, 0, 38, {push: 1.03})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
