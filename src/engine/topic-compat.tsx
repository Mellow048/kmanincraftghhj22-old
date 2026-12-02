import type React from 'react';
import type { Vec3 } from './math';

/** Old framework has no collision world; new topic maps register solids for
 * camera/actor clearance. Keep the call sites working without changing the
 * authored old camera behaviour. */
export const SolidBox: React.FC<{
  name: string;
  position: Vec3;
  size: Vec3;
  blocksCamera?: boolean;
}> = () => null;

export { FloatingNumber, ChatToast, Chicken } from './props-new';
export { EmberDrift } from './fx-new';
export { Water } from './blocks-new';
export * from './pixelfont';
export { CollisionWorld, useCollisionWorld } from './collision';
export * from './Hud';
