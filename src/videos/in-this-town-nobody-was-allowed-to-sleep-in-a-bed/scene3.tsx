import { Block, Vox, cam, storyScene } from "../../engine";
import {
  Bits,
  Blaze,
  Bucket,
  EAST,
  Friend,
  Hero,
  NORTH,
  PLACE,
  Puffs,
  RedBed,
  SOUTH,
  Smoke,
  SoundRings,
  WEST,
  ease,
  faceOf,
  hop,
  jolt,
  ramp,
  room,
  timing,
  wordAt,
} from "./kit";

const BEHIND = PLACE.behindBurnt;

/** CRAFT + DUSK EXPLOSION + BUCKET SPLASH: making the bed, dragging it out, lighting it up, and saving the day. */
export const scene3 = storyScene(timing, {
  id: "scene3",
  title: "The secret bed",
  shots: [
    {
      cue: "5.decide",
      ...cam.push({ on: faceOf(room(0, 0, -0.5)), dist: 2.3, to: 1.75, yaw: -16, pitch: 4, fov: 38 }),
      zone: "room",
      look: "warm-room",
      note: "Hero jumps to his feet with a determined grin.",
      stage: (t) => (
        <Hero
          position={room(0, hop(t, 0.08, 0.25, 0.3), -0.5)}
          rotationY={0.15}
          animation="cheer"
          face="grin"
          gaze={0}
        />
      ),
    },
    {
      cue: "5.wood",
      ...cam.orbit({ on: room(0, 0.55, -1.0), dist: 3.1, yaw: 28, yawTo: -18, pitch: 20, fov: 40 }),
      zone: "room",
      look: "warm-room",
      note: "Three oak planks and three red wool blocks laid right out on the bedroom floor as Hero reaches for them.",
      stage: () => (
        <>
          <Hero position={room(-0.9, 0, -0.7)} rotationY={EAST} animation="reach" face="smile" />
          <Vox kind="planks" position={room(0.1, 0.2, -1.0)} size={[0.45, 0.4, 0.45]} />
          <Vox kind="planks" position={room(0.6, 0.2, -1.0)} size={[0.45, 0.4, 0.45]} />
          <Vox kind="planks" position={room(1.1, 0.2, -1.0)} size={[0.45, 0.4, 0.45]} />
          <Vox kind="wool" tint="#c62b26" position={room(0.1, 0.62, -1.0)} size={[0.45, 0.42, 0.45]} />
          <Vox kind="wool" tint="#c62b26" position={room(0.6, 0.62, -1.0)} size={[0.45, 0.42, 0.45]} />
          <Vox kind="wool" tint="#f0ece4" position={room(1.1, 0.62, -1.0)} size={[0.45, 0.42, 0.45]} />
        </>
      ),
    },
    {
      cue: "5.craft",
      ...cam.push({ on: room(0.3, 0.7, -1.1), dist: 2.9, to: 2.2, yaw: -26, pitch: 14, fov: 40 }),
      zone: "room",
      look: "warm-room",
      impacts: [
        { at: 0.35, amp: 0.035, dur: 0.16 },
        { at: 0.95, amp: 0.035, dur: 0.16 },
      ],
      note: "Hero hammering the red bed together behind his locked door, wood chips bursting on each strike.",
      stage: (t) => (
        <>
          <RedBed position={room(0.45, 0, -1.1)} rotationY={EAST} />
          <Hero position={room(-0.55, 0, -1.1)} rotationY={EAST} animation="push" face="brave">
            <Block position={[0, -0.25, 0.18]} size={[0.1, 0.45, 0.1]} color="#7a5330" />
            <Block position={[0, -0.42, 0.24]} size={[0.26, 0.14, 0.16]} color="#9aa4b0" />
          </Hero>
          <Bits position={room(0.3, 0.65, -1.1)} t={t - 0.35} color="#c9995a" count={10} power={2.2} />
          <Bits position={room(0.5, 0.65, -1.1)} t={t - 0.95} color="#e04238" count={10} power={2.2} />
        </>
      ),
    },
    {
      cue: "5.hum",
      ...cam.push({ on: room(0.45, 0.6, -1.1), dist: 2.2, to: 1.65, yaw: 20, pitch: 22, fov: 38 }),
      zone: "room",
      look: "warm-room",
      impacts: [{ at: 0.65, amp: 0.04, dur: 0.3 }],
      note: "Hero's hand touches the blanket and the whole red bed shudders with a low ring.",
      stage: (t) => {
        const shook = wordAt("5.hum", "shook");
        const active = t > shook - 0.1 ? 1 : 0;
        return (
          <>
            <RedBed position={room(0.45, 0, -1.1)} rotationY={EAST} shake={active * (t - shook + 0.2)} glow={active * 0.22} />
            <Hero position={room(-0.5, 0, -1.1)} rotationY={EAST} animation="reach" face={active ? "wow" : "smile"} />
            {active ? <SoundRings position={room(0.45, 0.65, -1.1)} t={t - shook + 0.1} color="#c85cff" reach={1.8} /> : null}
          </>
        );
      },
    },
    {
      cue: "5.spark",
      ...cam.orbit({ on: room(0.2, 0.8, -1.1), dist: 2.1, yaw: -22, yawTo: 12, pitch: 12, fov: 38 }),
      zone: "room",
      look: "warm-room",
      note: "Bright purple sparks burst off the white pillow and Hero yanks his hand back in surprise.",
      stage: (t) => {
        const stung = wordAt("5.spark", "stung");
        return (
          <>
            <RedBed position={room(0.45, 0, -1.1)} rotationY={EAST} shake={0.7} glow={0.25} />
            <Hero
              position={room(-0.55 - 0.3 * ease(ramp(t, stung - 0.1, stung + 0.25)), hop(t, stung - 0.1, 0.2, 0.26), -1.1)}
              rotationY={EAST}
              animation={t > stung ? "scared" : "reach"}
              face={t > stung ? "ouch" : "wow"}
            />
            <Bits position={room(0.95, 0.72, -1.1)} t={t - 0.25} color="#d45cff" count={16} power={2.8} toward={[-1, 0.6, 0]} />
          </>
        );
      },
    },
    {
      cue: "5.laugh",
      ...cam.push({ on: faceOf(room(-0.6, 0, -0.8)), dist: 1.9, to: 1.5, yaw: 14, pitch: 4, fov: 36 }),
      zone: "room",
      look: "warm-room",
      note: "Close-up: Hero shrugs and laughs it off.",
      stage: () => (
        <>
          <Hero position={room(-0.6, 0, -0.8)} rotationY={SOUTH} animation="laugh" face="laugh" gaze={0} />
          <RedBed position={room(0.45, 0, -1.1)} rotationY={EAST} />
        </>
      ),
    },
    {
      cue: "6.drag",
      ...cam.truck({ on: [-21.0, 1.0, -3.5], by: [-2.5, 0, 0], dist: 4.6, yaw: 20, pitch: 14, fov: 42 }),
      zone: "village",
      look: "overworld-sunset",
      note: "Travelling sunset shot: Hero physically pushing his red bed across the grass behind the burned house.",
      stage: (t) => {
        const k = ease(ramp(t, 0, 1.9));
        const bx = -20.5 - 3.0 * k;
        return (
          <>
            <RedBed position={[bx, 0, BEHIND[2]]} rotationY={EAST} />
            <Hero position={[bx + 1.25, 0, BEHIND[2]]} rotationY={WEST} animation="push" animDistance={3.3 * k} face="brave" />
          </>
        );
      },
    },
    {
      cue: "6.soft",
      ...cam.top({ on: BEHIND, height: 3.0, to: 2.3, spin: [0, 14], fov: 40 }),
      zone: "village",
      look: "overworld-sunset",
      note: "Odd top-down angle on the red bed looking inviting on the dark dusk grass.",
      stage: () => (
        <>
          <RedBed position={BEHIND} rotationY={EAST} />
          <Hero position={[BEHIND[0] + 1.15, 0, BEHIND[2]]} rotationY={WEST} animation="reach" face="grin" />
        </>
      ),
    },
    {
      cue: "6.chase",
      ...cam.truck({ on: [-18.5, 1.1, -3.1], by: [-3.5, 0, 0], dist: 4.4, yaw: 24, pitch: 10, fov: 42 }),
      zone: "village",
      look: "overworld-night",
      note: "Friend sprinting in full speed swinging his water bucket.",
      stage: (t) => {
        const k = ease(ramp(t, 0, 1.6));
        const fx = -17.5 - 4.5 * k;
        return (
          <>
            <Friend
              position={[fx, 0, BEHIND[2] + 0.5]}
              rotationY={WEST}
              animation="run"
              animDistance={4.8 * k}
              face="fear"
              bucket
              bucketSwing={0.5 * Math.sin(t * 14)}
            />
            <RedBed position={BEHIND} rotationY={EAST} />
          </>
        );
      },
    },
    {
      cue: "6.shout",
      ...cam.push({ on: faceOf([-21.2, 0, BEHIND[2] + 0.4]), dist: 2.1, to: 1.5, yaw: -68, pitch: 4, fov: 36 }),
      zone: "village",
      look: "overworld-night",
      note: "Tight reaction close-up on Friend screaming warning, bucket raised.",
      stage: (t) => (
        <Friend
          position={[-21.2, hop(t, 0.1, 0.25, 0.28), BEHIND[2] + 0.4]}
          rotationY={WEST}
          animation="panic"
          face="fear"
          bucket
          bucketSwing={0.6}
        />
      ),
    },
    {
      cue: "6.flop",
      ...cam.orbit({ on: BEHIND, dist: 3.4, yaw: 18, yawTo: -24, pitch: 18, fov: 40 }),
      zone: "village",
      look: "overworld-night",
      impacts: [{ at: 0.72, amp: 0.05, dur: 0.25 }],
      note: "Hero flops straight onto the red mattress; the bed dips and starts to hum.",
      stage: (t) => {
        const flopT = wordAt("6.flop", "flopped");
        const on = t >= flopT - 0.05;
        return (
          <>
            <RedBed position={BEHIND} rotationY={EAST} swell={on ? 0.15 : 0} glow={on ? 0.2 : 0} />
            {on ? (
              <Hero position={[BEHIND[0] - 0.1, 0.62, BEHIND[2]]} rotationY={EAST} animation="lie" face="grin" />
            ) : (
              <Hero position={[BEHIND[0] + 1.0, hop(t, 0.1, 0.45, flopT), BEHIND[2]]} rotationY={WEST} animation="jump" face="laugh" />
            )}
          </>
        );
      },
    },
    {
      cue: "6.glow",
      ...cam.push({ on: [BEHIND[0], 0.75, BEHIND[2]], dist: 3.4, to: 2.4, yaw: -14, pitch: 14, fov: 42 }),
      zone: "village",
      look: "overworld-night",
      impacts: [
        { at: 0.25, amp: 0.06, dur: 0.35 },
        { at: 0.95, amp: 0.08, dur: 0.4 },
      ],
      note: "The bed swells huge and glows blinding white-orange hot while Hero shoots up in terror.",
      stage: (t) => {
        const k = ease(ramp(t, 0, 1.4));
        return (
          <>
            <RedBed position={BEHIND} rotationY={EAST} swell={0.2 + 0.9 * k} glow={0.3 + 0.85 * k} shake={1.2} />
            <Hero position={[BEHIND[0] + 0.6 * k, 0.65 + 0.3 * k, BEHIND[2] + 0.8 * k]} rotationY={NORTH} animation="panic" face="fear" />
            <Bits position={[BEHIND[0], 0.9, BEHIND[2]]} t={t - 0.2} color="#ffaa33" count={20} power={3.4} />
          </>
        );
      },
    },
    {
      cue: "6.jump",
      ...cam.orbit({ on: [BEHIND[0] + 0.8, 0.9, BEHIND[2] + 0.6], dist: 4.2, yaw: 24, yawTo: -16, pitch: 12, fov: 42 }),
      zone: "village",
      look: "overworld-night",
      impacts: [{ at: 0.3, amp: 0.06, dur: 0.3 }],
      note: "Hero scrambles backwards onto the grass as fire and sparks hiss out of the swelling bed.",
      stage: (t) => {
        const k = ease(ramp(t, 0, 0.9));
        return (
          <>
            <RedBed position={BEHIND} rotationY={EAST} swell={1.1} glow={1.15} shake={1.6} />
            <Blaze position={[BEHIND[0], 0.7, BEHIND[2]]} size={0.85} height={1.4} count={8} seed={4} />
            <Hero
              position={[BEHIND[0] + 0.8 + 1.5 * k, hop(t, 0.05, 0.55, 0.45), BEHIND[2] + 0.8 + 1.0 * k]}
              rotationY={-2.4}
              animation="scared"
              face="fear"
            />
          </>
        );
      },
    },
    {
      cue: "6.splash",
      ...cam.push({ on: [BEHIND[0] + 0.2, 0.9, BEHIND[2]], dist: 4.5, to: 3.4, yaw: -28, pitch: 12, fov: 42 }),
      zone: "village",
      look: "overworld-night",
      impacts: [{ at: 0.55, amp: 0.07, dur: 0.3 }],
      note: "Friend leaps in and swings his Bucket forward, dumping a huge splash of blue water across the glowing pillow!",
      stage: (t) => {
        const dump = wordAt("6.splash", "dumped");
        const leap = ease(ramp(t, 0, dump));
        const poured = t >= dump - 0.05;
        return (
          <>
            <RedBed position={BEHIND} rotationY={EAST} swell={poured ? 0.3 : 1.1} glow={poured ? 0.15 : 1.1} shake={poured ? 0.2 : 1.5} />
            <Friend
              position={[BEHIND[0] + 2.6 - 1.4 * leap, hop(t, 0.05, 0.65, dump), BEHIND[2] + 0.4]}
              rotationY={WEST}
              animation={poured ? "push" : "jump"}
              face="brave"
              bucket
              bucketSwing={poured ? 1.35 : -0.3}
            />
            <Hero position={[BEHIND[0] + 2.4, 0, BEHIND[2] + 1.8]} rotationY={-2.4} animation="cower" face="fear" />
            {poured ? (
              <>
                <Bits position={[BEHIND[0] + 0.5, 1.05, BEHIND[2]]} t={t - dump + 0.05} color="#34a8ff" count={26} power={3.8} toward={[-1, 0.2, 0]} />
                <Puffs position={[BEHIND[0], 0.9, BEHIND[2]]} color="#eef6ff" count={10} rise={1.8} spread={0.6} size={0.22} speed={1.8} opacity={0.9} />
              </>
            ) : null}
          </>
        );
      },
    },
    {
      cue: "6.steam",
      ...cam.pan({ from: [BEHIND[0] + 2.8, 1.4, BEHIND[2] + 3.4], on: [BEHIND[0], 1.1, BEHIND[2]], onTo: [BEHIND[0], 4.2, BEHIND[2]], fov: 44 }),
      zone: "village",
      look: "overworld-night",
      note: "Camera tilts up as a towering column of white steam blasts into the dark night sky and the bed goes dark.",
      stage: (t) => (
        <>
          <RedBed position={BEHIND} rotationY={EAST} swell={0} glow={0} />
          <Smoke position={[BEHIND[0], 0.8, BEHIND[2]]} rise={3.4} spread={0.8} size={0.34} count={14} color="#dce8f5" />
          <Puffs position={[BEHIND[0], 1.2, BEHIND[2]]} color="#ffffff" count={14} rise={3.2} spread={0.75} size={0.32} speed={2.2} opacity={0.85} />
          <Friend position={[BEHIND[0] + 1.3, 0, BEHIND[2] + 0.4]} rotationY={WEST + jolt(t, 0.2, 0.15)} animation="idle" face="uneasy" bucket={false}>
            <Bucket position={[0, -0.44, 0.12]} scale={0.28} handle color="#9aa6b4" />
          </Friend>
        </>
      ),
    },
  ],
});
