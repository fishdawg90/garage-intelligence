import * as THREE from 'three';
import { PALETTE, makeMat, createCrispBevelBox, bevelMesh } from '../core/geometry.js';
import { createRubberDuck } from './furniture.js';

function addLedColumn(group, x, z, yStart, count, color) {
  const leds = [];
  const mat = makeMat(color, { emissive: color, emissiveIntensity: 0.9, roughness: 0.3 });
  for (let i = 0; i < count; i++) {
    const led = new THREE.Mesh(createCrispBevelBox(0.05, 0.035, 0.02, 0.004), mat.clone());
    led.position.set(x, yStart + i * 0.11, z);
    group.add(led);
    leds.push(led);
  }
  return leds;
}

/**
 * Tier 1: Retro beige digit-recognition rack (DIGIT_NET)
 */
export function createDigitNetRack() {
  const group = new THREE.Group();
  group.name = 'ServerRack_DIGIT_NET';
  const body = bevelMesh(0.95, 2.05, 0.85, makeMat(PALETTE.beigeRetro), [0, 1.025, 0], 0.03);
  const trim = bevelMesh(0.84, 1.85, 0.08, makeMat(0xbeb5a2), [0, 1.025, 0.42], 0.015);
  group.add(body, trim);

  for (let i = 0; i < 6; i++) {
    const blade = bevelMesh(0.76, 0.20, 0.04, makeMat(0x52565c), [0, 0.35 + i * 0.26, 0.46], 0.01);
    group.add(blade);
  }
  const leds = addLedColumn(group, 0.28, 0.49, 0.35, 10, PALETTE.accentAmber);
  group.userData.leds = leds;
  return group;
}

/**
 * Tier 2: Mid-tier NLP rack (WORD_TAG)
 */
export function createWordTagRack() {
  const group = new THREE.Group();
  group.name = 'ServerRack_WORD_TAG';
  const body = bevelMesh(1.0, 2.25, 0.90, makeMat(PALETTE.metalDark), [0, 1.125, 0], 0.03);
  const door = bevelMesh(0.88, 2.05, 0.05, makeMat(0x1f2933, { metalness: 0.3, roughness: 0.4 }), [0, 1.125, 0.45], 0.012);
  group.add(body, door);

  const glowMat = makeMat(PALETTE.accentCyan, { emissive: PALETTE.accentCyan, emissiveIntensity: 0.8 });
  for (let i = 0; i < 5; i++) {
    group.add(bevelMesh(0.68, 0.04, 0.03, glowMat, [0, 0.55 + i * 0.32, 0.48], 0.006));
  }
  group.userData.leds = addLedColumn(group, -0.34, 0.48, 0.45, 12, PALETTE.accentCyan);
  return group;
}

/**
 * Tier 3: High-density GPU vision rack (IMAGE_BOT)
 */
export function createImageBotRack() {
  const group = new THREE.Group();
  group.name = 'ServerRack_IMAGE_BOT';
  const body = bevelMesh(1.25, 2.35, 0.95, makeMat(0x272a30), [0, 1.175, 0], 0.03);
  group.add(body);

  [-0.28, 0.28].forEach((x) => {
    const bay = bevelMesh(0.48, 2.05, 0.06, makeMat(0x181b20), [x, 1.15, 0.47], 0.012);
    group.add(bay);
  });
  const orangeLeds = addLedColumn(group, -0.44, 0.51, 0.42, 13, PALETTE.accentOrange);
  const greenLeds = addLedColumn(group, 0.44, 0.51, 0.42, 13, PALETTE.accentGreen);
  group.userData.leds = [...orangeLeds, ...greenLeds];
  return group;
}

/**
 * Tier 4: Hero glowing LLM rack (POND-LLM) with perched rubber ducks
 */
export function createPondLLMRack() {
  const group = new THREE.Group();
  group.name = 'ServerRack_POND_LLM';
  const body = bevelMesh(1.15, 2.55, 1.0, makeMat(0x1d232a), [0, 1.275, 0], 0.035);
  const glassDoor = bevelMesh(
    0.96, 2.28, 0.04,
    makeMat(PALETTE.glassTint, { transparent: true, opacity: 0.28, roughness: 0.2 }),
    [0, 1.27, 0.50], 0.01
  );
  group.add(body, glassDoor);

  const railMat = makeMat(PALETTE.duckYellow, { emissive: PALETTE.duckYellow, emissiveIntensity: 1.0 });
  group.add(bevelMesh(0.06, 2.30, 0.06, railMat, [-0.50, 1.27, 0.48], 0.01));
  group.add(bevelMesh(0.06, 2.30, 0.06, railMat, [0.50, 1.27, 0.48], 0.01));

  // Internal glowing blades
  const bladeMat = makeMat(PALETTE.accentGreen, { emissive: PALETTE.accentGreen, emissiveIntensity: 0.6 });
  for (let i = 0; i < 8; i++) {
    group.add(bevelMesh(0.76, 0.12, 0.06, makeMat(0x2d3748), [0, 0.40 + i * 0.24, 0.42], 0.01));
    group.add(bevelMesh(0.24, 0.03, 0.02, bladeMat, [-0.20, 0.40 + i * 0.24, 0.46], 0.005));
  }

  // Perched Rubber Ducks
  const duck1 = createRubberDuck(1.0);
  duck1.position.set(-0.22, 2.55, 0.15);
  duck1.rotation.y = 0.4;
  const duck2 = createRubberDuck(0.8);
  duck2.position.set(0.26, 2.55, 0.05);
  duck2.rotation.y = -0.7;
  group.add(duck1, duck2);

  group.userData.leds = addLedColumn(group, 0.30, 0.48, 0.40, 14, PALETTE.duckYellow);
  return group;
}

export function animateServerRack(rack, t, seed = 0) {
  const leds = rack?.userData?.leds;
  if (!leds) return;
  for (let i = 0; i < leds.length; i++) {
    const pulse = Math.sin(t * 4.5 + i * 1.13 + seed);
    leds[i].material.emissiveIntensity = pulse > 0.15 ? 1.2 : 0.15;
  }
}
