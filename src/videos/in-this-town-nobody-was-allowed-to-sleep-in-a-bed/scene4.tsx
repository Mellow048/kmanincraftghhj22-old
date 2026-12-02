import { Block, cam, storyScene } from "../../engine";
import type { Vec3 } from "../../engine";
import {
  ADULT,
  Bucket,
  Dragon,
  EAST,
  Friend,
  HILL,
  Hero,
  NORTH,
  PLACE,
  ROBE,
  SOUTH,
  SoundRings,
  SubscribeSign,
  Villager,
  WEST,
  Wisps,
  ease,
  faceOf,
  hop,
  ramp,
  timing,
  villagerFace,
  wordAt,
} from "./kit";

const BEHIND = PLACE.behindBurnt;
const RIM: Vec3 = [35.4, 9, 0.4];
const RIM_FRIEND: Vec3 = [35.4, 9, -0.85];

/** CLIMB + THE END REVEAL + 4-ITEM LIST + ENDER DRAGON CLIFFHANGER + SUBSCRIBE. */
export const scene4 = storyScene(timing, {
  id: "scene4",
  title: "The edge of the End",
  shots: [
    {
      cue: "7.shake",
      ...cam.push({ on: faceOf([BEHIND[0] + 2.1, 0, BEHIND[2] + 1.5]), dist: 2.1, to: 1.55, yaw: 16, pitch: 8, fov: 38 }),
      zone: "village",
      look: "overworld-night",
      note: "Hero sitting on the grass shaking, staring up at Friend.",
      stage: (t) => (
        <Hero
          position={[BEHIND[0] + 2.1 + Math.sin(t * 36) * 0.02, 0, BEHIND[2] + 1.5]}
          rotationY={SOUTH}
          animation="sit"
          face="fear"
          gaze={0}
        />
      ),
    },
    {
      cue: "7.point",
      ...cam.orbit({ on: [BEHIND[0] + 1.3, 1.1, BEHIND[2] + 0.5], dist: 3.1, yaw: 20, yawTo: -25, pitch: 4, fov: 40 }),
      zone: "village",
      look: "overworld-night",
      note: "Friend points silently east, straight toward the dark hilltop.",
      stage: () => (
        <>
          <Friend position={[BEHIND[0] + 1.3, 0, BEHIND[2] + 0.5]} rotationY={EAST} animation="point" face="brave" bucket />
          <Hero position={[BEHIND[0] + 2.1, 0, BEHIND[2] + 1.5]} rotationY={EAST} animation="idle" face="uneasy" />
        </>
      ),
    },
    {
      cue: "7.climb",
      ...cam.orbit({ on: [28.2, 5.2, 0], dist: 6.4, yaw: -26, yawTo: 12, pitch: 18, fov: 44 }),
      zone: "village",
      look: "overworld-night",
      note: "Travelling shot climbing the stepped green hill right alongside Hero and Friend.",
      stage: (t) => {
        const k = ease(ramp(t, 0, 2.0));
        const fp = HILL.climb(3, 7, k, -0.6);
        const hp = HILL.climb(2, 6, k, 0.6);
        return (
          <>
            <Friend position={[fp[0], fp[1], -0.6]} rotationY={EAST} animation="run" animDistance={9 * k} face="brave" bucket />
            <Hero position={[hp[0], hp[1], 0.6]} rotationY={EAST} animation="run" animDistance={9 * k} face="uneasy" />
          </>
        );
      },
    },
    {
      cue: "7.edge",
      ...cam.push({ on: [36.0, 9.8, 0], dist: 4.8, to: 3.4, yaw: -72, pitch: 10, fov: 42 }),
      zone: "end",
      look: "void",
      note: "Over-the-shoulder from behind Hero and Friend stopping at the last wooden fence where the green grass abruptly ends.",
      stage: () => (
        <>
          <Hero position={RIM} rotationY={EAST} animation="idle" face="wow" />
          <Friend position={RIM_FRIEND} rotationY={EAST} animation="point" face="uneasy" bucket />
        </>
      ),
    },
    {
      cue: "8.delay",
      ...cam.push({ on: faceOf(RIM), dist: 2.7, to: 2.1, yaw: 72, pitch: 4, fov: 38 }),
      zone: "end",
      look: "void",
      note: "Slow push into Hero's face from the void side as his eyes go wide.",
      stage: (t) => <Hero position={[RIM[0] + 0.22 * ease(ramp(t, 0, 1.2)), RIM[1], RIM[2]]} rotationY={EAST + 0.15 * Math.sin(t * 3)} animation="leanOver" face="fear" gaze={0} />,
    },
    {
      cue: "8.void",
      ...cam.pan({ from: [36.4, 10.6, 0.4], on: [44, 8, 0], onTo: [56, -4, 0], fov: 50 }),
      zone: "end",
      look: "void",
      note: "Odd POV shot tilting straight down past the fence into black-purple End void.",
      stage: (t) => <Wisps position={[45, 2 + 0.8 * ease(ramp(t, 0, 1.4)), 0]} t={t + 0.8} count={16} reach={6} color="#cc44ff" size={0.25} opacity={0.85} />,
    },
    {
      cue: "8.pillars",
      ...cam.push({ on: [58, 9, -2], dist: 26, to: 21, yaw: -85, pitch: 6, fov: 52 }),
      zone: "end",
      look: "void",
      note: "Environment wide reveal: towering black Obsidian Pillars with glowing purple crystals rising out of pale End Stone.",
      stage: (t) => (
        <>
          <Hero position={[RIM[0] - 0.25 * ease(ramp(t, 0.2, 1.4)), RIM[1], RIM[2]]} rotationY={EAST} animation="scared" face="fear" />
          <Friend position={RIM_FRIEND} rotationY={EAST} animation="point" face="uneasy" bucket />
        </>
      ),
    },
    {
      cue: "8.slab",
      ...cam.orbit({ on: [41, 6.5, 0], dist: 22, yaw: -12, yawTo: 18, pitch: 14, fov: 52 }),
      zone: "end",
      look: "void",
      note: "Cutaway wide shot showing the exposed dirt/stone slab of their entire green village floating in the End void.",
      stage: () => (
        <>
          <Hero position={RIM} rotationY={EAST} animation="idle" face="wow" />
          <Friend position={RIM_FRIEND} rotationY={EAST} animation="idle" face="uneasy" bucket />
        </>
      ),
    },
    {
      cue: "8.list1",
      ...cam.push({ on: [-16.35, 0.35, -1.65], dist: 2.0, to: 1.55, yaw: 24, pitch: 30, fov: 38 }),
      zone: "village",
      look: "overworld-night",
      note: "Flash 1: The burned house + red pillow.",
      stage: () => null,
    },
    {
      cue: "8.list2",
      ...cam.push({ on: [24, 6.2, 0], dist: 7.5, to: 6.2, yaw: -70, pitch: -8, fov: 44 }),
      zone: "village",
      look: "overworld-sunset",
      note: "Flash 2: The purple dust over the ridge.",
      stage: (t) => <Wisps position={[24, 6.2, 0]} t={t + 0.6} count={16} reach={4.5} color="#d666ff" size={0.25} opacity={0.95} />,
    },
    {
      cue: "8.list3",
      ...cam.push({ on: [1.5, 1.0, 2.2], dist: 2.8, to: 2.2, yaw: 18, pitch: 8, fov: 38 }),
      zone: "village",
      look: "overworld-day",
      note: "Flash 3: The water bucket in Friend's hand.",
      stage: () => <Friend position={[1.5, 0, 2.2]} rotationY={-0.15} animation="reach" face="brave" bucket bucketSwing={0.2} />,
    },
    {
      cue: "8.list4",
      ...cam.push({ on: villagerFace(PLACE.porch, ADULT), dist: 1.85, to: 1.45, yaw: -10, pitch: -4, fov: 36 }),
      zone: "village",
      look: "overworld-day",
      note: "Flash 4: The elder staring.",
      stage: () => <Villager position={PLACE.porch} robe={ROBE.elder} lookAt={[-9.2, 1.3, -1.8]} />,
    },
    {
      cue: "8.reread",
      ...cam.push({ on: faceOf(RIM), dist: 2.6, to: 2.0, yaw: 64, pitch: 4, fov: 38 }),
      zone: "end",
      look: "void",
      note: "Hero close-up with the glowing Obsidian Pillars towering behind his shoulder as the truth lands.",
      stage: () => (
        <>
          <Hero position={RIM} rotationY={EAST} animation="shrug" face="wow" />
          <Friend position={RIM_FRIEND} rotationY={EAST} animation="idle" face="uneasy" bucket />
        </>
      ),
    },
    {
      cue: "9.roar",
      ...cam.push({ on: [60, 14, -4], dist: 24, to: 19, yaw: -85, pitch: -4, fov: 48 }),
      zone: "end",
      look: "void",
      impacts: [{ at: 0.25, amp: 0.09, dur: 0.5 }],
      note: "Sound rings pulse out from behind the tallest obsidian tower in the purple dark.",
      stage: (t) => (
        <>
          <SoundRings position={[62, 15, -4]} rotationY={WEST} t={t} color="#e044ff" reach={14} />
          <Hero position={RIM} rotationY={EAST} animation="scared" face="fear" />
        </>
      ),
    },
    {
      cue: "9.dragon",
      ...cam.push({ on: [56, 16, -4], dist: 13.5, to: 10.0, yaw: -78, pitch: 2, fov: 42 }),
      zone: "end",
      look: "void",
      impacts: [{ at: 0.3, amp: 0.06, dur: 0.35 }],
      note: "Two bright violet glowing eyes flare open behind the tallest obsidian tower as the Ender Dragon rises.",
      stage: (t) => {
        const rise = ease(ramp(t, 0, 1.4));
        return (
          <group position={[59, 13 + 3.5 * rise, -4]}>
            <Dragon position={[0, 0, 0]} rotationY={WEST} scale={1.45} color="#352354" belly="#7d48ba" fly mouth={0.75} />
            {/* Bright glowing violet dragon eyes */}
            <mesh position={[-3.3, 1.6, -0.45]}>
              <boxGeometry args={[0.35, 0.22, 0.32]} />
              <meshStandardMaterial color="#ff66ff" emissive="#e026ff" emissiveIntensity={3.5} />
            </mesh>
            <mesh position={[-3.3, 1.6, 0.45]}>
              <boxGeometry args={[0.35, 0.22, 0.32]} />
              <meshStandardMaterial color="#ff66ff" emissive="#e026ff" emissiveIntensity={3.5} />
            </mesh>
          </group>
        );
      },
    },
    {
      cue: "9.wings",
      ...cam.push({ on: [45, 14.5, -1.5], dist: 15.5, to: 11.5, yaw: -62, pitch: 4, fov: 48 }),
      zone: "end",
      look: "void",
      impacts: [{ at: 0.5, amp: 0.08, dur: 0.4 }],
      note: "Huge black Ender Dragon swooping straight toward the grass ridge, wings beating hard.",
      stage: (t) => {
        const k = ease(ramp(t, 0, 1.8));
        return (
          <>
            <Dragon
              position={[52 - 9 * k, 14.2 + 1.2 * Math.sin(t * 6), -2.5 + 2.0 * k]}
              rotationY={WEST}
              scale={1.65}
              color="#171222"
              belly="#3a2054"
              fly
              mouth={0.9}
            />
            <Hero position={RIM} rotationY={EAST} animation="panic" face="fear" />
            <Friend position={RIM_FRIEND} rotationY={EAST} animation="scared" face="brave" bucket />
          </>
        );
      },
    },
    {
      cue: "9.bucket",
      ...cam.push({ on: [35.4, 10.0, -0.2], dist: 3.1, to: 2.35, yaw: 78, pitch: 6, fov: 38 }),
      zone: "end",
      look: "void",
      note: "Friend shoves a second real metal water bucket directly into Hero's hands on the rim.",
      stage: (t) => {
        const hand = wordAt("9.bucket", "hands");
        const got = t >= hand - 0.1;
        return (
          <>
            <Friend
              position={RIM_FRIEND}
              rotationY={SOUTH}
              animation="reach"
              face="brave"
              bucket
            />
            <Hero
              position={[RIM[0], RIM[1] + hop(t, hand - 0.1, 0.15, 0.25), RIM[2]]}
              rotationY={NORTH}
              animation={got ? "cheer" : "reach"}
              face="brave"
            >
              {got ? (
                <group position={[0, -0.44, 0.12]}>
                  <Bucket position={[0, 0, 0]} scale={0.28} handle color="#9aa6b4" />
                  <Block position={[0, 0.08, 0]} size={[0.09, 0.02, 0.09]} color="#2f9bf5" />
                </group>
              ) : null}
            </Hero>
          </>
        );
      },
    },
    {
      cue: "9.sub",
      ...cam.push({ on: [35.4, 10.15, -0.1], dist: 3.9, to: 3.3, yaw: 90, pitch: 2, fov: 40 }),
      zone: "end",
      look: "void",
      note: "Final CTA: Hero holding his water bucket and Friend holding up the red SUBSCRIBE sign straight to camera, Ender Dragon looming behind.",
      stage: () => (
        <>
          <Hero position={RIM} rotationY={EAST} animation="idle" face="brave" gaze={0}>
            <group position={[0, -0.44, 0.12]}>
              <Bucket position={[0, 0, 0]} scale={0.28} handle color="#9aa6b4" />
              <Block position={[0, 0.08, 0]} size={[0.09, 0.02, 0.09]} color="#2f9bf5" />
            </group>
          </Hero>
          <Friend position={RIM_FRIEND} rotationY={EAST} animation="wave" face="grin" bucket={false} />
          <SubscribeSign position={[36.05, 10.62, -0.1]} rotationY={EAST} scale={0.56} tilt={0.02} />
          <Dragon position={[50, 14.5, -2]} rotationY={WEST} scale={1.35} color="#352354" belly="#7d48ba" fly mouth={0.8} />
        </>
      ),
    },
  ],
});
