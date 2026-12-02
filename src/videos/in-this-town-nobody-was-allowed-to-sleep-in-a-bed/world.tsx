import type React from "react";
import { Block, Clouds, Dust, Glow, GodRay, LightPool, Torch, Tree, Vox, Zone, useActiveShot } from "../../engine";
import {
  Bell,
  BedFence,
  Fence,
  HILL,
  Hut,
  LampPost,
  PLACE,
  RedBed,
  Room,
  Stall,
  SteppedHill,
  Well,
  Wisps,
  room,
} from "./kit";

const VillageTerrain: React.FC = () => (
  <>
    <Vox kind="grass" position={[8, -0.5, 0]} size={[95, 1, 90]} />
    <SteppedHill x={HILL.x} layers={HILL.layers} width={HILL.width} length={66} step={HILL.step} />
    {(
      [
        [25, 2, -13, 3.8],
        [28, 4, 12, 3.5],
        [26, 2, 16, 4.0],
        [-32, 0, -16, 4.5],
        [-14, 0, -14, 4.2],
        [4, 0, -15, 4.4],
        [15, 0, -13, 4.0],
        [-22, 0, 14, 4.2],
        [6, 0, 16, 4.4],
        [19, 0, 13, 3.9],
      ] as Array<[number, number, number, number]>
    ).map(([x, y, z, h], i) => (
      <Tree key={i} position={[x, y, z]} height={h} leaf={i % 2 ? "#3f7f2d" : "#4a8c33"} />
    ))}
    {[-1, 1].map((s) => (
      <group key={s}>
        <Vox kind="grass" tint="#569438" position={[4, 1.5, s * 34]} size={[95, 3, 12]} />
        <Vox kind="grass" tint="#4d8633" position={[4, 4.5, s * 38]} size={[95, 3, 8]} />
      </group>
    ))}
    <Clouds y={42} center={[4, 0, 0]} opacity={0.88} />
  </>
);

