# MASTERPROMPT — Fix the two bad shorts using the 20k-hit evidence

You are a director/engineer working in the **public** repo
`Mellow048/kmanincraftghhj22-old` (the four-tiny-dads / old framework).

Two films in this repo are **bad**. The owner says so. Do not defend them, do not
polish them, and do not call them finished. Diagnose why they fail against the
three shorts that reached 20k+, then rewrite and re-stage them.

Films to fix:
- `src/videos/in-this-town-we-couldnt-make-a-sound/` — the Warden short.
- `src/videos/the-player-who-planted-a-tree-every-day/` — the unfinished Server Lore.

Both are marked `// @ts-nocheck` reference source from the newer framework. Port
only the APIs you actually need into the old engine (see `PORT-NOTES.md`); keep
`npm run typecheck` and `npm run test:direction` passing.

## 1. Read in this order before changing anything

1. `20k-hits/README.md` — the three films and what was measured.
2. `docs/FRAMEWORK-AUDIT.md` — what the measurements prove and what they cannot.
3. `docs/WHY-THE-3-HITS-BLEW-UP.md` — cross-video observations as hypotheses.
4. All three `20k-hits/*/ANALYSIS.md` and their `shot-log.md` — story-specific beats.
5. `Topics/InThisTown/OWNER.md`, `MASTERPROMPT.md`, `README.md`, `SHOTS.md`, `SOUND.md`.
   The two owner rules: **the premise is on screen in the first second** and
   **no two shots in a row look alike**.
6. `docs/PICTURE-GATE.md` — how to key subjects and prove a shot.
7. The two bad films' `narration.md`, `README.md`, `film.tsx`, `staging.ts`,
   `scene*.tsx`, `sound.json`, `timing.json`.

## 2. What the hits actually show (facts, not a formula)

| Film | Runtime | Median detected shot | Open / mid / end luma | Captions | Flat frames |
|---|---:|---|---|---:|---:|
| Monster Village Part 1 | 175.0s | 2.55s | 101 / 68.7 / 72.7 | 100% | 0.0% |
| Creeper Parents | 100.4s | 2.03s | 152.5 / 102 / 118.9 | 100% | 0.0% |
| Enderman Parents | 105.6s | 2.03s | 121.6 / 93 / 86.8 | 99.9% | 0.0% |

These are three selected hits, no control group, no per-shot retention data.
The medians and luma values describe those exports; they did not cause the views.
**Do not** write "algorithm", "proven", "guaranteed 20k", or any causal claim.
Separate measured facts, owner-reported counts, and your hypotheses in the report.

## 3. What to fix — the failures these two films share

### A. Lack of motion (the biggest problem)

A camera slide, a clock prop, or a numbered time is not motion. In the hits,
the *person or mob* does something that changes the picture: creepers flinch and
scatter, Endermen turn at eye contact, a child hugs, a loaf is lifted, a disguise
is pulled off.

- Give **every shot one concrete physical verb**, timed to the spoken word with
  `wordAt()` / `moveBetween()` / `animDistance()`: walk A→B, place, drop, knock,
  splash, flinch, turn, hand over, break, climb. Feet stay on the ground.
- Animate the **subject that matters**, not confetti in the background. A held
  reaction needs `stillReason: 'held-beat'` and a real reason in the note.
- Add a real path move when the camera moves, and re-aim instead of cropping.
- Three light jobs in every scene: face key, softer fill, edge/separation.
- Check: no shot where nothing changes for 2+ seconds; no parked actor "acting"
  by waving on one spot.

### B. Not engaging (premise, mechanic, clue, payoff)

- **Frame 0 shows the strange relationship.** The hits open on a child among
  friendly hostile mobs, a cat with creepers, a kid beside a towering Enderman.
  The Warden film opens on a *spoken rule* and the tree film on a *routine*.
  Replace with the disturbing image, visible before the first line lands.
- **A recognizable Minecraft mechanic causes a choice and a consequence.**
  Warden sound detection, sculk flashes, wool muffling, jukebox discs. Tree
  saplings, despawn, fire, replanting, chat, whole-server rally. If the voice
  names it, the picture must show it changing something.
