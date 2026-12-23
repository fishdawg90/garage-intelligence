import * as THREE from 'three';

/**
 * Sharp-Cut Kenney-Inspired Design System
 * - 1 unit = 1 meter
 * - Crisp 1-segment 45-degree chamfered cuts (no marshmallow rounded boxes)
 * - Flush overlapping limb seams (no protruding ball joints)
 */
export const PALETTE = {
  // Neutrals & Architecture
  concreteFloor: 0x6f757c,
  concreteWall: 0x8a8f96,
  woodWarm: 0x9c6e44,
  woodLight: 0xc2956b,
  woodDark: 0x5c3d24,
  carpetBlue: 0x455a6e,
  drywallCream: 0xe6e0d4,
  labFloor: 0x262c34,
  labWall: 0x353d47,
  glassTint: 0x88c9e8,
  metalDark: 0x2c3238,
  metalMid: 0x5a626b,
  metalLight: 0xbac2ca,
  beigeRetro: 0xd9d2c0,

  // Character
  skinLight: 0xf1c29b,
  skinMid: 0xd9a077,
  hairDark: 0x3b2a20,
  hoodieNavy: 0x2f4b6e,
  pantsCharcoal: 0x383c42,
  shoeDark: 0x242629,

  // Accents & Emissives
  accentGreen: 0x4fd180,
  accentCyan: 0x38bdf8,
  accentAmber: 0xf59e0b,
  accentOrange: 0xf97316,
  duckYellow: 0xfacc15,
  cactusGreen: 0x3f8f4e,
  terracotta: 0xb85d43,
  acWhite: 0xeef2f6,
  binSlate: 0x475569,
};

/**
 * Shared flat-matte PBR material helper for crisp light response.
 */
export function makeMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.78,
    metalness: opts.metalness ?? 0.08,
    flatShading: opts.flatShading ?? true,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1.0,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0.0,
  });
}

/**
 * Creates a crisp 1-segment 45-degree chamfered box using ExtrudeGeometry.
 * Centered on X, Y, Z.
 */
export function createCrispBevelBox(w, h, d, bevel = 0.025) {
  const b = Math.min(bevel, w * 0.2, h * 0.2, d * 0.2);
  const hw = (w - b * 2) / 2;
  const hh = (h - b * 2) / 2;

  const shape = new THREE.Shape();
  shape.moveTo(-hw, -hh);
  shape.lineTo(hw, -hh);
  shape.lineTo(hw, hh);
  shape.lineTo(-hw, hh);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.001, d - b * 2),
    bevelEnabled: true,
    bevelThickness: b,
    bevelSize: b,
    bevelSegments: 1,
    curveSegments: 1,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a tapered trapezoidal torso block with crisp 45-degree chamfers.
 */
export function createTaperedTorso(topW, bottomW, h, d, bevel = 0.025) {
  const b = Math.min(bevel, topW * 0.15, bottomW * 0.15, h * 0.15, d * 0.2);
  const htw = (topW - b * 2) / 2;
  const hbw = (bottomW - b * 2) / 2;
  const hh = (h - b * 2) / 2;

  const shape = new THREE.Shape();
  shape.moveTo(-hbw, -hh);
  shape.lineTo(hbw, -hh);
  shape.lineTo(htw, hh);
  shape.lineTo(-htw, hh);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.001, d - b * 2),
    bevelEnabled: true,
    bevelThickness: b,
    bevelSize: b,
    bevelSegments: 1,
    curveSegments: 1,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

/**
 * Helper to create a crisp chamfered mesh positioned conveniently.
 */
export function bevelMesh(w, h, d, material, pos = [0, 0, 0], bevel = 0.02) {
  const mesh = new THREE.Mesh(createCrispBevelBox(w, h, d, bevel), material);
  mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
