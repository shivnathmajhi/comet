// SCENES - which london-kit scene each beat is in (pure data; no engine imports that loop back to @story/look).
import {shotAt} from '../../engine/core/clock';
import {O, type Scene} from '../../engine/kits/london/london';
export const BEAT_SCENE: Record<string, Scene> = {date: 'study', halley: 'study', noticed: 'night', apart: 'night', one: 'study', return: 'night', predict: 'study', died: 'study', early: 'night', xmas: 'field', farmer: 'field', time: 'field', name: 'night'};
export const sceneOf = (f: number): Scene => BEAT_SCENE[shotAt(f).name];
export const lightAt = (f: number): [number, number] => [O[sceneOf(f)], 0];