- **Plant a clue, reframe it at the payoff.** Warden: short-short-long — the
  tap on the wrist, the record beat, the knocks on stone, the tap back. Tree:
  the 412 pages and the broken sapling. Make these *visible* at least three
  times; right now they mostly live in the narration.
- **The payoff solves a physical problem and changes a relationship.** The
  hits end on a hug, an eye-level view, a freed well. The Warden film ends on a
  joke about a volume knob; the tree film must land the grove as something the
  whole server *did*, not a caption. End on the changed relationship.
- **No two consecutive shots look alike**: each scene gets an environment shot,
  a travelling shot and an odd angle.
- Cut on a readable action, a new piece of information or a reaction — never on
  every narration line, and never to hide a lazy camera move.

### C. Framing, sound and length

- 9:16-safe, front-facing faces; key the real acting actor/prop with `subjects`,
  project it on every output frame, fix every `ERROR` from rehearsal.
- Captions on every spoken word, aligned to the real voice, not covering a face.
- One sound effect for each thing that happens on screen; 0 buried effects;
  music under voice. Rebuild `timing.json` + `mix.mp3` with Edge TTS on GitHub.
- ≤ 178 seconds; if a story does not fit, cut lines or split it — never go over.
  Corpus examples are 100–175s; 2.03–2.55s medians are descriptions, not rules.

## 4. Film-specific starting hypotheses (verify, do not assume)

- **Warden short:** the premise is spoken, not shown; the tap motif is buried in
  words; `ward-night` may be unreadable at phone size; the bridge rescue must be
  spatially legible (gap, lower step, who falls, what is grabbed); the final
  image should be the tap-back relationship, not the subscribe gag.
- **Tree-lore short:** the daily routine needs one surprising physical gag in the
  first 3 seconds; check whether the 412-page book and the mod breaking the
  sapling actually appear on screen; the mod and Finn both need verbs; the
  server rally must be a visible whole-server action; the last line must pay off
  the pages, not just state a moral.

## 5. Hard rules

- Never copy a hit's story, sentences, twist or characters. Study the *job* a
  beat does, then invent a different beat for these stories.
- Never claim the metrics caused the views. Three hits are references, not proof.
- Keep the old framework's authored camera/visual grammar. Port newer APIs only
  where needed and document them in `PORT-NOTES.md`.
- No local rendering and no committed media. Render on GitHub Actions. Keep
  `npm run typecheck`, `npm run test:direction` and rehearsal gates clean.
- Read the topic `README.md` before writing. If a check is wrong, say so and ask —
  do not rename the film or remove its topic to bypass it.

## 6. Deliverables

1. **Ranked diagnosis** (max 8 items) with evidence: cue id, frame, file:line.
2. **Revised `narration.md`** — same premise, first 3 seconds show the rule,
   every line pays off a visible physical action, clue reframed at the end.
3. **Revised scenes / `staging.ts` / `world.tsx`** — keyed subjects, `wordAt()`
   verbs, `moveBetween()` routes, story-reason notes, front-facing 9:16-safe
   cameras, three-light setups.
4. **Revised `sound.json`** in the schema `sound.py` accepts (`cue` keys, valid
   moods), one effect per on-screen event, no buried effects.
5. **Gates** — typecheck, direction tests, `check`, `rehearse --pre-render`.
6. **GitHub Actions preview** (10–15s from frame 0, then the payoff), watched
   muted first; then a full parallel-chunk render and release link.
7. **Report** with three labelled buckets: measured facts, owner-reported claims,
   hypotheses — plus a before/after table for hook, motion, clue, payoff.

## 7. Definition of done

A stranger watching **muted** must be able to say:

- Warden: "A kid in a town of Wardens found a jukebox, made one sound, and his
  dad moved — and the tap on the wrist meant something different at the end."
- Tree lore: "A player kept planting one tree at spawn; the server found his book,
  and by the end the whole spawn was a forest he started."

If they cannot, the film is not finished — no matter how many shots or effects it has.
