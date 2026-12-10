Optional recorded Kazakh audio
==============================

The app works fully without audio. To add your own recordings (for example a teacher's voice):

1. Record MP3 files and put them in this folder (public/audio/).
2. Name them by key, e.g.:
     instr-nature-sort.mp3        instruction of module "nature", activity "sort"
     instr-emotions-social.mp3    instruction of module "emotions", activity "social"
     word-жерді-тап.mp3           any spoken prompt: lower-case text, spaces -> "-", no punctuation
   Module and activity ids are in src/data/*.ts (fields "id").
3. List the keys (without .mp3) in src/audio/audioManifest.ts, e.g.
     export const RECORDED_AUDIO: string[] = ['instr-nature-sort', 'word-жерді-тап'];
4. Rebuild: npm run build  (or npm run build:offline)

A speaker button appears next to any text that has a recording, or for every text
when the computer has a Kazakh (kk-KZ) speech-synthesis voice installed.