const VillageProps: React.FC<{ night: boolean }> = ({ night }) => (
  <>
    <Vox kind="path" position={[0, 0.02, 2.2]} size={[52, 0.06, 4.4]} />
    <Vox kind="path" position={[0, 0.021, 1.4]} size={[12, 0.06, 11]} />
    <Vox kind="path" position={[-9.2, 0.021, -2.5]} size={[2.8, 0.06, 4.4]} />

    <Hut at={PLACE.black} w={6.6} d={5.6} h={3.6} windows={[-1.8, 1.8]} burnt />
    <Block position={[-16.5, 0.02, -2.8]} size={[8.4, 0.04, 4.2]} color="#262420" castShadow={false} />
    <Vox kind="cobble" tint="#2c2a2a" position={[-15.8, 0.25, -1.7]} size={[1.1, 0.5, 0.9]} />
    <Vox kind="planks" tint="#3b2618" position={[-16.9, 0.14, -1.5]} rotationY={0.35} size={[1.2, 0.16, 0.35]} />
    <Block position={[-16.4, 0.24, -1.6]} rotation={[0.18, 0.4, -0.1]} size={[0.56, 0.22, 0.44]} color="#c62b26" />
    <Block position={[-16.15, 0.28, -1.78]} rotation={[0.18, 0.4, -0.1]} size={[0.28, 0.18, 0.24]} color="#ece6dc" />

    <Hut at={[-9.2, 0, -5]} w={5.8} d={5.6} h={3.6} wall="cobble" roof="#5a4a6a" windows={[-1.8, 1.8]} />
    <Vox kind="cobble" position={[-9.2, 0.25, -4.1]} size={[2.8, 0.5, 1.6]} />
    <Vox kind="stone" position={[-9.2, 0.12, -3.1]} size={[1.6, 0.24, 0.5]} />

    <Hut at={[0, 0, -7.2]} w={8.6} d={6.6} h={4.4} roof="#8a3b2a" windows={[-2.6, 2.6]} />
    <Hut at={PLACE.home} w={6.4} d={5.8} h={3.6} tint="#caa268" roof="#3f6b3a" door={-1.2} windows={[1.4]} />
    <Hut at={[18.5, 0, -5]} w={6} d={5.6} h={3.5} tint="#d8c49a" roof="#3d5f9a" door={1.1} windows={[-1.5]} />

    <Hut at={[-12, 0, 10.5]} w={6.6} d={5.8} h={3.6} tint="#d8c49a" roof="#8a3b2a" windows={[-1.7, 1.7]} turn={Math.PI} />
    <Hut at={[2, 0, 11.8]} w={6} d={5.8} h={3.5} wall="cobble" roof="#3d5f9a" windows={[1.4]} door={-1.2} turn={Math.PI} />
    <Hut at={[14.5, 0, 10.5]} w={6.2} d={5.8} h={3.6} tint="#caa268" roof="#5a4a6a" windows={[-1.5]} door={1.2} turn={Math.PI} />

    <RedBed position={PLACE.fencedBed} />
    <BedFence position={PLACE.fencedBed} />

    <Bell position={PLACE.bell} />
    <Well position={PLACE.well} />
    <Stall position={PLACE.stall} />

    <Vox kind="bricks" position={[4.8, 1.2, -4.1]} size={[2.4, 2.4, 0.5]} />
    <Vox kind="hay" position={[-4.6, 0.45, -2.5]} size={[0.9, 0.9, 0.9]} />
    <Vox kind="hay" position={[-3.7, 0.45, -2.5]} size={[0.9, 0.9, 0.9]} />
    <Vox kind="cobble" position={[11.5, 0.22, 1.2]} size={[1.3, 0.44, 2.1]} />
    <Block position={[11.5, 0.45, 1.2]} size={[0.95, 0.04, 1.75]} color="#4f5459" />

    <LampPost position={[-5.4, 0, -3.5]} seed={2} />
    <LampPost position={[5.2, 0, 6.2]} seed={3} />
    <LampPost position={[14.5, 0, -3.4]} seed={4} />
    <LampPost position={[-13.5, 0, 4.2]} seed={5} />
    <LampPost position={[-21.2, 0, -6.2]} seed={6} />

    {[-7.2, -2.4, 3.6, 12.8, 16.5].map((x, i) => (
      <group key={x} position={[x, 0, -0.8 + (i % 2) * 0.25]}>
        <Vox kind="leaves" position={[0, 0.14, 0]} size={[1.0, 0.28, 0.45]} />
        <Block position={[-0.26, 0.32, 0.04]} size={[0.13, 0.13, 0.13]} color={i % 2 ? "#e8433a" : "#f2d23a"} />
        <Block position={[0.24, 0.32, -0.04]} size={[0.13, 0.13, 0.13]} color={i % 3 ? "#f2f2f2" : "#e85a9a"} />
      </group>
    ))}

    {!night ? (
      <>
        <GodRay position={[-2, 6.5, -2]} rotation={[0, 0, 0.48]} width={5} height={12} color="#fff0c8" opacity={0.06} />
        <LightPool position={[0, 0.07, 1.4]} width={11} depth={9} color="#fff2c8" opacity={0.14} />
        <Glow position={[0, 2.2, -2.8]} size={1.5} color="#ffe08a" opacity={0.32} />
        <Dust position={[0, 2.2, 1]} area={[28, 4, 14]} count={65} size={0.045} color="#fff7d8" opacity={0.55} seed={3} speed={0.2} />
      </>
    ) : (
      <>
        <Dust position={[14, 5.5, 0]} area={[24, 8, 20]} count={55} size={0.08} color="#c55cff" opacity={0.85} seed={9} speed={0.35} />
        <pointLight position={[-23.5, 5.2, -1.0]} color="#9ec2ff" intensity={12} distance={20} decay={2} />
        <pointLight position={[-21.5, 3.5, -5.5]} color="#ffba66" intensity={9} distance={16} decay={2} />
      </>
    )}
  </>
);

