import * as THREE from 'three';
import { PALETTE, makeMat, createCrispBevelBox, createTaperedTorso } from '../core/geometry.js';

/**
 * Sharp-Cut Kenney-Style Founder Character
 * - Flush overlapping limb seams (no protruding ball joints)
 * - Tapered blocky chest torso
 * - Mostly rectangular chamfered head with glasses, hair & optional badge
 * - Supports 5 animation states: 'idle' | 'walk' | 'sitType' | 'wave' | 'inspect'
 */
export function createFounder(options = {}) {
  const {
    skinColor = PALETTE.skinLight,
    shirtColor = PALETTE.hoodieNavy,
    pantsColor = PALETTE.pantsCharcoal,
    hairColor = PALETTE.hairDark,
    showGlasses = true,
    showLanyard = true,
    showProp = 'tablet', // 'tablet' | 'mug' | 'none'
  } = options;

  const root = new THREE.Group();
  root.name = 'Founder';

  const skinMat = makeMat(skinColor, { roughness: 0.72 });
  const shirtMat = makeMat(shirtColor, { roughness: 0.85 });
  const pantsMat = makeMat(pantsColor, { roughness: 0.88 });
  const shoeMat = makeMat(PALETTE.shoeDark, { roughness: 0.65 });
  const hairMat = makeMat(hairColor, { roughness: 0.9 });
  const darkMat = makeMat(0x1f2429, { roughness: 0.5 });

  // Pelvis / Hips root
  const pelvis = new THREE.Group();
  pelvis.name = 'Pelvis';
  pelvis.position.set(0, 0.82, 0);
  root.add(pelvis);

  const hipMesh = new THREE.Mesh(createCrispBevelBox(0.38, 0.14, 0.24, 0.02), pantsMat);
  hipMesh.castShadow = true;
  pelvis.add(hipMesh);

  // Spine & Chest
  const spine = new THREE.Group();
  spine.name = 'Spine';
  spine.position.set(0, 0.07, 0);
  pelvis.add(spine);

  const torsoMesh = new THREE.Mesh(createTaperedTorso(0.46, 0.36, 0.48, 0.26, 0.024), shirtMat);
  torsoMesh.position.set(0, 0.24, 0);
  torsoMesh.castShadow = true;
  torsoMesh.receiveShadow = true;
  spine.add(torsoMesh);

  // Shirt collar detail
  const collar = new THREE.Mesh(createCrispBevelBox(0.22, 0.06, 0.20, 0.01), makeMat(0xe5e7eb));
  collar.position.set(0, 0.49, 0.02);
  spine.add(collar);

  // Optional Lanyard + ID badge
  if (showLanyard) {
    const strap = new THREE.Mesh(createCrispBevelBox(0.03, 0.26, 0.02, 0.005), makeMat(PALETTE.accentAmber));
    strap.position.set(0, 0.35, 0.135);
    spine.add(strap);
    const badge = new THREE.Mesh(createCrispBevelBox(0.09, 0.12, 0.018, 0.004), makeMat(0xf8fafc));
    badge.position.set(0, 0.21, 0.14);
    spine.add(badge);
  }

  // Neck & Head
  const headPivot = new THREE.Group();
  headPivot.name = 'Head';
  headPivot.position.set(0, 0.51, 0);
  spine.add(headPivot);

  const neck = new THREE.Mesh(createCrispBevelBox(0.14, 0.10, 0.14, 0.015), skinMat);
  neck.position.set(0, 0.03, 0);
  headPivot.add(neck);

  const headMesh = new THREE.Mesh(createCrispBevelBox(0.32, 0.34, 0.30, 0.025), skinMat);
  headMesh.position.set(0, 0.23, 0);
  headMesh.castShadow = true;
  headPivot.add(headMesh);

  // Ears
  [-0.17, 0.17].forEach((x) => {
    const ear = new THREE.Mesh(createCrispBevelBox(0.04, 0.08, 0.06, 0.008), skinMat);
    ear.position.set(x, 0.22, 0);
    headPivot.add(ear);
  });

  // Hair (crisp layered blocks)
  const hairTop = new THREE.Mesh(createCrispBevelBox(0.34, 0.10, 0.32, 0.02), hairMat);
  hairTop.position.set(0, 0.41, -0.01);
  headPivot.add(hairTop);

  const hairBack = new THREE.Mesh(createCrispBevelBox(0.33, 0.20, 0.08, 0.015), hairMat);
  hairBack.position.set(0, 0.29, -0.14);
  headPivot.add(hairBack);

  const hairQuiff = new THREE.Mesh(createCrispBevelBox(0.24, 0.07, 0.14, 0.012), hairMat);
  hairQuiff.position.set(-0.02, 0.45, 0.09);
  headPivot.add(hairQuiff);

  // Eyes & Nose
  [-0.07, 0.07].forEach((x) => {
    const eye = new THREE.Mesh(createCrispBevelBox(0.042, 0.048, 0.02, 0.005), darkMat);
    eye.position.set(x, 0.24, 0.152);
    headPivot.add(eye);
  });
  const nose = new THREE.Mesh(createCrispBevelBox(0.045, 0.055, 0.04, 0.008), skinMat);
  nose.position.set(0, 0.20, 0.16);
  headPivot.add(nose);

  // Glasses
  if (showGlasses) {
    const frameMat = makeMat(0x1e293b, { metalness: 0.4, roughness: 0.35 });
    const lRim = new THREE.Mesh(createCrispBevelBox(0.11, 0.08, 0.025, 0.005), frameMat);
    lRim.position.set(-0.075, 0.24, 0.165);
    const rRim = lRim.clone();
    rRim.position.x = 0.075;
    const bridge = new THREE.Mesh(createCrispBevelBox(0.05, 0.02, 0.025, 0.004), frameMat);
    bridge.position.set(0, 0.245, 0.165);
    headPivot.add(lRim, rRim, bridge);
  }

  // Helper: Flush overlapping arm (NO protruding ball joint!)
  function makeArm(side) {
    const shoulder = new THREE.Group();
    shoulder.name = side < 0 ? 'LeftShoulder' : 'RightShoulder';
    shoulder.position.set(side * 0.26, 0.42, 0);
    spine.add(shoulder);

    // Subtle recessed internal cap tucked inside shoulder
    const innerCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.10, 8),
      shirtMat
    );
    innerCap.rotation.z = Math.PI / 2;
    innerCap.position.set(side * -0.02, 0, 0);
    shoulder.add(innerCap);

    const upperArm = new THREE.Mesh(createCrispBevelBox(0.13, 0.29, 0.13, 0.018), shirtMat);
    upperArm.position.set(side * 0.02, -0.11, 0);
    upperArm.castShadow = true;
    shoulder.add(upperArm);

    const elbow = new THREE.Group();
    elbow.name = side < 0 ? 'LeftElbow' : 'RightElbow';
    elbow.position.set(side * 0.02, -0.24, 0);
    shoulder.add(elbow);

    // Subtle narrow internal hinge so bending elbow shows no gap
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.11, 8), shirtMat);
    hinge.rotation.z = Math.PI / 2;
    elbow.add(hinge);

    const foreArm = new THREE.Mesh(createCrispBevelBox(0.118, 0.25, 0.118, 0.016), shirtMat);
    foreArm.position.set(0, -0.11, 0);
    foreArm.castShadow = true;
    elbow.add(foreArm);

    const hand = new THREE.Group();
    hand.name = side < 0 ? 'LeftHand' : 'RightHand';
    hand.position.set(0, -0.24, 0);
    elbow.add(hand);

    const handMesh = new THREE.Mesh(createCrispBevelBox(0.095, 0.10, 0.095, 0.014), skinMat);
    handMesh.position.set(0, -0.03, 0);
    hand.add(handMesh);

    return { shoulder, elbow, hand };
  }

  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  // Optional Hand Prop
  if (showProp === 'tablet') {
    const tab = new THREE.Mesh(createCrispBevelBox(0.18, 0.24, 0.02, 0.005), makeMat(PALETTE.metalDark));
    tab.position.set(0, -0.03, 0.07);
    tab.rotation.x = -0.35;
    const screen = new THREE.Mesh(
      createCrispBevelBox(0.15, 0.20, 0.01, 0.002),
      makeMat(PALETTE.accentCyan, { emissive: PALETTE.accentCyan, emissiveIntensity: 0.7 })
    );
    screen.position.set(0, 0, 0.012);
    tab.add(screen);
    rightArm.hand.add(tab);
  } else if (showProp === 'mug') {
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.09, 8), makeMat(0xfef08a));
    mug.position.set(0, -0.04, 0.06);
    rightArm.hand.add(mug);
  }

  // Helper: Flush overlapping leg
  function makeLeg(side) {
    const hip = new THREE.Group();
    hip.name = side < 0 ? 'LeftHip' : 'RightHip';
    hip.position.set(side * 0.105, -0.04, 0);
    pelvis.add(hip);

    const thigh = new THREE.Mesh(createCrispBevelBox(0.15, 0.36, 0.15, 0.018), pantsMat);
    thigh.position.set(0, -0.17, 0);
    thigh.castShadow = true;
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.name = side < 0 ? 'LeftKnee' : 'RightKnee';
    knee.position.set(0, -0.34, 0);
    hip.add(knee);

    const calf = new THREE.Mesh(createCrispBevelBox(0.135, 0.34, 0.135, 0.016), pantsMat);
    calf.position.set(0, -0.16, 0);
    calf.castShadow = true;
    knee.add(calf);

    const foot = new THREE.Mesh(createCrispBevelBox(0.14, 0.10, 0.24, 0.015), shoeMat);
    foot.position.set(0, -0.36, 0.045);
    foot.castShadow = true;
    knee.add(foot);

    return { hip, knee };
  }

  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);

  root.userData.rig = { pelvis, spine, headPivot, leftArm, rightArm, leftLeg, rightLeg };
  root.userData.assetType = 'character';
  return root;
}

