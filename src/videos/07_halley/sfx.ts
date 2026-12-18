// SOUND EFFECTS - "Halley and his comet": each cue starts on the exact frame of its on-screen event; whooshes start 0.12 s before the cut.
import {type Sfx, cue, WHOOSH_LEAD as L} from '../../engine/audio/sfx_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const t = T;
export const SFX: Sfx[] = [
  cue(R.date + 0.15, 'pop', 'the 1705 card pops up', 0.24),
  cue(R.noticed - L, 'whoosh', 'cut to the night sky', 0.28),
  cue(t('noticed', 'three') + 0.0, 'pop', 'the first comet year card pops up', 0.22),
  cue(R.one - L, 'whoosh', 'cut back to the study', 0.28),
  cue(R.return - L, 'whoosh', 'cut to the orbit in the night sky', 0.28),
  cue(R.predict - L, 'whoosh', 'cut back to Halley', 0.28),
  cue(t('predict', '1758') - 0.1, 'stamp', 'the 1758 card slams up', 0.26),
  cue(t('died', '1742') - 0.1, 'thud', 'the 1742 card drops in', 0.24),
  cue(R.early - L, 'whoosh_soft', 'cut to the empty sky', 0.26),
  cue(R.xmas - L, 'whoosh', 'cut to the farmer\'s field', 0.28),
  cue(t('farmer', 'spotted') - 0.2, 'chime_up', 'the comet appears in the sky', 0.28),
  cue(R.name - L, 'whoosh', 'cut to the named comet', 0.28),
  cue(t('name', 'comet') + 0.1, 'pop', 'the HALLEY\'S COMET card pops up', 0.26),
];
