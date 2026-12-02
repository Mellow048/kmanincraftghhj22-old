// @ts-nocheck — reference source from the newer framework
import {
  FineToken,
  Finn,
  LeafPile,
  PLACE,
  Player,
  SAPLING,
  ServerChatBox,
  Sign,
  Vox,
  actor,
  cam,
  ease,
  moveBetween,
  on,
  ramp,
  signSubject,
  storyScene,
  timing,
  wordAt,
} from "./kit";

const chatSubject = { key: "chat", center: [0, 0, 0] as [number, number, number], size: [3.6, 1.0, 0.14] as [number, number, number] };
const tokenSubject = { key: "fine", center: [0, 0, 0] as [number, number, number], size: [0.58, 0.42, 0.58] as [number, number, number] };

export const scene1 = storyScene(timing, {
  id: "scene1",
  title: "One Sapling At Six",
  shots: [
    {
      cue: "1.hook",
      subjects: [actor("finn"), SAPLING],
      ...cam.twoShot({ a: on(PLACE.spawn, -0.65, 0, 0.3), b: on(PLACE.spawn, 0.45, 0, 1.0), facing: 0, dist: 6.3, to: 5.9, side: -10, pitch: 9, fov: 46 }),
      zone: "spawn",
      look: "overworld-golden",
      hud: { clock: "06:00 · EVERY MORNING" },
      note: "Cold open on the habit itself: Finn presses a bright sapling into the colourless spawn as it rises on 'planted'.",
      stage: (t) => (
        <>
          <Finn key="finn" position={on(PLACE.spawn, -0.65, 0, 0.3)} rotationY={0.30} animation="reach" face="smile" time={t} />
          <group key="sapling" position={on(PLACE.spawn, 0.45, 0, 1.0)} scale={0.48 + 0.52 * ease(ramp(t, 0.25, wordAt("1.hook", "planted") + 0.35))}>
            <Vox kind="dirt" position={[0, 0.02, 0]} size={[0.58, 0.04, 0.58]} />
            <group position={[0, 0.31, 0]}><Vox kind="log" size={[0.12, 0.58, 0.12]} /></group>
            <Vox kind="leaves" position={[0, 0.66, 0]} size={[0.68, 0.36, 0.64]} />
            <Vox kind="leaves" position={[0.15, 0.84, 0]} size={[0.36, 0.22, 0.36]} />
          </group>
        </>
      ),
    },
    {
      cue: "1.spawn",
      subjects: [actor("finn"), signSubject(2.0, 1.05)],
      ...cam.twoShot({ a: on(PLACE.spawn, -1.1, 0, 1.1), b: on(PLACE.spawn, 1.25, 0, -0.3), facing: 0, dist: 11.2, to: 10.4, side: 38, pitch: 9, fov: 48 }),
      zone: "spawn",
      look: "overworld-golden",
      note: "Finn crosses toward the front lens through the open public square beside a physical SERVER SPAWN sign; the quiet custom plaza is unmistakably not his base.",
      stage: (t) => {
        const w = moveBetween(on(PLACE.spawn, -1.35, 0, -0.6), on(PLACE.spawn, -0.85, 0, 1.1), t, 0, 1.25);
        return (
          <>
            <Finn key="finn" position={w.position} rotationY={w.rotationY} animation={w.moving ? "walk" : "point"} animDistance={w.animDistance} face="neutral" time={t} />
            <Sign key="sign" position={on(PLACE.spawn, 1.25, 1.35, -0.3)} width={2.0} height={1.05} title="SERVER SPAWN" subtitle="EVERYONE'S HOME" bg="#b7bdba" fg="#29323a" accent="#58745a" />
          </>
        );
      },
    },
    {
      cue: "1.grey",
      subjects: [actor("finn"), { key: "platform", center: [0, 0.04, 0], size: [2.2, 0.12, 2.2] }],
      ...cam.push({ on: on(PLACE.spawn, 0, 0.42, 0.5), dist: 11.5, to: 10.5, yaw: -12, pitch: 28, fov: 50 }),
      zone: "spawn",
      look: "overworld-day",
      note: "High, slow reveal across bare grey tiles while Finn crosses the only planting square; there is no grass or busy beacon to confuse the place.",
      stage: (t) => {
        const w = moveBetween(on(PLACE.spawn, -1.8, 0, 0.4), on(PLACE.spawn, 1.5, 0, 0.4), t, 0, 1.45);
        return (
          <>
            <group key="platform" position={on(PLACE.spawn, 0, 0, 0.5)}>
              {[-0.52, 0.52].flatMap((x) => [-0.52, 0.52].map((z) => (
                <Vox key={`${x}:${z}`} kind="stone" position={[x, 0.035, z]} size={[0.98, 0.07, 0.98]} />
              )))}
            </group>
            <Finn key="finn" position={w.position} rotationY={w.rotationY} animation={w.moving ? "walk" : "idle"} animDistance={w.animDistance} face="uneasy" time={t} />
          </>
        );
      },
    },
    {
      cue: "1.place",
      subjects: [{ ...actor("finn"), active: [0, 1.82] }, SAPLING],
      ...cam.twoShot({ a: on(PLACE.spawn, -0.65, 0, 0.4), b: on(PLACE.spawn, 0.40, 0, 1.15), facing: 0, dist: 6.2, to: 5.7, side: 42, pitch: 8, fov: 46 }),
      zone: "spawn",
      look: "overworld-golden",
      hud: { chat: [{ text: "Finn left the game", color: "#ffeb5c" }] },
      note: "A front action insert shows the sapling going in; Finn waves and logs out, deliberately leaving the new tree alone in frame.",
      stage: (t) => (
        <>
          {t < 1.82 ? <Finn key="finn" position={on(PLACE.spawn, -0.65, 0, 0.4)} rotationY={0.30} animation={t < 1.25 ? "reach" : "wave"} face="smile" time={t} /> : null}
          <group key="sapling" position={on(PLACE.spawn, 0.40, 0, 1.15)} scale={0.48 + 0.52 * ease(ramp(t, 0.05, 0.75))}>
            <Vox kind="dirt" position={[0, 0.02, 0]} size={[0.58, 0.04, 0.58]} />
            <Vox kind="log" position={[0, 0.31, 0]} size={[0.12, 0.58, 0.12]} />
            <Vox kind="leaves" position={[0, 0.66, 0]} size={[0.68, 0.36, 0.64]} />
            <Vox kind="leaves" position={[0.15, 0.84, 0]} size={[0.36, 0.22, 0.36]} />
          </group>
        </>
      ),
    },
    {
      cue: "1.next",
      subjects: [actor("mod"), { key: "emptyPatch", center: [0, 0.05, 0], size: [0.90, 0.14, 0.90] }],
      ...cam.push({ on: on(PLACE.spawn, 0, 0.55, 0.8), dist: 9.2, to: 8.4, yaw: -16, pitch: 20, fov: 48 }),
      zone: "spawn",
      look: "overworld-day",
      hud: { clock: "NEXT DAY · 06:00", stamp: { text: "GONE", color: "#ff5548", at: 0.35 } },
      note: "The empty dirt square seals over as a mod walks away; the missing sapling is the action, not an arbitrary cut to emptiness.",
      stage: (t) => {
        const w = moveBetween(on(PLACE.spawn, 1.25, 0, 0.0), on(PLACE.spawn, 2.6, 0, -1.8), t, 0, 1.15);
        return (
          <>
            <group key="emptyPatch" position={on(PLACE.spawn, 0, 0, 0.8)} scale={0.76 + 0.24 * ease(ramp(t, 0.05, 0.65))}>
              <Vox kind="dirt" position={[0, 0.035, 0]} size={[0.72, 0.07, 0.72]} />
              <Vox kind="stone" position={[0, 0.075, 0]} size={[0.42, 0.04, 0.42]} />
            </group>
            <Player key="mod" role="bully" nameTag="Mod" position={w.position} rotationY={w.rotationY} animation={w.moving ? "walk" : "idle"} animDistance={w.animDistance} face="smug" time={t} />
          </>
        );
      },
    },
    {
      cue: "1.again",
      subjects: [actor("finn"), SAPLING],
      ...cam.twoShot({ a: on(PLACE.spawn, -0.6, 0, 0.35), b: on(PLACE.spawn, 0.45, 0, 1.05), facing: 0, dist: 6.0, to: 5.4, side: 48, pitch: 7, fov: 46 }),
      zone: "spawn",
      look: "overworld-golden",
      note: "A closer reverse three-quarter catches Finn quietly replacing the cleared tree; his hand and the new leaves rise together.",
      stage: (t) => (
        <>
          <Finn key="finn" position={on(PLACE.spawn, -0.60, 0, 0.35)} rotationY={0.34} animation="reach" face="worried" time={t} />
          <group key="sapling" position={on(PLACE.spawn, 0.45, 0, 1.05)} rotation={[0, 0, -0.20 * (1 - ease(ramp(t, 0, 0.8)))]} scale={0.46 + 0.54 * ease(ramp(t, 0.05, 0.85))}>
            <Vox kind="dirt" position={[0, 0.02, 0]} size={[0.58, 0.04, 0.58]} />
            <Vox kind="log" position={[0, 0.31, 0]} size={[0.12, 0.58, 0.12]} />
            <Vox kind="leaves" position={[0, 0.66, 0]} size={[0.68, 0.36, 0.64]} />
            <Vox kind="leaves" position={[0.15, 0.84, 0]} size={[0.36, 0.22, 0.36]} />
          </group>
        </>
      ),
    },
    {
      cue: "1.chat",
      subjects: [actor("finn"), actor("mod"), chatSubject],
      ...cam.push({ on: on(PLACE.spawn, 0, 1.38, 0.5), dist: 9.2, to: 8.7, yaw: 8, pitch: 7, fov: 48 }),
      zone: "spawn",
      look: "overworld-day",
      note: "Finn shrinks under the mod's accusation while the physical chat types FARMING and GRIEFING above them, all three story subjects held wide.",
      stage: (t) => (
        <>
          <Finn key="finn" position={on(PLACE.spawn, -1.15, 0, 0.75)} rotationY={0.25} animation="cower" face="sad" time={t} />
          <Player key="mod" role="bully" nameTag="Mod" position={on(PLACE.spawn, 1.15, 0, 0.75)} rotationY={-0.30} animation="point" face="smug" time={t} />
          <ServerChatBox
            key="chat"
            position={on(PLACE.spawn, 0, 2.45, 0.1)}
            scale={0.52}
            lines={[{ sender: "Chat", text: "farming?" }, { sender: "Mod", text: "griefing.", color: "#ff7770" }]}
            typing={ramp(t, 0.10, 1.65)}
          />
        </>
      ),
    },
    {
      cue: "1.fine",
      subjects: [actor("finn"), actor("mod"), tokenSubject],
      ...cam.twoShot({ a: on(PLACE.spawn, -1.15, 0, 0.6), b: on(PLACE.spawn, 1.15, 0, 0.6), facing: 0, dist: 9.4, to: 8.8, side: -8, pitch: 8, fov: 48 }),
      zone: "spawn",
      look: "overworld-golden",
      hud: { clock: "FINE PAID · BACK AT 06:00" },
      note: "The emerald fine travels hand to hand; Finn immediately turns back toward the planting square instead of giving up.",
      stage: (t) => {
        const pay = ease(ramp(t, 0.15, wordAt("1.fine", "paid") + 0.40));
        const turn = ease(ramp(t, wordAt("1.fine", "paid") + 0.40, wordAt("1.fine", "paid") + 1.10));
        return (
          <>
            <Finn key="finn" position={on(PLACE.spawn, -1.15, 0, 0.6)} rotationY={0.55 - turn * 0.35} animation={pay < 0.95 ? "reach" : "idle"} face="worried" time={t} />
            <Player key="mod" role="bully" nameTag="Mod" position={on(PLACE.spawn, 1.15, 0, 0.6)} rotationY={-0.55} animation="reach" face="neutral" time={t} />
            <FineToken key="fine" position={on(PLACE.spawn, -0.82 + pay * 1.64, 1.05 + Math.sin(pay * Math.PI) * 0.48, 0.95)} />
          </>
        );
      },
    },
  ],
});