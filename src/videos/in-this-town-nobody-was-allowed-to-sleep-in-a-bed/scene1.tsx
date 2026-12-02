import { cam, storyScene } from "../../engine";
import type { Vec3 } from "../../engine";
import {
  ADULT,
  Chicken,
  EAST,
  Hero,
  IronGolem,
  NORTH,
  PLACE,
  ROBE,
  SOUTH,
  Villager,
  WEST,
  ease,
  faceOf,
  hop,
  jolt,
  pop,
  ramp,
  timing,
  villagerFace,
  wordAt,
} from "./kit";

const LENS: Vec3 = [0, 1.6, 7.0];

/** HOOK + TOUR: forbidden red bed in the square, then how everyone sleeps without beds. */
export const scene1 = storyScene(timing, {
  id: "scene1",
  title: "Nobody slept in a bed",
  shots: [
    {
      cue: "1.bed",
      ...cam.push({ on: [0, 1.15, 0.8], dist: 5.4, to: 4.3, yaw: 12, pitch: 8, fov: 42 }),
      zone: "village",
      look: "overworld-day",
      note: "Frame 15 premise: boy in yellow waving in front of the fenced red bed while villagers pop up behind looking nervous.",
      stage: (t) => (
        <>
          <Hero position={[0, hop(t, 0.05, 0.22, 0.32), 2.1]} animation="wave" face="grin" gaze={0} />
          <Villager position={[-1.9, 0, -0.4]} robe={ROBE.brown} scale={ADULT * pop(t, 0.2)} lookAt={LENS} phase={0.4} />
          <Villager position={[1.95, 0, -0.3]} robe={ROBE.red} scale={ADULT * pop(t, 0.4)} lookAt={LENS} phase={1.7} />
          <Villager position={[-2.4, 0, 1.2]} robe={ROBE.blue} scale={ADULT * pop(t, 0.6)} lookAt={LENS} phase={2.5} />
          <Villager position={[2.3, 0, 1.3]} robe={ROBE.farmer} scale={ADULT * pop(t, 0.8)} lookAt={LENS} phase={3.2} />
        </>
      ),
    },
    {
      cue: "1.square",
      ...cam.top({ on: PLACE.fencedBed, height: 5.4, to: 4.2, spin: [0, 18], fov: 44 }),
      zone: "village",
      look: "overworld-day",
      note: "Odd angle (top-down): the single red bed boxed inside oak fences in the middle of the square.",
      stage: () => (
        <>
          <Hero position={[0, 0, 2.2]} rotationY={NORTH} animation="point" face="wow" />
        </>
      ),
    },
    {
      cue: "1.panic",
      ...cam.truck({ on: [-2.0, 1.25, 1.2], by: [3.4, 0, 0], dist: 5.2, yaw: 14, pitch: 7, fov: 42 }),
      zone: "village",
      look: "overworld-day",
      impacts: [{ at: 0.75, amp: 0.04, dur: 0.25 }],
      note: "Travelling shot: hero steps toward the fence; on 'jumped' four villagers all hop backwards at once.",
      stage: (t) => {
        const jump = wordAt("1.panic", "jumped");
        const step = ease(ramp(t, 0.05, jump));
        const flee = (at: number) => ease(ramp(t, at, at + 0.34));
        return (
          <>
            <Hero position={[-1.8 + 0.75 * step, 0, 1.7]} rotationY={EAST} animation={t < jump ? "walk" : "shrug"} animDistance={0.75 * step} face="smile" />
            <Villager position={[1.5 + 1.4 * flee(jump - 0.08), hop(t, jump - 0.08, 0.55, 0.34), 0.5]} rotationY={WEST} robe={ROBE.red} />
            <Villager position={[1.8 + 1.5 * flee(jump), hop(t, jump, 0.6, 0.34), 1.9]} rotationY={WEST} robe={ROBE.blue} phase={1.2} />
            <Villager position={[-1.9 - 1.3 * flee(jump + 0.05), hop(t, jump + 0.05, 0.5, 0.34), -0.6]} rotationY={EAST} robe={ROBE.smith} phase={2.4} />
            <Villager position={[0.4 + 1.2 * flee(jump + 0.08), hop(t, jump + 0.08, 0.45, 0.34), -1.7]} rotationY={SOUTH} robe={ROBE.white} phase={3.1} />
          </>
        );
      },
    },
    {
      cue: "1.nobody",
      ...cam.push({ on: faceOf([0, 0, 2.2]), dist: 2.0, to: 1.55, yaw: -10, pitch: 3, fov: 36 }),
      zone: "village",
      look: "overworld-day",
      note: "Close-up on teller shrugging, fenced bed visible over his shoulder.",
      stage: () => <Hero position={[0, 0, 2.2]} animation="shrug" face="uneasy" gaze={0} />,
    },
    {
      cue: "2.dad",
      ...cam.orbit({ on: [4.8, 1.1, -3.5], dist: 3.4, yaw: -22, yawTo: 18, pitch: 5, fov: 40 }),
      zone: "village",
      look: "overworld-day",
      note: "Dad sleeping straight upright leaning against the brick wall, head nodding down.",
      stage: (t) => (
        <>
          <group position={[4.8, 0, -3.65]} rotation={[0.04 * Math.sin(t * 2.5), 0, 0]}>
            <Villager position={[0, 0, 0]} robe={ROBE.smith} phase={0.2} />
          </group>
          <Hero position={[3.6, 0, -2.5]} rotationY={0.7} animation="point" face="grin" />
        </>
      ),
    },
    {
      cue: "2.mum",
      ...cam.push({ on: [-4.15, 1.15, -2.5], dist: 3.6, to: 2.8, yaw: 24, pitch: 18, fov: 40 }),
      zone: "village",
      look: "overworld-day",
      note: "Mum curled horizontally asleep on top of two hay bales.",
      stage: (t) => (
        <>
          <group position={[-4.15, 1.18 + 0.03 * Math.sin(t * 3), -2.5]} rotation={[0, 0.1, Math.PI / 2]}>
            <Villager position={[0, -0.75, 0]} robe={ROBE.farmer} phase={1.1} />
          </group>
          <Hero position={[-2.9, 0, -1.6]} rotationY={-0.8} animation="lookAround" face="smile" />
        </>
      ),
    },
    {
      cue: "2.trough",
      ...cam.push({ on: [11.5, 0.85, 1.2], dist: 3.2, to: 2.4, yaw: -32, pitch: 16, fov: 38 }),
      zone: "village",
      look: "overworld-day",
      note: "Physical gag: neighbour lying inside the cobble trough with a Chicken perched right on his head.",
      stage: (t) => {
        const ch = wordAt("2.trough", "chicken");
        return (
          <>
            <group position={[11.5, 0.66, 1.2]} rotation={[Math.PI / 2, 0, 0]}>
              <Villager position={[0, -0.78, 0]} robe={ROBE.white} phase={2.1} />
            </group>
            <Chicken position={[11.5, 0.92 + hop(t, ch - 0.05, 0.25, 0.28), 0.55]} rotationY={-0.4 + jolt(t, ch, 0.35)} scale={0.95} phase={t * 2} />
          </>
        );
      },
    },
    {
      cue: "2.golem",
      ...cam.push({ on: [3.2, 2.0, 0.5], dist: 5.5, to: 4.6, yaw: -16, pitch: -8, fov: 42 }),
      zone: "village",
      look: "overworld-night",
      note: "Low-angle worm's-eye shot of the giant Iron Golem standing rigid all night.",
      stage: () => <IronGolem position={PLACE.post} rotationY={-0.25} />,
    },
    {
      cue: "2.life",
      ...cam.orbit({ on: [0, 1.15, 2.5], dist: 3.2, yaw: 15, yawTo: -15, pitch: 6, fov: 40 }),
      zone: "village",
      look: "overworld-day",
      note: "Hero stretching his sore back in the sunny square, wide village behind him.",
      stage: (t) => {
        const hurt = wordAt("2.life", "hurt");
        return (
          <>
            <Hero
              position={[0, 0, 2.5]}
              rotationY={0.1 * Math.sin(t * 3)}
              animation={t > hurt ? "cower" : "idle"}
              face={t > hurt ? "ouch" : "smile"}
              gaze={0}
            />
            <Villager position={[-3.2, 0, -1.0]} robe={ROBE.brown} lookAt={villagerFace([0, 0, 2.5])} phase={0.5} />
            <Villager position={[3.1, 0, -0.8]} robe={ROBE.blue} phase={1.9} />
          </>
        );
      },
    },
  ],
});
