// @ts-nocheck — reference source from the newer framework
import {
  BOOK,
  BurntTree,
  CHEST,
  FireCluster,
  Finn,
  OpenBookPage,
  OpeningChest,
  PLACE,
  Player,
  SAPLING,
  Sapling,
  actor,
  cam,
  ease,
  moveBetween,
  on,
  ramp,
  storyScene,
  timing,
  wordAt,
} from "./kit";

const fireSubject = { key: "fire", center: [0, 1.0, 0] as [number, number, number], size: [2.8, 2.4, 1.3] as [number, number, number] };
const burntSubject = { key: "lostTree", center: [0, 1.42, 0] as [number, number, number], size: [1.30, 2.95, 0.85] as [number, number, number] };
const threeSaplings = { key: "saplings", center: [0, 0.44, 0] as [number, number, number], size: [1.75, 0.88, 0.85] as [number, number, number] };

export const scene2 = storyScene(timing, {
  id: "scene2",
  title: "The Book And The Burned Town",
  shots: [
    {
      cue: "2.ask",
      subjects: [actor("finn"), actor("narrator")],
      ...cam.twoShot({ a: on(PLACE.spawn, -1.05, 0, 0.65), b: on(PLACE.spawn, 1.05, 0, 0.65), facing: 0, dist: 9.8, to: 9.1, side: 10, pitch: 7, fov: 48 }),
      zone: "spawn",
      look: "overworld-golden",
      hud: { typing: true, chat: [{ sender: "Me", text: "why one tree every day?", whisper: true }] },
      note: "The narrator physically walks up beside Finn and asks the question; both stay front-facing instead of narrating over an empty set.",
      stage: (t) => {
        const w = moveBetween(on(PLACE.spawn, 1.5, 0, 2.1), on(PLACE.spawn, 1.05, 0, 0.65), t, 0, 1.15);
        return (
          <>
            <Finn key="finn" position={on(PLACE.spawn, -1.05, 0, 0.65)} rotationY={0.50} animation="idle" face="uneasy" time={t} />
            <Player key="narrator" role="friendA" nameTag="Me" position={w.position} rotationY={w.moving ? w.rotationY : -0.55} animation={w.moving ? "walk" : "talk"} animDistance={w.animDistance} face="worried" time={t} />
          </>
        );
      },
    },
    {
      cue: "2.book",
      subjects: [actor("finn"), actor("narrator"), BOOK],
      ...cam.push({ on: on(PLACE.spawn, 0, 1.28, 0.6), dist: 9.8, to: 9.1, yaw: 35, pitch: 5, fov: 48 }),
      zone: "spawn",
      look: "overworld-golden",
      note: "Finn's written book travels from his side to the centre and opens on a typewritten date, with both people still readable around it.",
      stage: (t) => {
        const hand = ease(ramp(t, 0.05, 0.85));
        return (
          <>
            <Finn key="finn" position={on(PLACE.spawn, -1.35, 0, 0.55)} rotationY={0.45} animation="reach" face="sad" time={t} />
            <Player key="narrator" role="friendA" nameTag="Me" position={on(PLACE.spawn, 1.35, 0, 0.55)} rotationY={-0.45} animation="reach" face="wow" time={t} />
            <OpenBookPage
              key="book"
              position={on(PLACE.spawn, -0.75 + hand * 0.75, 1.42, 0.68)}
              scale={0.72}
              header="14 MAY · PAGE 1"
              lines={["Our town burned.", "I was nine."]}
              progress={ramp(t, 0.45, 1.85)}
            />
          </>
        );
      },
    },
    {
      cue: "2.fire",
      subjects: [actor("finn"), fireSubject],
      ...cam.push({ on: on(PLACE.memory, -0.45, 1.20, -0.55), dist: 14.2, to: 13.4, yaw: -10, pitch: 8, fov: 50 }),
      zone: "memory",
      look: "overworld-sunset",
      hud: { filter: "sepia", clock: "14 MAY · THE FIRE" },
      note: "Sepia memory: nine-year-old Finn recoils in the foreground while three voxel flames climb through his hometown behind him.",
      stage: (t) => (
        <>
          <Finn key="finn" position={on(PLACE.memory, 1.05, 0, 1.0)} rotationY={-0.40} scale={0.72} animation="scared" face="scared" time={t} />
          <FireCluster key="fire" position={on(PLACE.memory, -1.65, 0, -2.0)} t={t} />
        </>
      ),
    },
    {
      cue: "2.town",
      subjects: [actor("finn"), actor("mother"), actor("father")],
      ...cam.push({ on: on(PLACE.memory, 0, 1.05, 0.8), dist: 10.4, to: 9.6, yaw: 20, pitch: 8, fov: 50 }),
      zone: "memory",
      look: "overworld-night",
      hud: { filter: "sepia", clock: "BEFORE DAWN · AGE 9" },
      note: "The family walks toward the lens and out of the burned town before dawn, young Finn between his parents with real distance-coupled steps.",
      stage: (t) => {
        const k = ease(ramp(t, 0.05, 1.75));
        const z = -0.9 + k * 1.8;
        return (
          <>
            <Finn key="finn" position={on(PLACE.memory, 0, 0, z)} rotationY={0} scale={0.72} animation={k < 0.98 ? "walk" : "idle"} animDistance={k * 1.8} face="sad" time={t} />
            <Player key="mother" role="mom" nameTag="Mum" position={on(PLACE.memory, -1.20, 0, z - 0.2)} rotationY={0} animation={k < 0.98 ? "walk" : "idle"} animDistance={k * 1.8} face="worried" time={t} />
            <Player key="father" role="friendB" nameTag="Dad" position={on(PLACE.memory, 1.20, 0, z - 0.2)} rotationY={0} animation={k < 0.98 ? "walk" : "idle"} animDistance={k * 1.8} face="sad" time={t} />
          </>
        );
      },
    },
    {
      cue: "2.nothing",
      subjects: [actor("finn"), actor("mother"), CHEST, burntSubject],
      ...cam.push({ on: on(PLACE.memory, -0.45, 1.05, -0.10), dist: 13.2, to: 12.4, yaw: -8, pitch: 10, fov: 50 }),
      zone: "memory",
      look: "overworld-sunset",
      hud: { filter: "sepia", banner: { text: "ONE CHEST · EVERY TREE LEFT BEHIND", color: "#ffd19a" } },
      note: "Mum pulls the family's only chest toward the exit as Finn looks back at a charred tree; taking and leaving share one physical composition.",
      stage: (t) => {
        const k = ease(ramp(t, 0.10, 1.75));
        return (
          <>
            <OpeningChest key="chest" position={on(PLACE.memory, 0, 0, 0.25 + k * 0.85)} open={0.18 + 0.35 * k} contents="empty" />
            <Player key="mother" role="mom" nameTag="Mum" position={on(PLACE.memory, -1.15, 0, 0.85 + k * 0.85)} rotationY={0.20} animation={k < 0.95 ? "walk" : "reach"} animDistance={k * 0.85} face="sad" time={t} />
            <Finn key="finn" position={on(PLACE.memory, 1.15, 0, 0.85 + k * 0.85)} rotationY={-0.65} scale={0.72} animation={k < 0.98 ? "walk" : "idle"} animDistance={k * 0.85} face="sad" time={t} />
            <BurntTree key="lostTree" position={on(PLACE.memory, -2.55, 0, -1.45)} sway={Math.sin(t * 2.2) * 0.025} />
          </>
        );
      },
    },
    {
      cue: "2.promise",
      subjects: [actor("finn"), SAPLING],
      ...cam.twoShot({ a: on(PLACE.memory, -0.60, 0, 0.35), b: on(PLACE.memory, 0.40, 0, 1.0), facing: 0, dist: 6.2, to: 5.7, side: -12, pitch: 9, fov: 46 }),
      zone: "memory",
      look: "overworld-golden",
      hud: { filter: "sepia", banner: { text: "ONE TREE FOR EVERY TREE", color: "#b9e688" } },
      note: "Within the same sepia memory, young Finn kneels and plants the first replacement sapling: the promise becomes a visible action.",
      stage: (t) => (
        <>
          <Finn key="finn" position={on(PLACE.memory, -0.60, 0, 0.35)} rotationY={0.32} scale={0.72} animation="reach" face="worried" time={t} />
          <Sapling key="sapling" position={on(PLACE.memory, 0.40, 0, 1.0)} growth={ease(ramp(t, 0.20, wordAt("2.promise", "plant") + 0.65))} />
        </>
      ),
    },
    {
      cue: "2.count",
      subjects: [actor("finn"), BOOK],
      ...cam.push({ on: on(PLACE.spawn, -0.15, 1.30, 0.65), dist: 8.4, to: 7.8, yaw: 5, pitch: 5, fov: 48 }),
      zone: "spawn",
      look: "overworld-golden",
      hud: { counter: { label: "PAGES", from: 1, to: 412, startAt: 0.1, dur: 1.25, color: "#ffe08a" } },
      note: "Back at spawn the book reaches its numbered final page while a rolling 412 counter makes the scale of Finn's promise legible.",
      stage: (t) => (
        <>
          <Finn key="finn" position={on(PLACE.spawn, -1.35, 0, 0.55)} rotationY={0.40} animation="hold" face="sad" time={t} />
          <OpenBookPage
            key="book"
            position={on(PLACE.spawn, 0.15, 1.42, 0.68)}
            rotationY={0.10 * (1 - ease(ramp(t, 0, 0.8)))}
            scale={0.75}
            header="PAGE 412 OF 412"
            lines={["One tree lost.", "One tree promised."]}
            progress={ramp(t, 0.10, 1.30)}
          />
        </>
      ),
    },
    {
      cue: "2.one",
      subjects: [BOOK, threeSaplings],
      ...cam.push({ on: on(PLACE.spawn, 0.20, 1.15, 0.55), dist: 10.0, to: 9.4, yaw: -6, pitch: 8, fov: 50 }),
      zone: "spawn",
      look: "overworld-golden",
      hud: { banner: { text: "412 PAGES · 412 TREES", color: "#b9e688" } },
      note: "The numbered page shares the lens with three rising saplings, translating the abstract page count into the trees each page represents.",
      stage: (t) => (
        <>
          <OpenBookPage key="book" position={on(PLACE.spawn, -0.90, 1.42, 0.55)} scale={0.68} header="PAGE 412" lines={["One page.", "One tree."]} progress={1} />
          <group key="saplings" position={on(PLACE.spawn, 0.95, 0, 0.65)} scale={0.92 + 0.08 * ease(ramp(t, 0.10, 1.20))}>
            {[-0.52, 0, 0.52].map((x, i) => <Sapling key={i} position={[x, 0, 0]} growth={ease(ramp(t, 0.10 + i * 0.18, 0.85 + i * 0.18))} />)}
          </group>
        </>
      ),
    },
  ],
});