const HeroRoom: React.FC = () => (
  <group>
    <Room at={PLACE.room} night />
    <Torch position={room(-2.4, 0, -2.4)} light={3.0} seed={7} />
    <Vox kind="planks" position={room(1.4, 0.45, -1.6)} size={[1.4, 0.9, 0.8]} />
    <Vox kind="wool" tint="#c62b26" position={room(-1.5, 0.25, -1.9)} size={[0.5, 0.5, 0.5]} />
    <Vox kind="planks" position={room(-1.5, 0.2, -1.2)} size={[0.6, 0.4, 0.4]} />
  </group>
);

const OBSIDIAN_TOWERS: Array<[number, number, number, number]> = [
  [54, -4, -10, 18],
  [60, -5, 4, 24],
  [52, -3, 13, 16],
  [68, -6, -4, 28],
  [64, -5, -18, 21],
];

const EndRevealWorld: React.FC = () => (
  <group>
    <SteppedHill x={HILL.x} layers={HILL.layers} width={HILL.width} length={50} step={HILL.step} />
    <Vox kind="dirt" position={[36.4, 5.5, 0]} size={[1.2, 7.0, 44]} />
    <Vox kind="stone" position={[36.2, 0.8, 0]} size={[1.4, 2.4, 42]} />
    <Fence from={[36.2, 9, -12]} to={[36.2, 9, 12]} height={1.0} gap={2.2} />
    <pointLight position={[35.0, 11.4, 0.5]} color="#d8c8ff" intensity={10} distance={14} decay={2} />
    <pointLight position={[36.0, 10.6, 2.2]} color="#ffd4a8" intensity={7} distance={12} decay={2} />
    <pointLight position={[48, 22, 6]} color="#c47aff" intensity={95} distance={70} decay={1.5} />
    <pointLight position={[54, 16, -12]} color="#a055ff" intensity={80} distance={65} decay={1.5} />
    <pointLight position={[58, 6, 4]} color="#e6d99c" intensity={45} distance={50} decay={1.6} />

    <Vox kind="sand" tint="#e2dca0" position={[58, -5.5, -2]} size={[28, 3.5, 34]} />
    <Vox kind="sand" tint="#d6cf92" position={[48, -8.5, 16]} size={[12, 2.5, 12]} />
    <Vox kind="sand" tint="#d6cf92" position={[50, -7.5, -18]} size={[11, 2.5, 11]} />

    {OBSIDIAN_TOWERS.map(([x, y, z, h], i) => (
      <group key={i} position={[x, y, z]}>
        <Block position={[0, h / 2, 0]} size={[3.6, h, 3.6]} color="#2d1f47" />
        <Block position={[0, h + 0.3, 0]} size={[1.4, 0.5, 1.4]} color="#442f69" />
        <mesh position={[0, h + 1.4, 0]} rotation={[0.5, i * 0.7, 0.4]}>
          <boxGeometry args={[1.1, 1.1, 1.1]} />
          <meshStandardMaterial color="#f066ff" emissive="#d926ff" emissiveIntensity={2.2} />
        </mesh>
        <pointLight position={[0, h + 2.0, 0]} color="#d946ff" intensity={26} distance={32} decay={2} />
      </group>
    ))}

    <Dust position={[46, 8, 0]} area={[26, 16, 28]} count={110} size={0.11} color="#d45cff" opacity={0.9} seed={19} speed={0.45} />
    <Wisps position={[52, 4, 0]} t={1.2} count={14} reach={8} color="#b93aff" size={0.28} opacity={0.75} />
  </group>
);

export const World: React.FC = () => {
  const active = useActiveShot();
  const look = active?.shot.look ?? "overworld-day";
  const isNight = look === "lantern-night" || look === "overworld-night" || look === "overworld-sunset";
  return (
    <>
      <Zone name="village">
        <VillageTerrain />
        <VillageProps night={isNight} />
      </Zone>
      <Zone name="room">
        <HeroRoom />
      </Zone>
      <Zone name="end">
        <EndRevealWorld />
      </Zone>
    </>
  );
};
