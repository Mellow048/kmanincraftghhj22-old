// @ts-nocheck — reference source from the newer framework
import {
  BOOK,
  Broom,
  Finn,
  LeafPile,
  OpenBookPage,
  PLACE,
  Player,
  Quill,
  SAPLING,
  Sapling,
  Sign,
  actor,
  cam,
  ease,
  moveBetween,
  on,
  ramp,
  seatedActor,
  signSubject,
  storyScene,
  timing,
  wordAt,
} from "./kit";

const leavesSubject = { key: "leaves", center: [0, 0.07, 0] as [number, number, number], size: [1.10, 0.28, 0.85] as [number, number, number] };
const quillSubject = { key: "quill", center: [0, 0, 0] as [number, number, number], size: [0.52, 0.78, 0.20] as [number, number, number] };

export const scene3 = storyScene(timing, {
  id: "scene3",
  title: "The Mod Breaks The Promise",
  shots: [
    {
      cue: "3.mod",
      subjects: [actor("finn"), actor("mod")],
      ...cam.twoShot({ a: on(PLACE.spawn, -1.10, 0, 0.75), b: on(PLACE.spawn, 1.10, 0, 0.50), facing: 0, dist: 10.0, to: 9.3, side: -8, pitch: 7, fov: 48 }),
      zone: "spawn",
      look: "overworld-golden",
      hud: { clock: "NEXT MORNING · 06:00" },
      note: "Finn walks into the same dawn square but this time a waiting mod blocks his routine; the arrival is staged in the open lane.",
      stage: (t) => {
        const w = moveBetween(on(PLACE.spawn, -1.35, 0, 2.6), on(PLACE.spawn, -1.10, 0, 0.75), t, 0, 1.25);
        return (
          <>
            <Finn key="finn" position={w.position} rotationY={w.moving ? w.rotationY : 0.50} animation={w.moving ? "walk" : "scared"} animDistance={w.animDistance} face="uneasy" time={t} />
            <Player key="mod" role="bully" nameTag="Mod" badge="!" position={on(PLACE.spawn, 1.10, 0, 0.50)} rotationY={-0.45} animation="guard" face="angry" time={t} />
          </>
        );
      },
    },
    {
      cue: "3.rule",
      subjects: [actor("finn"), actor("mod"), signSubject(2.3, 1.0, "rule")],
      ...cam.push({ on: on(PLACE.spawn, 0, 1.38, 0.35), dist: 9.6, to: 9.0, yaw: 38, pitch: 7, fov: 48 }),
      zone: "spawn",
      look: "overworld-golden",
      hud: { typing: true, chat: [{ sender: "Mod", text: "No builds at spawn.", color: "#ff8a7a" }] },
      note: "The mod points directly to a large NO BUILDS sign while his warning types; Finn and the rule remain simultaneously readable.",
      stage: (t) => (
        <>
          <Finn key="finn" position={on(PLACE.spawn, -1.25, 0, 0.65)} rotationY={0.35} animation="cower" face="sad" time={t} />
          <Player key="mod" role="bully" nameTag="Mod" position={on(PLACE.spawn, 1.25, 0, 0.65)} rotationY={-0.45} animation="point" face="angry" time={t} />
          <Sign key="rule" position={on(PLACE.spawn, 0, 2.25, -0.25)} width={2.3} height={1.0} title="NO BUILDS" subtitle="AT SERVER SPAWN" bg="#d4d0c4" fg="#342e2c" accent="#b84035" />
        </>
      ),
    },
    {
      cue: "3.finn",
      subjects: [actor("finn"), actor("mod"), SAPLING],
      ...cam.push({ on: on(PLACE.spawn, 0, 1.0, 0.75), dist: 7.4, to: 6.8, yaw: -10, pitch: 10, fov: 46 }),
      zone: "spawn",
      look: "overworld-golden",
      note: "Finn gives one small nod, then deliberately kneels and plants anyway; the mod watches the disobedience happen rather than reacting off-screen.",
      stage: (t) => {
        const nod = Math.sin(ease(ramp(t, 0.05, 0.65)) * Math.PI) * 0.20;
        return (
          <>
            <Finn key="finn" position={on(PLACE.spawn, -0.95, 0, 0.35)} rotationY={0.25} animation={t < 0.7 ? "idle" : "reach"} headPitch={nod} face="worried" time={t} />
            <Player key="mod" role="bully" nameTag="Mod" position={on(PLACE.spawn, 1.20, 0, 0.35)} rotationY={-0.40} animation="scared" face="angry" time={t} />
            <Sapling key="sapling" position={on(PLACE.spawn, 0.05, 0, 1.15)} growth={ease(ramp(t, 0.65, wordAt("3.finn", "planted") + 0.45))} />
          </>
        );
      },
    },
    {
      cue: "3.break",
      subjects: [actor("finn"), actor("mod"), SAPLING],
      ...cam.push({ on: on(PLACE.spawn, 0, 0.95, 0.75), dist: 9.4, to: 8.8, yaw: 38, pitch: 12, fov: 48 }),
      zone: "spawn",
      look: "overworld-golden",
      impacts: [{ at: Math.max(0.1, wordAt("3.break", "broke")), amp: 0.045, dur: 0.18 }],
      note: "On 'broke', the mod strikes and the entire keyed sapling snaps sideways between the two faces; the consequence is impossible to miss muted.",
      stage: (t) => {
        const broken = ease(ramp(t, wordAt("3.break", "broke") - 0.08, wordAt("3.break", "broke") + 0.42));
        return (
          <>
            <Finn key="finn" position={on(PLACE.spawn, -1.05, 0, 0.35)} rotationY={0.30} animation="scared" face="sad" tears={0.35} time={t} />
            <Player key="mod" role="bully" nameTag="Mod" position={on(PLACE.spawn, 1.10, 0, 0.40)} rotationY={-0.50} animation="reach" face="angry" time={t} />
            <Sapling key="sapling" position={on(PLACE.spawn, 0, 0, 1.15)} lean={-1.28 * broken} growth={1} />
            {broken > 0.1 ? <LeafPile position={on(PLACE.spawn, -0.45 * broken, 0.08, 1.25)} /> : null}
          </>
        );
      },
    },
    {
      cue: "3.quiet",
      subjects: [actor("finn"), leavesSubject],
      ...cam.push({ on: on(PLACE.spawn, -0.05, 0.78, 0.75), dist: 8.4, to: 7.8, yaw: -12, pitch: 16, fov: 48 }),
      zone: "spawn",
      look: "overworld-golden",
      note: "No argument: Finn sweeps the broken leaves across the stone with a real broom, and the keyed leaf pile moves with each stroke.",
      stage: (t) => {
        const sweep = ease(ramp(t, 0.15, 1.85));
        return (
          <>
            <Finn key="finn" position={on(PLACE.spawn, -0.65, 0, 0.30)} rotationY={0.30} animation="reach" face="sad" time={t}><Broom /></Finn>
            <LeafPile key="leaves" position={on(PLACE.spawn, -0.25 + sweep * 1.0, 0.04 + Math.sin(sweep * Math.PI * 4) * 0.025, 1.05)} />
          </>
        );
      },
    },
    {
      cue: "3.book2",
      subjects: [actor("finn"), BOOK, quillSubject],
      ...cam.push({ on: on(PLACE.spawn, 0, 1.20, 0.65), dist: 6.5, to: 6.0, yaw: 38, pitch: 6, fov: 46 }),
      zone: "spawn",
      look: "overworld-golden",
      note: "Finn opens the book beside him and the quill writes page 412 live, turning the broken sapling into another kept promise.",
      stage: (t) => (
        <>
          <Finn key="finn" position={on(PLACE.spawn, -0.95, 0, 0.40)} rotationY={0.35} animation="reach" face="sad" time={t} />
          <OpenBookPage key="book" position={on(PLACE.spawn, 0.45, 1.40, 0.72)} scale={0.68} header="PAGE 412" lines={["They broke one.", "I plant again."]} progress={ramp(t, 0.10, 1.35)} />
          <Quill key="quill" position={on(PLACE.spawn, 0.55 + Math.sin(t * 11) * 0.12, 1.45 + Math.sin(t * 7) * 0.05, 0.84)} />
        </>
      ),
    },
    {
      cue: "3.watch",
      subjects: [actor("finn"), actor("narrator"), BOOK],
      ...cam.twoShot({ a: on(PLACE.spawn, -1.15, 0, 0.45), b: on(PLACE.spawn, 1.20, 0, 0.45), facing: 0, dist: 10.0, to: 9.3, side: 8, pitch: 7, fov: 48 }),
      zone: "spawn",
      look: "overworld-golden",
      note: "The narrator steps into the two-shot but freezes instead of helping; Finn keeps writing between them, making the silence a physical choice.",
      stage: (t) => {
        const w = moveBetween(on(PLACE.spawn, 1.55, 0, 1.30), on(PLACE.spawn, 1.20, 0, 0.45), t, 0, 0.85);
        return (
          <>
            <Finn key="finn" position={on(PLACE.spawn, -1.15, 0, 0.45)} rotationY={0.35} animation="reach" face="sad" time={t} />
            <Player key="narrator" role="friendA" nameTag="Me" position={w.position} rotationY={w.moving ? w.rotationY : -0.45} animation={w.moving ? "walk" : "cower"} animDistance={w.animDistance} face="worried" time={t} />
            <OpenBookPage key="book" position={on(PLACE.spawn, 0, 1.35, 0.55)} scale={0.58} header="PAGE 412" lines={["I plant again."]} progress={1} />
          </>
        );
      },
    },
    {
      cue: "3.shame",
      subjects: [seatedActor(), BOOK],
      ...cam.push({ on: on(PLACE.irl, 0.35, 1.35, -1.45), dist: 6.6, to: 6.1, yaw: 140, pitch: 7, fov: 46 }),
      zone: "irl",
      look: "overworld-night",
      grade: "lantern-story",
      note: "Front-side IRL cutaway: past the glowing desk edge, the narrator's face and the re-opened book both read as shame becomes action.",
      stage: (t) => (
        <>
          <Player key="narrator" role="friendA" position={on(PLACE.irl, 0, 0, -0.68)} rotationY={Math.PI} animation="sit" face="sad" tears={0.35} headPitch={0.08 + 0.12 * ease(ramp(t, 0, 1.1))} time={t} />
          <OpenBookPage key="book" position={on(PLACE.irl, 0.95, 1.45, -2.20)} rotationY={Math.PI} scale={0.68} header="FINN'S BOOK" lines={["They left the trees.", "He did not."]} progress={ramp(t, 0.05, 1.15)} />
        </>
      ),
    },
  ],
});