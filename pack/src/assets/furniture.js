import * as THREE from 'three';
import { PALETTE, makeMat, createCrispBevelBox, bevelMesh } from '../core/geometry.js';

/**
 * Dual-screen desk workstation with keyboard, mouse, PC tower, mug & swivel chair
 */
export function createDualScreenDesk() {
  const group = new THREE.Group();
  group.name = 'DualScreenDesk';

  const topMat = makeMat(PALETTE.woodLight);
  const legMat = makeMat(PALETTE.metalDark);
  const screenMat = makeMat(PALETTE.accentCyan, { emissive: PALETTE.accentCyan, emissiveIntensity: 0.45 });

  // Tabletop
  group.add(bevelMesh(1.80, 0.07, 0.85, topMat, [0, 0.76, 0], 0.015));

  // Legs
  [[-0.80, -0.34], [0.80, -0.34], [-0.80, 0.34], [0.80, 0.34]].forEach(([x, z]) => {
    group.add(bevelMesh(0.07, 0.73, 0.07, legMat, [x, 0.365, z], 0.01));
  });

  // Two angled monitors
  [-0.36, 0.36].forEach((x, idx) => {
    const mon = new THREE.Group();
    mon.position.set(x, 1.07, -0.18);
    mon.rotation.y = idx === 0 ? 0.18 : -0.18;
    mon.add(bevelMesh(0.58, 0.36, 0.045, legMat, [0, 0, 0], 0.01));
    mon.add(bevelMesh(0.52, 0.30, 0.015, screenMat, [0, 0, 0.025], 0.004));
    // Stand
    mon.add(bevelMesh(0.07, 0.24, 0.05, legMat, [0, -0.22, -0.02], 0.008));
    mon.add(bevelMesh(0.22, 0.025, 0.16, legMat, [0, -0.29, 0], 0.006));
    group.add(mon);
  });

  // Keyboard & mouse
  group.add(bevelMesh(0.46, 0.028, 0.16, legMat, [-0.04, 0.81, 0.18], 0.006));
  group.add(bevelMesh(0.065, 0.03, 0.10, legMat, [0.30, 0.81, 0.18], 0.008));

  // PC Tower underneath
  group.add(bevelMesh(0.26, 0.54, 0.52, makeMat(0x272d35), [0.62, 0.27, 0.05], 0.015));
  group.add(bevelMesh(0.03, 0.03, 0.02, makeMat(PALETTE.accentGreen, { emissive: PALETTE.accentGreen, emissiveIntensity: 0.9 }), [0.62, 0.48, 0.315], 0.003));

  // Swivel Chair
  const chair = new THREE.Group();
  chair.name = 'OfficeChair';
  chair.position.set(0, 0, 0.72);
  chair.add(bevelMesh(0.48, 0.08, 0.46, makeMat(0x334155), [0, 0.46, 0], 0.018));
  chair.add(bevelMesh(0.44, 0.48, 0.08, makeMat(0x334155), [0, 0.76, 0.20], 0.018));
  chair.add(bevelMesh(0.07, 0.36, 0.07, legMat, [0, 0.24, 0], 0.01));
  // Cross base
  chair.add(bevelMesh(0.56, 0.05, 0.07, legMat, [0, 0.06, 0], 0.008));
  chair.add(bevelMesh(0.07, 0.05, 0.56, legMat, [0, 0.06, 0], 0.008));
  group.add(chair);

  return group;
}

/**
 * Potted Saguaro Cactus (sharp-cut blocky style)
 */
export function createPottedCactus() {
  const group = new THREE.Group();
  group.name = 'PottedCactus';

  const potMat = makeMat(PALETTE.terracotta);
  const soilMat = makeMat(0x3e2c1e);
  const cactusMat = makeMat(PALETTE.cactusGreen);

  // Tapered pot via CylinderGeometry (6-sided crisp low poly)
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.16, 0.32, 6), potMat);
  pot.position.y = 0.16;
  pot.castShadow = true;
  group.add(pot);

  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.25, 0.07, 6), potMat);
  rim.position.y = 0.31;
  group.add(rim);

  const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.04, 6), soilMat);
  soil.position.y = 0.32;
  group.add(soil);

  // Main trunk
  group.add(bevelMesh(0.18, 0.72, 0.18, cactusMat, [0, 0.66, 0], 0.025));
  // Left arm
  group.add(bevelMesh(0.18, 0.12, 0.12, cactusMat, [-0.14, 0.66, 0], 0.018));
  group.add(bevelMesh(0.12, 0.28, 0.12, cactusMat, [-0.21, 0.80, 0], 0.018));
  // Right arm
  group.add(bevelMesh(0.16, 0.12, 0.12, cactusMat, [0.14, 0.56, 0], 0.018));
  group.add(bevelMesh(0.12, 0.34, 0.12, cactusMat, [0.20, 0.72, 0], 0.018));

  return group;
}

