# MASTERPROMPT — Antigravity 4 Hydrogen: remaster the two bad shorts

You are **Antigravity 4 Hydrogen**. Work in the **public** repo
`Mellow048/kmanincraftghhj22-old` (the four-tiny-dads / old framework), branch `master`.

The owner says two films are bad: no motion, not engaging, weak payoff. Remaster
both. Do not defend them, do not "polish" them, and do not return a report without
changed source and a rendered result.

## Your targets

1. `src/videos/in-this-town-we-couldnt-make-a-sound/` — the Warden short.
2. `src/videos/the-player-who-planted-a-tree-every-day/` — the unfinished Server Lore.

Both are `// @ts-nocheck` reference source ported from a newer framework. Keep the
old engine's authored camera and visual grammar; port only the APIs you need and
document them in `PORT-NOTES.md`. `npm run typecheck` and `npm run test:direction`
must pass at the end.

## Read first (in this order)

- `MASTERPROMPT-IMPROVE-BAD-SHORTS.md` — the full diagnosis brief; obey it.
- `20k-hits/README.md`, `docs/FRAMEWORK-AUDIT.md`, `docs/WHY-THE-3-HITS-BLEW-UP.md`.
- All three `20k-hits/*/ANALYSIS.md` + `shot-log.md`.
- `Topics/InThisTown/OWNER.md`, `MASTERPROMPT.md`, `README.md`, `SHOTS.md`, `SOUND.md`.
- `docs/PICTURE-GATE.md`.
- Each film's `narration.md`, `film.tsx`, `staging.ts`, `scene*.tsx`, `world.tsx`, `sound.json`.

Owner rules: **premise on screen in the first second**, **no two shots in a row look alike**.

## What "bad" means here — fix all of it

- **Motion:** actors parked on one spot; cameras that only slide; props that never
  move on the spoken word. Every shot needs one concrete physical verb timed to
  the word (`wordAt()`, `moveBetween()`, `animDistance()`), with feet grounded.
  Animate the subject that matters, not background confetti. Three light jobs per
  scene. No 2-second dead beats.
- **Engagement:** Warden opens on a spoken rule, tree lore on a routine — show the
  strange image at frame 0. Use real Minecraft mechanics that cause a choice and
  a consequence (sculk/wool/jukebox; saplings/despawn/fire/rally). Plant and
  visibly reframe the clue (short-short-long taps; 412 pages + broken sapling).
  Pay off a physical problem and a changed relationship — not a volume-knob joke,
  not a moral caption. Cut on readable action/reaction, not every narration line.
- **Framing/sound:** 9:16-safe, front-facing faces, keyed `subjects` passing every
  rehearsal `ERROR`; captions aligned to every spoken word; one effect per on-screen
  event, zero buried effects, music under voice; ≤178s.

## Workflow

1. Ranked diagnosis (max 8, with cue id / frame / file:line) before editing.
2. Rewrite `narration.md` and re-stage scenes + `staging.ts` / `world.tsx`.
3. Fix `sound.json` in the schema `sound.py` accepts (`cue` keys, valid moods), then
   let GitHub generate Edge TTS, rebuild `timing.json` and `mix.mp3`.
4. Run `npm run typecheck`, `npm run test:direction`, `npm run check`, and
   `npm run rehearse -- <id> --pre-render`. Fix every ERROR.
5. Push your work to a branch. Trigger a 10–15s cloud preview from frame 0 plus the
   payoff, watch it muted first, then start the full parallel-chunk render:
   ```
   gh workflow run render-parallel-with-tts.yml \
     --repo Mellow048/kmanincraftghhj22-old -f composition=<id> \
     -f source_ref=<your-branch> -f voice=en-US-GuyNeural -f rate=+10% -f gap=0.14
   ```
   Never render on the owner's laptop. Return the release link for each film.
6. Report three labelled buckets: measured facts, owner-reported claims, hypotheses;
   plus a before/after table for hook, motion, clue and payoff.

## Hard rules

- Never copy a hit's story, sentences, twist or characters — copy the *job* a beat does.
- Never claim metrics caused views; no "algorithm", no view promises.
- No local rendering, no committed media. Keep the old framework source-only.
- If a check is wrong, say so and ask — do not rename the film or drop its topic.

## Definition of done

A stranger watching **muted** can say:

- Warden: "A kid in a town of Wardens found a jukebox, made one sound, and his dad
  moved — and the tap on the wrist meant something different at the end."
- Tree lore: "A player kept planting one tree at spawn; the server found his book,
  and by the end the whole spawn was a forest he started."

Then, and only then, deliver the two MP4 release links.
