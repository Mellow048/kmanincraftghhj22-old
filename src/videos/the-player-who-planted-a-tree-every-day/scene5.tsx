// @ts-nocheck — reference source from the newer framework
import {
  BOOK,
  FloatingHeart,
  ForestBackdrop,
  Finn,
  OpenBookPage,
  PLACE,
  Player,
  Quill,
  SAPLING_GRID,
  SaplingGrid,
  ServerCrowd,
  Sign,
  SubscribeSign,
  TREE,
  Tree,
  Vox,
  actor,
  cam,
  ease,
  moveBetween,
  on,
  pop,
  ramp,
  signSubject,
  storyScene,
  timing,
} from "./kit";

const quillSubject = { key: "quill", center: [0, 0, 0] as [number, number, number], size: [0.52, 0.78, 0.20] as [number, number, number] };
const subscribeSubject = { key: "subscribe", center: [0, -0.20, 0] as [number, number, number], size: [1.85, 1.25, 0.18] as [number, number, number] };

export const scene5 = storyScene(timing, {
  id: "scene5",
  title: "Seven Days And Page 413",
  shots: [
    {
      cue: "5.days",
      subjects: [SAPLING_GRID],
      ...cam.push({ on: on(PLACE.spawn, 0, 0.68, 0), dist: 16.8, to: 15.8, yaw: -35, pitch: 25, fov: 50 }),
      zone: "spawn",
      look: "overworld-day",
      hud: { counter: { label: "DAY", from: 1, to: 3, startAt: 0.1, dur: 1.65, color: "#b7ef94" } },
      note: "A matched overhead time-lapse turns the empty-looking day-one grid into bright day-three sprouts; positions stay fixed so growth is unmistakable.",
      stage: (t) => <SaplingGrid key="saplings" position={PLACE.spawn} growth={0.04 + 0.62 * ease(ramp(t, 0.45, 2.15))} />,
    },
    {
      cue: "5.trees",
      subjects: [actor("finn"), TREE],
      ...cam.push({ on: on(PLACE.spawn, 0.20, 2.30, 0), dist: 17.5, to: 16.5, yaw: 35, pitch: 10, fov: 50 }),
      zone: "spawn",
      look: "overworld-golden",
      hud: { banner: { text: "DAY 7 · SPAWN IS A FOREST", color: "#a8ed83" } },
      note: "The nearest keyed oak surges to full height around Finn while eight background trees complete the happy day-seven forest payoff.",
      stage: (t) => {
        const grow = ease(ramp(t, 0.05, 1.35));
        return (
          <>
            <group key="tree" position={on(PLACE.spawn, 1.0, 0, -0.4)} scale={0.45 + 0.55 * grow}>
              <Tree position={[0, 0, 0]} height={4} spread={0.82} leaf="#4c9a3f" />
            </group>
            <ForestBackdrop position={PLACE.spawn} growth={grow} />
            <Finn key="finn" position={on(PLACE.spawn, -1.10, 0, 2.0)} rotationY={0.10} animation="cheer" face="grin" time={t} />
          </>
        );
      },
    },
    {
      cue: "5.book3",
      subjects: [actor("finn"), BOOK],
      ...cam.push({ on: on(PLACE.spawn, 0, 1.30, 0.65), dist: 8.8, to: 8.2, yaw: -35, pitch: 5, fov: 48 }),
      zone: "spawn",
      look: "overworld-golden",
      note: "Surrounded by the finished grove, Finn opens the same book to page 412; the old promise and its physical result now coexist.",
      stage: (t) => (
        <>
          <ForestBackdrop position={on(PLACE.spawn, 0, 0, -2.0)} growth={1} />
          <Finn key="finn" position={on(PLACE.spawn, -1.15, 0, 0.50)} rotationY={0.35} animation="hold" face="smile" time={t} />
          <OpenBookPage key="book" position={on(PLACE.spawn, 0.30, 1.42, 0.68)} scale={0.75} header="PAGE 412 OF 412" lines={["412 trees lost.", "412 promises kept."]} progress={0.62 + 0.38 * ramp(t, 0.05, 1.0)} />
        </>
      ),
    },
    {
      cue: "5.last",
      subjects: [actor("finn"), BOOK, quillSubject],
      ...cam.push({ on: on(PLACE.spawn, 0, 1.25, 0.65), dist: 8.6, to: 8.0, yaw: 35, pitch: 6, fov: 48 }),
      zone: "spawn",
      look: "overworld-golden",
      hud: { stamp: { text: "PAGE 413", color: "#75d95b", at: 0.25, angle: -7 } },
      note: "The quill crosses a fresh page and types 413: Finn is no longer only replacing lost trees, he is choosing tomorrow's tree.",
      stage: (t) => (
        <>
          <Finn key="finn" position={on(PLACE.spawn, -1.0, 0, 0.45)} rotationY={0.35} animation="reach" face="smile" time={t} />
          <OpenBookPage key="book" position={on(PLACE.spawn, 0.35, 1.42, 0.68)} scale={0.72} header="PAGE 413" lines={["One more.", "For tomorrow."]} progress={ramp(t, 0.10, 1.0)} />
          <Quill key="quill" position={on(PLACE.spawn, 0.45 + Math.sin(t * 12) * 0.13, 1.46 + Math.sin(t * 8) * 0.05, 0.83)} />
        </>
      ),
    },
    {
      cue: "5.owner2",
      subjects: [actor("owner"), signSubject(2.3, 1.1)],
      ...cam.twoShot({ a: on(PLACE.spawn, -1.10, 0, 0.55), b: on(PLACE.spawn, 0.85, 0, 0.65), facing: 0, dist: 10.5, to: 9.8, side: -38, pitch: 7, fov: 50 }),
      zone: "spawn",
      look: "overworld-day",
      hud: { typing: true, chat: [{ text: "Spawn protection: ON · protected grove", color: "#8dff9a" }] },
      note: "The Owner fixes the old rule in public, mounting a PROTECTED GROVE sign as low boundary rails rise around the saplings.",
      stage: (t) => {
        const k = ease(ramp(t, 0.10, 1.10));
        return (
          <>
            <Player key="owner" role="owner" nameTag="Owner" crown position={on(PLACE.spawn, -1.10, 0, 0.55)} rotationY={0.45} animation="reach" face="grin" time={t} />
            <group key="sign" position={on(PLACE.spawn, 0.85, 1.40, 0.65)} scale={0.76 + 0.24 * k}>
              <Sign position={[0, 0, 0]} width={2.3} height={1.1} title="PROTECTED GROVE" subtitle="PLANT · NEVER CLEAR" bg="#d8cfac" fg="#29432d" accent="#4f9148" />
            </group>
            <group position={on(PLACE.spawn, 0.8, 0, -1.0)} scale={[1, k, 1]}>
              {[-1.5, 1.5].map((x) => <Vox key={x} kind="planks" position={[x, 0.45, 0]} size={[0.16, 0.9, 0.16]} />)}
              <Vox kind="planks" position={[0, 0.58, 0]} size={[3.1, 0.14, 0.14]} />
            </group>
          </>
        );
      },
    },
    {
      cue: "5.sign",
      subjects: [actor("finn"), actor("owner"), signSubject(2.6, 1.4)],
      ...cam.push({ on: on(PLACE.spawn, 0, 1.30, 0.50), dist: 11.5, to: 11.0, yaw: 38, pitch: 6, fov: 48 }),
      zone: "spawn",
      look: "overworld-golden",
      note: "A symmetrical wide holds Finn and the Owner beside the full sign so both exact lines—everyone planted, Finn started—remain legible.",
      stage: (t) => (
        <>
          <ForestBackdrop position={on(PLACE.spawn, 0, 0, -2.0)} growth={1} />
          <Finn key="finn" position={on(PLACE.spawn, -1.65, 0, 0.45)} rotationY={0.20} animation="wave" face="grin" time={t} />
          <Player key="owner" role="owner" nameTag="Owner" crown position={on(PLACE.spawn, 1.65, 0, 0.45)} rotationY={-0.20} animation="reach" face="smile" time={t} />
          <group key="sign" position={on(PLACE.spawn, 0, 1.55, 0.50)} scale={0.88 + 0.12 * ease(ramp(t, 0.10, 0.90))}>
            <Sign position={[0, 0, 0]} width={2.6} height={1.4} title="PLANTED BY EVERYONE." subtitle="STARTED BY FINN." bg="#e0d4ae" fg="#263b2a" accent="#548a48" />
          </group>
        </>
      ),
    },
    {
      cue: "5.end",
      subjects: [actor("finn"), actor("regularA"), actor("owner"), actor("regularC")],
      ...cam.push({ on: on(PLACE.spawn, 0, 1.05, 0.8), dist: 11.8, to: 11.0, yaw: 0, pitch: 9, fov: 48 }),
      zone: "spawn",
      look: "overworld-golden",
      hud: { clock: "06:00 · EVERY MORNING", typing: true, chat: [{ text: "Finn joined the game" }, { text: "Owner and 198 others joined", color: "#ffeb5c" }] },
      note: "The final routine is shared: Finn walks in at six as the Owner and regulars arrive through the forest behind him, closing the story on a living server.",
      stage: (t) => {
        const k = ease(ramp(t, 0.05, 2.25));
        const finnWalk = moveBetween(on(PLACE.spawn, -0.55, 0, 2.5), on(PLACE.spawn, -0.55, 0, 3.4), t, 0, 1.4);
        return (
          <>
            <ForestBackdrop position={on(PLACE.spawn, 0, 0, -1.5)} growth={1} />
            <Finn key="finn" position={finnWalk.position} rotationY={finnWalk.rotationY} animation={finnWalk.moving ? "walk" : "wave"} animDistance={finnWalk.animDistance} face="grin" time={t} />
            <Player key="regularA" role="friendA" nameTag="Mia" position={on(PLACE.spawn, -1.25, 0, -0.9 + k * 1.4)} rotationY={0} animation={k < 0.98 ? "walk" : "wave"} animDistance={k * 1.4} face="smile" time={t} />
            <Player key="owner" role="owner" nameTag="Owner" crown position={on(PLACE.spawn, 0, 0, -1.2 + k * 1.4)} rotationY={0} animation={k < 0.98 ? "walk" : "wave"} animDistance={k * 1.4} face="grin" time={t} />
            <Player key="regularC" role="friendC" nameTag="Zuri" position={on(PLACE.spawn, 1.25, 0, -0.9 + k * 1.4)} rotationY={0} animation={k < 0.98 ? "walk" : "wave"} animDistance={k * 1.4} face="smile" time={t} />
            <ServerCrowd time={t} members={[-3.0, -2.0, 2.0, 3.0].map((x, i) => ({ role: (["friendB", "griefer", "friendA", "friendB"] as const)[i], position: on(PLACE.spawn, x, 0, -2.3 + k), rotationY: 0, animation: "walk", animDistance: k, face: "smile" }))} />
          </>
        );
      },
    },
    {
      cue: "5.cta",
      subjects: [actor("finn"), subscribeSubject],
      ...cam.twoShot({ a: on(PLACE.spawn, -0.85, 0, 0.45), b: on(PLACE.spawn, 0.65, 0, 0.80), facing: 0, dist: 8.8, to: 8.1, side: -8, pitch: 7, fov: 48 }),
      zone: "spawn",
      look: "overworld-golden",
      note: "Only after the shared-morning payoff, Finn waves beside a rising red SUBSCRIBE sign and warm hearts—the growth-tied request closes the film.",
      stage: (t) => (
        <>
          <ForestBackdrop position={on(PLACE.spawn, 0, 0, -2.0)} growth={1} />
          <Finn key="finn" position={on(PLACE.spawn, -0.85, 0, 0.45)} rotationY={0.15} animation="wave" face="grin" time={t} />
          <SubscribeSign key="subscribe" position={on(PLACE.spawn, 0.65, 2.05, 0.80)} scale={0.55 + 0.45 * pop(t, 0.15)} />
          <FloatingHeart position={on(PLACE.spawn, -0.2, 1.8, 0.5)} count={7} spread={1.5} t={t} seed={413} />
        </>
      ),
    },
  ],
});