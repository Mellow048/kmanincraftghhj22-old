# Old-framework source repo — port notes

This repository is the **four-tiny-dads framework**, taken from
`Mellow048/kmanincraftghhj22` branch `arena/7764fe93-kmanincraftghhj22` at commit
`d5f7947` ("Deliver in-this-town-i-had-four-tiny-dads render"). It is **source only**:
no MP4s, audio, images or other binary media are committed. The old camera grammar,
lighting and scene API are preserved from that branch.

## What was added

`Topics/ServerLore/` and `Topics/Explainer/` were brought over from current `main`
(`36609dc`) so the old framework can write those kinds of shorts. Because the newer
topics were written against a newer engine, the following compatibility pieces were
ported into the old framework:

- `src/engine/topic-compat.tsx` — `SolidBox` (no-op in the old, collision-free engine),
  `wordBitmap`/`wordTexture`, `ChatToast`, `FloatingNumber`, `Chicken`, `EmberDrift`,
  `Water`, HUD and collision exports.
- `src/engine/{props-new,fx-new,blocks-new}.tsx` — additive copies of the newer
  components, exported through `src/engine/index.ts`; the old files are untouched.
- `src/engine/{pixelfont,collision,Hud,camera-pose}.ts` / `.tsx` — new modules.
- `src/engine/cam.ts` — replaced with the newer camera recipes (`front`, `twoShot`,
  `frameDuo`, `sweep`, `track`, `crane`, `heroLow`, `streetOverview`, `ots`, `whip`,
  `dollyZoom`, `fitDist9x16`) so the new topic templates run.
- `src/engine/types.ts`, `textures.ts`, `MinecraftAvatar.tsx` — extended with the
  optional fields the new topics use (`hud`, `screenOffset`, `water` block,
  `torso`, `hairLayer`, `rimColor`).
- `Topics/Shared/universal.tsx` and `Topics/InThisTown/{maps,newplaces}.tsx`, with
  `VillageStreet` re-exported from the old `places.tsx`.

## Verified

- `npm run typecheck` — passes.
- `npm run test:direction` — 9/9 pass.
- `npm run check` still reports missing mixes (all audio was intentionally left out)
  and a handful of pre-existing issues in old in-progress films. Those are not
  translation failures.

## For the next agent

Read `AGENTS.md`, `MASTERPROMPT-01.md`, `Topics/InThisTown/OWNER.md` and the relevant
topic `README.md` before writing a film. Put films in `src/videos/<slug>/`, register
them in `src/registry.ts`, and render on GitHub Actions only — never on the owner's
laptop. Restore binary media from `Mellow048/kmanincraftghhj22` when a render needs it.