/**
 * Animates a Founder rig produced by createFounder().
 * @param {object} rig - founder.userData.rig
 * @param {'idle'|'walk'|'sitType'|'wave'|'inspect'} state
 * @param {number} t - elapsed time in seconds
 */
export function updateFounderAnimation(rig, state, t) {
  if (!rig) return;
  const { pelvis, spine, headPivot, leftArm, rightArm, leftLeg, rightLeg } = rig;

  // Reset base poses
  pelvis.position.set(0, 0.82, 0);
  pelvis.rotation.set(0, 0, 0);
  spine.rotation.set(0, 0, 0);
  headPivot.rotation.set(0, 0, 0);
  leftArm.shoulder.rotation.set(0, 0, 0.05);
  leftArm.elbow.rotation.set(-0.08, 0, 0);
  rightArm.shoulder.rotation.set(0, 0, -0.05);
  rightArm.elbow.rotation.set(-0.08, 0, 0);
  leftLeg.hip.rotation.set(0, 0, 0);
  leftLeg.knee.rotation.set(0, 0, 0);
  rightLeg.hip.rotation.set(0, 0, 0);
  rightLeg.knee.rotation.set(0, 0, 0);

  if (state === 'idle') {
    const breath = Math.sin(t * 2.2);
    pelvis.position.y = 0.82 + breath * 0.008;
    spine.rotation.x = breath * 0.02;
    headPivot.rotation.y = Math.sin(t * 0.8) * 0.14;
    leftArm.shoulder.rotation.z = 0.07 + breath * 0.02;
    rightArm.shoulder.rotation.z = -0.07 - breath * 0.02;
  } else if (state === 'walk') {
    const w = t * 5.8;
    const s = Math.sin(w);
    pelvis.position.y = 0.82 + Math.abs(Math.cos(w)) * 0.045;
    pelvis.rotation.y = s * 0.06;
    spine.rotation.y = -s * 0.09;
    spine.rotation.x = 0.06;
    leftLeg.hip.rotation.x = s * 0.58;
    leftLeg.knee.rotation.x = Math.max(0, -s) * 0.55;
    rightLeg.hip.rotation.x = -s * 0.58;
    rightLeg.knee.rotation.x = Math.max(0, s) * 0.55;
    leftArm.shoulder.rotation.x = -s * 0.45;
    leftArm.elbow.rotation.x = -0.25 - Math.max(0, s) * 0.3;
    rightArm.shoulder.rotation.x = s * 0.45;
    rightArm.elbow.rotation.x = -0.25 - Math.max(0, -s) * 0.3;
  } else if (state === 'sitType') {
    pelvis.position.y = 0.56;
    leftLeg.hip.rotation.x = -1.45;
    leftLeg.knee.rotation.x = 1.45;
    rightLeg.hip.rotation.x = -1.45;
    rightLeg.knee.rotation.x = 1.45;
    spine.rotation.x = 0.14;
    headPivot.rotation.x = 0.10;
    leftArm.shoulder.rotation.x = -0.95 + Math.sin(t * 11) * 0.04;
    leftArm.elbow.rotation.x = -0.65;
    rightArm.shoulder.rotation.x = -0.95 + Math.cos(t * 12) * 0.04;
    rightArm.elbow.rotation.x = -0.65;
  } else if (state === 'wave') {
    const wave = Math.sin(t * 7.5);
    rightArm.shoulder.rotation.set(-0.2, 0, -2.55);
    rightArm.elbow.rotation.z = wave * 0.38;
    headPivot.rotation.z = -0.06;
    pelvis.position.y = 0.82 + Math.abs(wave) * 0.01;
  } else if (state === 'inspect') {
    spine.rotation.x = 0.12;
    headPivot.rotation.x = 0.28;
    headPivot.rotation.y = Math.sin(t * 1.3) * 0.12;
    rightArm.shoulder.rotation.x = -0.85;
    rightArm.elbow.rotation.x = -0.65;
    leftArm.shoulder.rotation.x = -0.35;
    leftArm.elbow.rotation.x = -0.45;
  }
}
