import type React from "react";
import { Block, MinecraftAvatar, Vox } from "../../engine";
import type { MinecraftAvatarProps, Timing, Vec3 } from "../../engine";
import {
  Bucket,
  KID,
  StrawHat,
  hill,
  wordClock,
} from "../../../Topics/InThisTown";
import timingJson from "./timing.json";

export {
  DEG,
  EAST,
  KID,
  NORTH,
  SOUTH,
  WEST,
  ahead,
  beside,
  chestOf,
  ease,
  faceOf,
  jolt,
  pop,
  ramp,
  ADULT,
  CHILD,
  IronGolem,
  Poppy,
  ROBE,
  Villager,
  golemHand,
  villagerChest,
  villagerFace,
  BedBox,
  Bits,
  Blaze,
  Bucket,
  FireLight,
  Lantern,
  Smoke,
  StrawHat,
  Wisps,
  Chicken,
  Dragon,
  Puffs,
  SoundRings,
  SubscribeSign,
  Bell,
  Fence,
  Hut,
  LampPost,
  Room,
  Stall,
  SteppedHill,
  Well,
} from "../../../Topics/InThisTown";

export const timing = timingJson as unknown as Timing;
export const wordAt = wordClock(timing);

/** A brisk upward hop between `at` and `at + dur`, peaking at `height`. */
export const hop = (t: number, at: number, height = 0.45, dur = 0.34): number => {
  if (t < at || t > at + dur) return 0;
  const k = (t - at) / dur;
  return 4 * height * k * (1 - k);
};

export const PLACE = {
  square: [0, 0, 2.2] as Vec3,
  fencedBed: [0, 0, 0.2] as Vec3,
  bell: [0, 0, -2.8] as Vec3,
  post: [3.2, 0, 0.5] as Vec3,
  stall: [6.8, 0, -2.5] as Vec3,
  well: [-5.2, 0, 5.2] as Vec3,
  wall: [4.8, 0, -3.5] as Vec3,
  hay: [-4.2, 0, -2.5] as Vec3,
  trough: [11.5, 0, 1.2] as Vec3,
  porch: [-9.2, 0.5, -4.1] as Vec3,
  porchFoot: [-9.2, 0, -2.3] as Vec3,
  black: [-16.5, 0, -5] as Vec3,
  burntAsh: [-16.5, 0, -1.6] as Vec3,
  behindBurnt: [-23.5, 0, -3.5] as Vec3,
  home: [9.5, 0, -5] as Vec3,
  room: [0, 0, 80] as Vec3,
  lip: [36.2, 9, 0] as Vec3,
};

export const room = (x: number, y: number, z: number): Vec3 => [
  PLACE.room[0] + x,
  PLACE.room[1] + y,
  PLACE.room[2] + z,
];

export const HILL = hill({ x: 34, layers: 9, width: 22, step: 1.2 });

type A = Partial<MinecraftAvatarProps>;

/** The teller: yellow shirt, blue pants, expressive kid face. */
export const Hero: React.FC<A> = (p) => (
  <MinecraftAvatar
    scale={KID}
    outfit="tee"
    skin="#dba47c"
    hair="#3a2415"
    colors={{ torso: "#f0b429", arms: "#f0b429", legs: "#2b4d8a" }}
    blink
    {...p}
  />
);

