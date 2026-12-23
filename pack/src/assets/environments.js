import * as THREE from 'three';
import { PALETTE, makeMat, bevelMesh } from '../core/geometry.js';

/**
 * Helper to create a cutaway L-shaped room (floor + back-left & back-right walls)
 */
function buildRoomShell(w, d, h, floorMat, wallMat) {
  const room = new THREE.Group();
  const floor = bevelMesh(w, 0.24, d, floorMat, [0, -0.12, 0], 0.03);
  const backWall = bevelMesh(w, h, 0.22, wallMat, [0, h / 2, -d / 2 + 0.11], 0.03);
  const leftWall = bevelMesh(0.22, h, d, wallMat, [-w / 2 + 0.11, h / 2, 0], 0.03);
  room.add(floor, backWall, leftWall);
  return room;
}

/**
 * Tier 1: Garage Office Space (concrete, roll-up door, exposed beam, bare vibe)
 */
export function createGarageOffice() {
  const group = buildRoomShell(
    8, 7, 3.2,
    makeMat(PALETTE.concreteFloor, { roughness: 0.92 }),
    makeMat(PALETTE.concreteWall, { roughness: 0.95 })
  );
  group.name = 'Environment_GarageOffice';

  // Corrugated roll-up door panel on left wall
  const doorMat = makeMat(0x475569, { metalness: 0.35 });
  for (let i = 0; i < 6; i++) {
    group.add(bevelMesh(0.08, 0.34, 3.2, doorMat, [-3.76, 0.25 + i * 0.38, 0.4], 0.01));
  }
  // Exposed timber ceiling beam
  group.add(bevelMesh(7.8, 0.22, 0.22, makeMat(PALETTE.woodDark), [0, 3.05, -2.1], 0.02));
  // Bare utility shelving strip on back wall
  group.add(bevelMesh(2.4, 0.08, 0.45, makeMat(PALETTE.woodWarm), [1.8, 1.8, -3.15], 0.01));
  return group;
}

/**
 * Tier 2: Basic Small Office (carpet, cream drywall, baseboards, window frame)
 */
export function createBasicOffice() {
  const group = buildRoomShell(
    10, 8, 3.4,
    makeMat(PALETTE.carpetBlue, { roughness: 0.95 }),
    makeMat(PALETTE.drywallCream, { roughness: 0.85 })
  );
  group.name = 'Environment_BasicOffice';

  // Baseboards
  const trimMat = makeMat(0x334155);
  group.add(bevelMesh(9.8, 0.16, 0.06, trimMat, [0, 0.08, -3.76], 0.008));
  group.add(bevelMesh(0.06, 0.16, 7.8, trimMat, [-4.76, 0.08, 0], 0.008));

  // Window frame on back wall
  const glass = makeMat(PALETTE.glassTint, { transparent: true, opacity: 0.45 });
  group.add(bevelMesh(2.6, 1.4, 0.08, glass, [1.8, 1.9, -3.76], 0.01));
  group.add(bevelMesh(2.8, 0.12, 0.14, makeMat(0xf8fafc), [1.8, 1.18, -3.74], 0.01));
  group.add(bevelMesh(0.10, 1.4, 0.12, makeMat(0xf8fafc), [1.8, 1.9, -3.74], 0.01));
  return group;
}

/**
 * Tier 3: Fancy Startup Office (oak floor, wood-slat accent wall, glass partition)
 */
export function createFancyOffice() {
  const group = buildRoomShell(
    12, 9.5, 3.8,
    makeMat(PALETTE.woodWarm, { roughness: 0.65 }),
    makeMat(0xdbe2ea, { roughness: 0.8 })
  );
  group.name = 'Environment_FancyOffice';

  // Acoustic wood slat accent wall section
  const slatMat = makeMat(PALETTE.woodDark);
  for (let i = 0; i < 10; i++) {
    group.add(bevelMesh(0.12, 3.4, 0.09, slatMat, [-3.8 + i * 0.28, 1.75, -4.52], 0.01));
  }

  // Interior glass partition dividing desks from server wing
  const glassMat = makeMat(PALETTE.glassTint, { transparent: true, opacity: 0.26, roughness: 0.15 });
  const frameMat = makeMat(PALETTE.metalDark);
  group.add(bevelMesh(0.06, 3.2, 5.2, glassMat, [1.6, 1.6, -2.0], 0.008));
  group.add(bevelMesh(0.12, 3.25, 0.12, frameMat, [1.6, 1.62, 0.6], 0.01));
  group.add(bevelMesh(0.12, 3.25, 0.12, frameMat, [1.6, 1.62, -2.0], 0.01));
  group.add(bevelMesh(0.12, 0.12, 5.3, frameMat, [1.6, 3.2, -2.0], 0.01));
  return group;
}

/**
 * Tier 4: Frontier AI Lab (dark raised tiles, glowing floor strips, steel ribs)
 */
export function createFrontierLab() {
  const group = buildRoomShell(
    14, 11, 4.4,
    makeMat(PALETTE.labFloor, { roughness: 0.45, metalness: 0.2 }),
    makeMat(PALETTE.labWall, { roughness: 0.55, metalness: 0.25 })
  );
  group.name = 'Environment_FrontierLab';

  // Glowing floor conduit strips
  const glowMat = makeMat(PALETTE.accentCyan, { emissive: PALETTE.accentCyan, emissiveIntensity: 0.85 });
  const duckGlow = makeMat(PALETTE.duckYellow, { emissive: PALETTE.duckYellow, emissiveIntensity: 0.85 });
  group.add(bevelMesh(12.6, 0.04, 0.12, glowMat, [0, 0.01, -3.2], 0.005));
  group.add(bevelMesh(0.12, 0.04, 9.6, glowMat, [1.8, 0.01, 0], 0.005));
  group.add(bevelMesh(3.2, 0.04, 0.12, duckGlow, [4.2, 0.01, -1.6], 0.005));

  // Heavy structural steel ribs on back wall
  const ribMat = makeMat(PALETTE.metalDark, { metalness: 0.45, roughness: 0.4 });
  [-5.2, -1.8, 1.6, 5.0].forEach((x) => {
    group.add(bevelMesh(0.32, 4.3, 0.34, ribMat, [x, 2.15, -5.28], 0.02));
  });

  // Cleanroom light bar mounted near ceiling edge
  const barMat = makeMat(0xf8fafc, { emissive: 0xe0f2fe, emissiveIntensity: 0.9 });
  group.add(bevelMesh(6.5, 0.10, 0.24, barMat, [0, 4.15, -4.95], 0.01));
  return group;
}
