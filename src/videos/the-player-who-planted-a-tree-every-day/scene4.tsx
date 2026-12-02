// @ts-nocheck — reference source from the newer framework
import {
  BOOK,
  Clock3AM,
  Finn,
  OpenBookPage,
  PLACE,
  Player,
  SAPLING,
  SAPLING_GRID,
  Sapling,
  SaplingGrid,
  ServerChatBox,
  ServerCrowd,
  actor,
  cam,
  ease,
  moveBetween,
  on,
  ramp,
  seatedActor,
  storyScene,
  timing,
} from "./kit";

const discordSubject = { key: "discord", center: [0, 0, 0] as [number, number, number], size: [4.0, 1.0, 0.14] as [number, number, number] };
const silenceClock = { key: "silenceClock", center: [0, 0.18, 0] as [number, number, number], size: [1.25, 0.58, 0.28] as [number, number, number] };
const crowdPositions: Array<[number, number]> = [[-1.5, -1.1], [-0.5, -1.8], [0.5, -1.8], [1.5, -1.1]];

export const scene4 = storyScene(timing, {
  id: "scene4",
  title: "The Owner Calls Everyone",
  shots: [
    {
      cue: "4.post",
      subjects: [seatedActor(), BOOK, discordSubject],
      ...cam.push({ on: on(PLACE.irl, 0.40, 1.42, -1.45), dist: 8.0, to: 7.6, yaw: 140, pitch: 7, fov: 56 }),
      zone: "irl",
      look: "overworld-night",
      grade: "lantern-story",
      note: "From the monitor's front-side, the narrator types Finn's book into a physical Discord chat; the page, face and message share one clean layout.",
      stage: (t) => (
        <>
          <Player key="narrator" role="friendA" position={on(PLACE.irl, 0, 0, -0.68)} rotationY={Math.PI} animation="sit" face="worried" time={t} />
          <OpenBookPage key="book" position={on(PLACE.irl, -0.85, 1.35, -2.15)} rotationY={Math.PI} scale={0.55} header="FINN'S BOOK" lines={["412 pages.", "Please read."]} progress={1} />
          <ServerChatBox
            key="discord"
            position={on(PLACE.irl, 1.0, 2.28, -2.10)}
            rotationY={Math.PI}
            scale={0.48}
            lines={[{ sender: "Me", text: "Finn's book." }, { text: "412 pages. Please read.", color: "#aebaff" }]}
            typing={ramp(t, 0.05, 1.35)}
          />
        </>
      ),
    },
    {
      cue: "4.silence",
      subjects: [seatedActor(), discordSubject, silenceClock],
      ...cam.push({ on: on(PLACE.irl, 0.40, 1.45, -1.45), dist: 8.8, to: 8.2, yaw: 125, pitch: 6, fov: 52 }),
      zone: "irl",
      look: "overworld-night",
      grade: "lantern-story",
      stillReason: "held-beat",
      note: "Deliberate held beat: the posted message and narrator stay motionless while the lens pushes and 11 MIN replaces any new typing.",
      stage: () => (
        <>
          <Player key="narrator" role="friendA" position={on(PLACE.irl, 0, 0, -0.68)} rotationY={Math.PI} animation="sit" face="sad" time={0} />
          <ServerChatBox key="discord" position={on(PLACE.irl, 1.0, 2.28, -2.10)} rotationY={Math.PI} scale={0.48} lines={[{ sender: "Me", text: "Finn's book." }, { text: "No replies yet...", color: "#8d96a8" }]} typing={1} />
          <Clock3AM key="silenceClock" text="11 MIN" position={on(PLACE.irl, -0.85, 1.72, -2.10)} rotationY={Math.PI} scale={1.05} color="#aebaff" />
        </>
      ),
    },
    {
      cue: "4.owner",
      subjects: [actor("owner")],
      ...cam.front({ actor: on(PLACE.spawn, 0, 0, 1.0), facing: 0, dist: 5.8, to: 5.2, side: -10, pitch: 6, fov: 46 }),
      zone: "spawn",
      look: "overworld-night",
      hud: { typing: true, chat: [{ text: "Owner joined the game", color: "#ffeb5c" }] },
      note: "The silence breaks on a full-body Owner login: she materialises, raises her crowned head and a gold exclamation mark pops.",
      stage: (t) => (
        <Player key="owner" role="owner" nameTag="Owner" crown badge="!" position={on(PLACE.spawn, 0, 0, 1.0)} rotationY={0} scale={0.60 + 0.40 * ease(ramp(t, 0, 0.55))} animation="cheer" face="wow" time={t} />
      ),
    },
    {
      cue: "4.sorry",
      subjects: [actor("owner"), actor("finn")],
      ...cam.twoShot({ a: on(PLACE.spawn, -1.05, 0, 0.65), b: on(PLACE.spawn, 1.05, 0, 0.65), facing: 0, dist: 9.6, to: 9.0, side: 38, pitch: 7, fov: 48 }),
      zone: "spawn",
      look: "overworld-night",
      hud: { typing: true, chat: [{ sender: "Owner", text: "I did not know. We fix this.", color: "#ffd85a" }] },
      note: "The Owner crosses to Finn and lowers her hands apologetically; her promise types while Finn's guarded expression changes to surprise.",
      stage: (t) => {
        const w = moveBetween(on(PLACE.spawn, 1.40, 0, 1.55), on(PLACE.spawn, 1.05, 0, 0.65), t, 0, 1.05);
        return (
          <>
            <Player key="owner" role="owner" nameTag="Owner" crown position={w.position} rotationY={w.moving ? w.rotationY : -0.45} animation={w.moving ? "walk" : "talk"} animDistance={w.animDistance} face="sad" time={t} />
            <Finn key="finn" position={on(PLACE.spawn, -1.05, 0, 0.65)} rotationY={0.45} animation="idle" face={t > 0.8 ? "wow" : "uneasy"} time={t} />
          </>
        );
      },
    },
    {
      cue: "4.rally",
      subjects: [actor("owner"), ...crowdPositions.map((_, i) => actor(`rally${i}`))],
      ...cam.push({ on: on(PLACE.spawn, 0, 1.0, -0.4), dist: 12.5, to: 11.7, yaw: -35, pitch: 13, fov: 50 }),
      zone: "spawn",
      look: "overworld-golden",
      hud: { typing: true, chat: [{ sender: "Owner", text: "EVERYONE TO SPAWN · SUNRISE", color: "#ffd85a" }] },
      note: "At sunrise the Owner leads four keyed runners and a larger crowd into the open plaza; every moving foreground actor has a body route.",
      stage: (t) => {
        const k = ease(ramp(t, 0.05, 1.45));
        return (
          <>
            <Player key="owner" role="owner" nameTag="Owner" crown badge="!" position={on(PLACE.spawn, -1.1, 0, 2.2)} rotationY={0} animation="cheer" face="brave" time={t} />
            {crowdPositions.map(([x, z], i) => (
              <Player key={`rally${i}`} role={(["friendA", "friendB", "friendC", "griefer"] as const)[i]} position={on(PLACE.spawn, x, 0, z - 2.0 + k * 2.0)} rotationY={0} animation={k < 0.98 ? "run" : "cheer"} animDistance={k * 2.0} face="grin" time={t} />
            ))}
            <ServerCrowd time={t} members={[-3, -2, 2, 3].map((x, i) => ({ role: (["friendB", "friendC", "friendA", "griefer"] as const)[i], position: on(PLACE.spawn, x, 0, -3.5 + k * 1.3), rotationY: 0, animation: "run", animDistance: k * 1.3, face: "smile" }))} />
          </>
        );
      },
    },
    {
      cue: "4.plant",
      subjects: [SAPLING_GRID, actor("planterA"), actor("planterB"), actor("planterC")],
      ...cam.push({ on: on(PLACE.spawn, 0, 0.70, 0), dist: 17.5, to: 16.8, yaw: 35, pitch: 24, fov: 50 }),
      zone: "spawn",
      look: "overworld-golden",
      hud: { counter: { label: "PLAYERS · SAPLINGS", from: 1, to: 200, startAt: 0.1, dur: 1.35, color: "#9ef08a" } },
      note: "A high wide shows a field of saplings and three keyed planters representing the rolling 200-player count, with room for the whole grid.",
      stage: (t) => (
        <>
          <SaplingGrid key="saplings" position={PLACE.spawn} growth={ease(ramp(t, 0.05, 1.70))} />
          <Player key="planterA" role="friendA" position={on(PLACE.spawn, -2.55, 0, 1.55)} rotationY={0.45} animation="reach" face="grin" time={t} />
          <Player key="planterB" role="friendB" position={on(PLACE.spawn, 0, 0, 2.75)} rotationY={0} animation="reach" face="smile" time={t} />
          <Player key="planterC" role="friendC" position={on(PLACE.spawn, 2.55, 0, 1.55)} rotationY={-0.45} animation="reach" face="grin" time={t} />
          <ServerCrowd time={t} members={[-3.4, -1.7, 1.7, 3.4].flatMap((x, i) => [-2.8, -4.1].map((z, j) => ({ role: (["friendA", "friendB", "friendC", "griefer"] as const)[(i + j) % 4], position: on(PLACE.spawn, x, 0, z), rotationY: 0, animation: "reach" as const, face: "smile" as const })))} />
        </>
      ),
    },
    {
      cue: "4.grow",
      subjects: [SAPLING_GRID, actor("finn")],
      ...cam.push({ on: on(PLACE.spawn, 0, 0.72, 0.3), dist: 16.8, to: 16.0, yaw: -5, pitch: 24, fov: 50 }),
      zone: "spawn",
      look: "overworld-golden",
      hud: { clock: "THE WHOLE PLATFORM · PLANTED" },
      note: "The completed grid rises together as Finn steps into its front edge; the camera holds high enough to prove the platform is covered.",
      stage: (t) => {
        const w = moveBetween(on(PLACE.spawn, 0, 0, 2.8), on(PLACE.spawn, 0, 0, 3.8), t, 0, 1.15);
        return (
          <>
            <SaplingGrid key="saplings" position={PLACE.spawn} growth={0.65 + 0.35 * ease(ramp(t, 0, 1.8))} />
            <Finn key="finn" position={w.position} rotationY={w.rotationY} animation={w.moving ? "walk" : "idle"} animDistance={w.animDistance} face="wow" time={t} />
            <ServerCrowd time={t} members={[-3.0, -1.6, 1.6, 3.0].map((x, i) => ({ role: (["friendA", "friendB", "friendC", "griefer"] as const)[i], position: on(PLACE.spawn, x, 0, -2.6), rotationY: 0, animation: "cheer", face: "grin" }))} />
          </>
        );
      },
    },
    {
      cue: "4.finn2",
      subjects: [actor("finn"), SAPLING],
      ...cam.twoShot({ a: on(PLACE.spawn, -0.55, 0, 0.55), b: on(PLACE.spawn, 0.50, 0, 1.10), facing: 0, dist: 6.2, to: 5.6, side: -8, pitch: 7, fov: 46 }),
      zone: "spawn",
      look: "overworld-golden",
      stillReason: "held-beat",
      note: "Intentional held reaction: Finn says nothing among the new saplings, so only the close lens moves while the server celebrates softly behind him.",
      stage: () => (
        <>
          <Finn key="finn" position={on(PLACE.spawn, -0.55, 0, 0.55)} rotationY={0.15} animation="idle" face="sad" tears={0.55} time={0} />
          <Sapling key="sapling" position={on(PLACE.spawn, 0.50, 0, 1.10)} growth={1} />
          <SaplingGrid position={on(PLACE.spawn, 0, 0, -2.8)} growth={1} />
          <ServerCrowd time={0} members={[-2.4, 2.4].map((x, i) => ({ role: i ? "friendB" : "friendA", position: on(PLACE.spawn, x, 0, -0.8), rotationY: 0, animation: "cheer", face: "grin" }))} />
        </>
      ),
    },
  ],
});