/** Best friend: green tunic, straw hat on head, optional real Bucket held in right hand. */
export const Friend: React.FC<A & { bucket?: boolean; bucketSwing?: number }> = ({
  bucket = true,
  bucketSwing = 0,
  position = [0, 0, 0],
  rotationY = 0,
  children,
  ...rest
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    <MinecraftAvatar
      scale={KID}
      outfit="tee"
      skin="#d9a17a"
      hair="#2c1d12"
      colors={{ torso: "#3b8a57", arms: "#3b8a57", legs: "#3e3a34" }}
      blink
      {...rest}
    >
      {bucket ? (
        <group position={[0, -0.44, 0.12]} rotation={[bucketSwing, 0, 0]}>
          <Bucket position={[0, 0, 0]} scale={0.28} handle swing={0.2 + bucketSwing * 0.4} color="#9aa6b4" />
          <Block position={[0, 0.08, 0]} size={[0.09, 0.02, 0.09]} color="#2f9bf5" />
        </group>
      ) : null}
      {children}
    </MinecraftAvatar>
    <StrawHat position={[0, 1.56 * KID, 0]} scale={0.86} />
  </group>
);

/** Iconic Minecraft red bed with optional danger swell, white-hot emissive glow, and shake. */
export const RedBed: React.FC<{
  position: Vec3;
  rotationY?: number;
  swell?: number;
  glow?: number;
  shake?: number;
}> = ({ position, rotationY = 0, swell = 0, glow = 0, shake = 0 }) => {
  const s = 1 + swell * 0.26;
  const gx = shake ? Math.sin(shake * 52) * 0.05 * shake : 0;
  const gz = shake ? Math.cos(shake * 47) * 0.05 * shake : 0;
  const blanketColor = glow > 0.55 ? "#fff4cc" : glow > 0.15 ? "#ff7a2e" : "#c62b26";
  const pillowColor = glow > 0.4 ? "#ffffff" : "#f0ece4";
  return (
    <group position={[position[0] + gx, position[1], position[2] + gz]} rotation={[0, rotationY, 0]} scale={[s, s, s]}>
      {([-0.42, 0.42] as const).map((lx) =>
        ([-0.82, 0.82] as const).map((lz) => (
          <Vox key={`${lx}_${lz}`} kind="planks" position={[lx, 0.14, lz]} size={[0.16, 0.28, 0.16]} />
        ))
      )}
      <Vox kind="planks" position={[0, 0.34, 0]} size={[1.0, 0.14, 1.88]} />
      <mesh position={[0, 0.52, 0.24]} castShadow receiveShadow>
        <boxGeometry args={[0.98, 0.24, 1.38]} />
        <meshStandardMaterial
          color={blanketColor}
          emissive={glow > 0 ? "#ff6b1a" : "#000000"}
          emissiveIntensity={glow * 0.85}
          roughness={0.8}
        />
      </mesh>
      <mesh position={[0, 0.56, -0.68]} castShadow receiveShadow>
        <boxGeometry args={[0.96, 0.28, 0.46]} />
        <meshStandardMaterial
          color={pillowColor}
          emissive={glow > 0 ? "#ffd97d" : "#000000"}
          emissiveIntensity={glow * 0.65}
          roughness={0.85}
        />
      </mesh>
      {glow > 0.05 ? (
        <pointLight position={[0, 1.1, 0]} color="#ff9d3b" intensity={glow * 7} distance={10} decay={2} />
      ) : null}
    </group>
  );
};

/** Small fence ring around the forbidden bed in the square. */
export const BedFence: React.FC<{ position: Vec3 }> = ({ position }) => (
  <group position={position}>
    {([-1.15, 1.15] as const).map((x) =>
      ([-1.45, 1.45] as const).map((z) => (
        <Vox key={`${x}_${z}`} kind="log" position={[x, 0.5, z]} size={[0.16, 1.0, 0.16]} />
      ))
    )}
    {([0.32, 0.72] as const).map((y) => (
      <group key={y}>
        <Vox kind="planks" position={[0, y, 1.45]} size={[2.3, 0.1, 0.1]} />
        <Vox kind="planks" position={[0, y, -1.45]} size={[2.3, 0.1, 0.1]} />
        <Vox kind="planks" position={[1.15, y, 0]} size={[0.1, 0.1, 2.9]} />
        <Vox kind="planks" position={[-1.15, y, 0]} size={[0.1, 0.1, 2.9]} />
      </group>
    ))}
  </group>
);
