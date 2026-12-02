import { cam, storyScene } from "../../engine";
import {
  ADULT,
  EAST,
  Friend,
  Hero,
  NORTH,
  PLACE,
  ROBE,
  SOUTH,
  Villager,
  WEST,
  Wisps,
  ease,
  faceOf,
  hop,
  ramp,
  room,
  timing,
  villagerFace,
  wordAt,
} from "./kit";

/** CLUES + FRIEND: burned house, red pillow, purple sparks, elder's warning, and the bucket friend. */
export const scene2 = storyScene(timing, {
  id: "scene2",
  title: "The clues and the bucket",
  shots: [
    {
      cue: "3.burnt",
      ...cam.push({ on: [-16.5, 1.8, -3.5], dist: 8.4, to: 6.8, yaw: 14, pitch: 8, fov: 44 }),
      zone: "village",
      look: "overworld-day",
      note: "Environment shot: the burned black house at the edge of town, hero small in front of it.",
      stage: (t) => <Hero position={[-15.2, 0, -0.6 - 0.5 * ease(ramp(t, 0, 1.4))]} rotationY={NORTH + 0.25} animation="walk" animDistance={0.5 * ease(ramp(t, 0, 1.4))} face="uneasy" />,
    },
    {
      cue: "3.pillow",
      ...cam.push({ on: [-16.35, 0.3, -1.65], dist: 2.3, to: 1.55, yaw: 28, pitch: 32, fov: 38 }),
      zone: "village",
      look: "overworld-day",
      note: "Odd angle close-up low to the ash: the corner of a red blanket and white pillow sticking out of scorched rubble.",
      stage: (t) => <Hero position={[-15.4, 0, -0.9]} rotationY={-2.3 + 0.25 * ease(ramp(t, 0.2, 1.2))} animation="crouch" face="wow" />,
    },
    {
      cue: "3.dust",
      ...cam.pan({ from: [8, 2.2, 1.0], on: [22, 4.5, 0], onTo: [28, 7.5, -2], fov: 44 }),
      zone: "village",
      look: "overworld-sunset",
      note: "Panning up toward the green ridge at dusk as bright purple End sparks drift down over the hilltop.",
      stage: (t) => (
        <>
          <Wisps position={[22, 5.2, -1]} t={t + 0.5} count={14} reach={4.5} color="#cc55ff" size={0.22} opacity={0.9} />
          <Wisps position={[26, 7.0, 1.5]} t={t + 1.1} count={12} reach={4.0} color="#e285ff" size={0.18} opacity={0.85} />
          <Hero position={[12.5, 0, 1.4]} rotationY={EAST} animation="lookAround" face="wow" />
        </>
      ),
    },
    {
      cue: "3.elder",
      ...cam.push({ on: [-9.2, 1.55, -3.4], dist: 4.5, to: 3.7, yaw: 34, pitch: 8, fov: 40 }),
      zone: "village",
      look: "overworld-day",
      note: "Hero at the foot of the raised porch asking the oldest villager above him (stacked by height).",
      stage: () => (
        <>
          <Villager position={PLACE.porch} robe={ROBE.elder} lookAt={faceOf(PLACE.porchFoot)} />
          <Hero position={PLACE.porchFoot} rotationY={NORTH} animation="talk" face="uneasy" />
        </>
      ),
    },
    {
      cue: "3.warn",
      ...cam.push({ on: villagerFace(PLACE.porch, ADULT), dist: 2.0, to: 1.45, yaw: -8, pitch: -4, fov: 36 }),
      zone: "village",
      look: "overworld-day",
      note: "Tight low-angle close-up on the elder's face delivering the rule with zero reason.",
      stage: (t) => <Villager position={PLACE.porch} robe={ROBE.elder} lookAt={[-9.2, 1.25 - 0.15 * Math.sin(t * 4), -1.8]} />,
    },
    {
      cue: "3.walk",
      ...cam.orbit({ on: [-9.2, 1.3, -4.1], dist: 4.2, yaw: -12, yawTo: 22, pitch: 6, fov: 40 }),
      zone: "village",
      look: "overworld-day",
      note: "Elder turns and walks back into her door while hero stands stunned below.",
      stage: (t) => {
        const go = ease(ramp(t, 0.1, 0.9));
        return (
          <>
            <Villager position={[-9.2, 0.5, -4.1 - 1.1 * go]} rotationY={NORTH} robe={ROBE.elder} />
            <Hero position={PLACE.porchFoot} rotationY={NORTH} animation="idle" face="frown" />
          </>
        );
      },
    },
    {
      cue: "4.friend",
      ...cam.push({ on: [1.5, 1.1, 2.2], dist: 3.1, to: 2.35, yaw: 14, pitch: 4, fov: 38 }),
      zone: "village",
      look: "overworld-day",
      note: "Best friend in straw hat holding his real metal water bucket in his right hand.",
      stage: (t) => (
        <Friend
          position={[1.5, hop(t, 0.2, 0.18, 0.3), 2.2]}
          rotationY={-0.15}
          animation="wave"
          face="grin"
          bucket
          bucketSwing={0.2 * Math.sin(t * 5)}
        />
      ),
    },
    {
      cue: "4.lunch",
      ...cam.orbit({ on: [1.0, 1.05, 3.2], dist: 4.4, yaw: 18, yawTo: -18, pitch: 8, fov: 42 }),
      zone: "village",
      look: "overworld-day",
      note: "Travelling shot following Friend walking along the street past the square, still swinging his water bucket.",
      stage: (t) => {
        const k = ease(ramp(t, 0, 1.8));
        const x = 2.4 - 2.8 * k;
        return (
          <>
            <Friend
              position={[x - 0.45, 0, 3.2]}
              rotationY={WEST}
              animation="walk"
              animDistance={6.0 * k}
              face="smile"
              bucket
              bucketSwing={0.35 * Math.sin(t * 7)}
            />
            <Hero position={[x + 0.65, 0, 3.2]} rotationY={WEST} animation="walk" animDistance={6.0 * k} face="uneasy" />
          </>
        );
      },
    },
    {
      cue: "4.why",
      ...cam.push({ on: [-4.2, 1.15, 4.4], dist: 3.4, to: 2.8, yaw: -45, pitch: 5, fov: 38 }),
      zone: "village",
      look: "overworld-day",
      note: "Profile two-shot by the well: Hero points straight at Friend's bucket.",
      stage: () => (
        <>
          <Hero position={[-4.9, 0, 4.4]} rotationY={EAST} animation="point" face="uneasy" />
          <Friend position={[-3.5, 0, 4.4]} rotationY={WEST} animation="idle" face="calm" bucket />
        </>
      ),
    },
    {
      cue: "4.case",
      ...cam.orbit({ on: [-3.5, 1.2, 4.4], dist: 2.3, yaw: 20, yawTo: -35, pitch: 4, fov: 36 }),
      zone: "village",
      look: "overworld-day",
      note: "Friend turns his head sharply east toward the distant hill on 'hill'.",
      stage: (t) => {
        const hillT = wordAt("4.case", "hill");
        const turn = ease(ramp(t, hillT - 0.15, hillT + 0.25));
        return <Friend position={[-3.5, 0, 4.4]} rotationY={WEST + turn * Math.PI} animation="talk" face="uneasy" bucket />;
      },
    },
    {
      cue: "4.itch",
      ...cam.top({ on: room(0, 0.25, -0.5), height: 3.4, to: 2.8, spin: [0, 12], fov: 44 }),
      zone: "room",
      look: "warm-room",
      note: "Top-down odd angle: Hero lying awake on bare wooden floor planks, tossing and turning.",
      stage: (t) => (
        <Hero
          position={room(0, 0.22, -0.5)}
          rotationY={0.15 * Math.sin(t * 4)}
          animation="lie"
          face="frown"
        />
      ),
    },
    {
      cue: "4.question",
      ...cam.push({ on: faceOf(room(0, 0, -0.2)), dist: 1.9, to: 1.45, yaw: 10, pitch: 4, fov: 36 }),
      zone: "room",
      look: "warm-room",
      note: "Hero sitting up in warm torchlight, asking the planted question directly near lens.",
      stage: () => <Hero position={room(0, 0, -0.2)} rotationY={SOUTH} animation="talk" face="brave" gaze={0} />,
    },
  ],
});