/**
 * Office Waste Bin with crumpled paper inside
 */
export function createOfficeBin() {
  const group = new THREE.Group();
  group.name = 'OfficeBin';

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.16, 0.44, 6), makeMat(PALETTE.binSlate));
  body.position.y = 0.22;
  body.castShadow = true;
  group.add(body);

  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.21, 0.04, 6), makeMat(PALETTE.metalDark));
  rim.position.y = 0.43;
  group.add(rim);

  // Crumpled paper balls peeking out
  const paperMat = makeMat(0xf1f5f9);
  const p1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.065, 0), paperMat);
  p1.position.set(-0.05, 0.42, 0.03);
  const p2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.055, 0), paperMat);
  p2.position.set(0.07, 0.40, -0.04);
  group.add(p1, p2);

  return group;
}

/**
 * Wall-mounted Split-Unit Air Conditioner
 */
export function createSplitUnitAC() {
  const group = new THREE.Group();
  group.name = 'SplitUnitAC';

  const whiteMat = makeMat(PALETTE.acWhite, { roughness: 0.45 });
  const darkMat = makeMat(PALETTE.metalDark);
  const ledMat = makeMat(PALETTE.accentGreen, { emissive: PALETTE.accentGreen, emissiveIntensity: 0.9 });

  // Main housing
  group.add(bevelMesh(1.35, 0.40, 0.32, whiteMat, [0, 0, 0], 0.03));
  // Intake top slots
  group.add(bevelMesh(1.18, 0.04, 0.14, darkMat, [0, 0.19, 0.04], 0.006));
  // Vent recess
  group.add(bevelMesh(1.18, 0.11, 0.08, darkMat, [0, -0.10, 0.14], 0.008));
  // Power LED
  group.add(bevelMesh(0.04, 0.04, 0.02, ledMat, [0.54, 0.06, 0.165], 0.004));

  // Animated louver flap
  const louver = new THREE.Group();
  louver.position.set(0, -0.11, 0.165);
  louver.add(bevelMesh(1.14, 0.065, 0.025, makeMat(0xcbd5e1), [0, 0, 0], 0.005));
  group.add(louver);

  group.userData.louver = louver;
  return group;
}

export function animateSplitAC(ac, t) {
  const louver = ac?.userData?.louver;
  if (!louver) return;
  louver.rotation.x = 0.35 + Math.sin(t * 1.1) * 0.25;
}

/**
 * Bonus: Filing Cabinet
 */
export function createFilingCabinet() {
  const group = new THREE.Group();
  group.name = 'FilingCabinet';
  group.add(bevelMesh(0.56, 1.15, 0.56, makeMat(PALETTE.metalMid), [0, 0.575, 0], 0.02));
  for (let i = 0; i < 3; i++) {
    group.add(bevelMesh(0.48, 0.30, 0.03, makeMat(PALETTE.metalLight), [0, 0.24 + i * 0.34, 0.285], 0.008));
    group.add(bevelMesh(0.16, 0.035, 0.04, makeMat(PALETTE.metalDark), [0, 0.28 + i * 0.34, 0.31], 0.005));
  }
  return group;
}

/**
 * Bonus: Iconic Low-Poly Rubber Duck
 */
export function createRubberDuck(scale = 1.0) {
  const group = new THREE.Group();
  group.name = 'RubberDuck';
  const yMat = makeMat(PALETTE.duckYellow, { roughness: 0.4 });
  const oMat = makeMat(PALETTE.accentOrange, { roughness: 0.45 });

  group.add(bevelMesh(0.16, 0.10, 0.22, yMat, [0, 0.05, 0], 0.02));
  group.add(bevelMesh(0.11, 0.11, 0.11, yMat, [0, 0.14, 0.07], 0.02));
  group.add(bevelMesh(0.06, 0.035, 0.07, oMat, [0, 0.125, 0.14], 0.008));
  group.scale.setScalar(scale);
  return group;
}
