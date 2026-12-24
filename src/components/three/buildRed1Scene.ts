import * as THREE from "three";

export interface BubbleParticle {
  mesh: THREE.Mesh;
  baseX: number;
  baseZ: number;
  speed: number;
  phase: number;
  driftAmp: number;
  minY: number;
  maxY: number;
  baseScale: number;
}

export interface Red1SceneRig {
  root: THREE.Group;
  conciergeGroup: THREE.Group;
  torsoPivot: THREE.Group;
  headPivot: THREE.Group;
  leftArmPivot: THREE.Group;
  rightArmPivot: THREE.Group;
  leftEye: THREE.Mesh;
  rightEye: THREE.Mesh;
  eyeMaterial: THREE.MeshStandardMaterial;
  chestSealMaterial: THREE.MeshStandardMaterial;
  bottleGroup: THREE.Group;
  bubbles: BubbleParticle[];
  conciergeHitTargets: THREE.Object3D[];
  dispose: () => void;
}

/**
 * Generates a silky radial contact shadow texture on an offscreen canvas.
 * Avoids hard shadow-map aliasing and keeps frame rates locked at 60fps.
 */
function createContactShadowTexture(opacity = 0.28): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 8, half, half, half);
    grad.addColorStop(0, `rgba(20, 19, 17, ${opacity})`);
    grad.addColorStop(0.42, `rgba(20, 19, 17, ${opacity * 0.45})`);
    grad.addColorStop(0.75, `rgba(20, 19, 17, ${opacity * 0.1})`);
    grad.addColorStop(1, "rgba(20, 19, 17, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Builds the procedural RED1 Minimalist Concierge character and
 * companion translucent serum vessel in pure Three.js.
 * Zero external GLB / HDR dependencies.
 */
export function buildRed1Scene(): Red1SceneRig {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };

  // ── Shared Luxury PBR Materials ──────────────────────────────
  const porcelainMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xf4f0ea,
      roughness: 0.34,
      metalness: 0.04,
      clearcoat: 0.55,
      clearcoatRoughness: 0.2,
    })
  );

  const ceramicWarmMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xeae4da,
      roughness: 0.62,
      metalness: 0.05,
    })
  );

  const chromeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd0ccc4,
      roughness: 0.2,
      metalness: 0.9,
    })
  );

  const obsidianMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x141311,
      roughness: 0.12,
      metalness: 0.15,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
    })
  );

  const visorMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x0e0d0c,
      roughness: 0.06,
      metalness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    })
  );

  const crimsonMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x9e1b24,
      roughness: 0.24,
      metalness: 0.08,
      clearcoat: 0.7,
      clearcoatRoughness: 0.15,
    })
  );

  const chestSealMaterial = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x9e1b24,
      emissive: 0x9e1b24,
      emissiveIntensity: 0.22,
      roughness: 0.22,
      metalness: 0.1,
    })
  );

  const eyeMaterial = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfbf7f0,
      emissive: 0xfbf0e0,
      emissiveIntensity: 1.15,
      roughness: 0.2,
    })
  );

  // ── Root & Subtle Architectural Travertine Plinth ────────────
  const root = new THREE.Group();

  const plinthGeo = trackGeo(new THREE.CylinderGeometry(2.15, 2.28, 0.16, 48));
  const plinth = new THREE.Mesh(plinthGeo, ceramicWarmMat);
  plinth.position.set(0.15, -1.28, 0);
  root.add(plinth);

  // Hairline brushed chrome trim on plinth top edge
  const plinthTrimGeo = trackGeo(new THREE.TorusGeometry(2.14, 0.012, 12, 64));
  const plinthTrim = new THREE.Mesh(plinthTrimGeo, chromeMat);
  plinthTrim.rotation.x = Math.PI / 2;
  plinthTrim.position.set(0.15, -1.2, 0);
  root.add(plinthTrim);

  // Contact shadows directly on plinth top
  const conciergeShadowTex = trackTex(createContactShadowTexture(0.32));
  const conciergeShadowGeo = trackGeo(new THREE.PlaneGeometry(1.85, 1.5));
  const conciergeShadow = new THREE.Mesh(
    conciergeShadowGeo,
    trackMat(
      new THREE.MeshBasicMaterial({
        map: conciergeShadowTex,
        transparent: true,
        depthWrite: false,
      })
    )
  );
  conciergeShadow.rotation.x = -Math.PI / 2;
  conciergeShadow.position.set(-0.42, -1.19, 0.04);
  root.add(conciergeShadow);

  const bottleShadowTex = trackTex(createContactShadowTexture(0.24));
  const bottleShadowGeo = trackGeo(new THREE.PlaneGeometry(1.25, 1.1));
  const bottleShadow = new THREE.Mesh(
    bottleShadowGeo,
    trackMat(
      new THREE.MeshBasicMaterial({
        map: bottleShadowTex,
        transparent: true,
        depthWrite: false,
      })
    )
  );
  bottleShadow.rotation.x = -Math.PI / 2;
  bottleShadow.position.set(1.22, -1.19, 0.12);
  root.add(bottleShadow);

  // ── 1. RED1 Minimalist Concierge Character ───────────────────
  const conciergeGroup = new THREE.Group();
  conciergeGroup.position.set(-0.42, -0.04, 0.04);
  root.add(conciergeGroup);

  const conciergeHitTargets: THREE.Object3D[] = [];

  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, -0.35, 0);
  conciergeGroup.add(torsoPivot);

  // Sculpted ceramic tapered torso profile via LatheGeometry
  const torsoPoints = [
    new THREE.Vector2(0.0, -0.68),
    new THREE.Vector2(0.26, -0.66),
    new THREE.Vector2(0.46, -0.52),
    new THREE.Vector2(0.56, -0.24),
    new THREE.Vector2(0.54, 0.12),
    new THREE.Vector2(0.42, 0.42),
    new THREE.Vector2(0.25, 0.56),
    new THREE.Vector2(0.0, 0.58),
  ];
  const torsoGeo = trackGeo(new THREE.LatheGeometry(torsoPoints, 36));
  const torsoMesh = new THREE.Mesh(torsoGeo, porcelainMat);
  torsoPivot.add(torsoMesh);
  conciergeHitTargets.push(torsoMesh);

  // Brushed chrome waist hairline band
  const waistBandGeo = trackGeo(new THREE.TorusGeometry(0.545, 0.014, 12, 48));
  const waistBand = new THREE.Mesh(waistBandGeo, chromeMat);
  waistBand.rotation.x = Math.PI / 2;
  waistBand.position.set(0, -0.1, 0);
  torsoPivot.add(waistBand);

  // Signature RED1 crimson chest seal + chrome bezel
  const sealBezelGeo = trackGeo(new THREE.TorusGeometry(0.072, 0.01, 16, 36));
  const sealBezel = new THREE.Mesh(sealBezelGeo, chromeMat);
  sealBezel.position.set(0, 0.14, 0.525);
  torsoPivot.add(sealBezel);

  const sealGeo = trackGeo(new THREE.CylinderGeometry(0.06, 0.06, 0.025, 32));
  const chestSeal = new THREE.Mesh(sealGeo, chestSealMaterial);
  chestSeal.rotation.x = Math.PI / 2;
  chestSeal.position.set(0, 0.14, 0.52);
  torsoPivot.add(chestSeal);
  conciergeHitTargets.push(chestSeal);

  // Chrome precision neck collar
  const neckGeo = trackGeo(new THREE.CylinderGeometry(0.18, 0.24, 0.16, 36));
  const neck = new THREE.Mesh(neckGeo, chromeMat);
  neck.position.set(0, 0.62, 0);
  torsoPivot.add(neck);

  // Detached floating ceramic arms (sleek industrial silhouette)
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.74, 0.26, 0.02);
  torsoPivot.add(leftArmPivot);

  const armGeo = trackGeo(new THREE.CapsuleGeometry(0.11, 0.44, 16, 28));
  const leftArmMesh = new THREE.Mesh(armGeo, porcelainMat);
  leftArmMesh.position.set(0, -0.22, 0);
  leftArmMesh.rotation.z = 0.16;
  leftArmPivot.add(leftArmMesh);
  conciergeHitTargets.push(leftArmMesh);

  const leftCuffGeo = trackGeo(new THREE.TorusGeometry(0.112, 0.01, 12, 32));
  const leftCuff = new THREE.Mesh(leftCuffGeo, chromeMat);
  leftCuff.rotation.x = Math.PI / 2;
  leftCuff.rotation.y = 0.16;
  leftCuff.position.set(0.055, -0.36, 0);
  leftArmPivot.add(leftCuff);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.74, 0.26, 0.02);
  torsoPivot.add(rightArmPivot);

  const rightArmMesh = new THREE.Mesh(armGeo, porcelainMat);
  rightArmMesh.position.set(0, -0.22, 0);
  rightArmMesh.rotation.z = -0.16;
  rightArmPivot.add(rightArmMesh);
  conciergeHitTargets.push(rightArmMesh);

  const rightCuff = new THREE.Mesh(leftCuffGeo, chromeMat);
  rightCuff.rotation.x = Math.PI / 2;
  rightCuff.rotation.y = -0.16;
  rightCuff.position.set(-0.055, -0.36, 0);
  rightArmPivot.add(rightCuff);

  // Subtle crimson ring accent on right wrist (visual wink when waving)
  const rightAccentGeo = trackGeo(new THREE.TorusGeometry(0.114, 0.008, 12, 32));
  const rightAccent = new THREE.Mesh(rightAccentGeo, crimsonMat);
  rightAccent.rotation.x = Math.PI / 2;
  rightAccent.rotation.y = -0.16;
  rightAccent.position.set(-0.06, -0.4, 0);
  rightArmPivot.add(rightAccent);

  // ── Head Pivot ───────────────────────────────────────────────
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.06, 0.02);
  torsoPivot.add(headPivot);

  // Smooth sculpted ceramic dome head (slightly wider, poised proportions)
  const headGeo = trackGeo(new THREE.SphereGeometry(0.56, 36, 24));
  const headMesh = new THREE.Mesh(headGeo, porcelainMat);
  headMesh.scale.set(1.12, 0.92, 0.96);
  headPivot.add(headMesh);
  conciergeHitTargets.push(headMesh);

  // Chrome ear-disc sensors with crimson hairline rings
  const earGeo = trackGeo(new THREE.CylinderGeometry(0.15, 0.165, 0.075, 32));
  const earRingGeo = trackGeo(new THREE.TorusGeometry(0.105, 0.011, 12, 32));

  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(earGeo, chromeMat);
    ear.rotation.z = Math.PI / 2;
    ear.position.set(side * 0.625, 0.0, -0.02);
    headPivot.add(ear);

    const earCap = new THREE.Mesh(earRingGeo, crimsonMat);
    earCap.rotation.y = Math.PI / 2;
    earCap.position.set(side * 0.665, 0.0, -0.02);
    headPivot.add(earCap);
    conciergeHitTargets.push(ear);
  });

  // Minimal glossy obsidian visor recessed cleanly on front face
  const visorGeo = trackGeo(new THREE.CapsuleGeometry(0.23, 0.36, 16, 32));
  const visor = new THREE.Mesh(visorGeo, visorMat);
  visor.rotation.z = Math.PI / 2;
  visor.scale.set(0.95, 1.0, 0.56);
  visor.position.set(0, 0.02, 0.42);
  headPivot.add(visor);
  conciergeHitTargets.push(visor);

  // Minimalist warm-ivory glowing capsule eyes
  const eyeGeo = trackGeo(new THREE.CapsuleGeometry(0.042, 0.085, 12, 20));
  const leftEye = new THREE.Mesh(eyeGeo, eyeMaterial);
  leftEye.position.set(-0.16, 0.03, 0.548);
  leftEye.rotation.z = 0.04;
  headPivot.add(leftEye);

  const rightEye = new THREE.Mesh(eyeGeo, eyeMaterial);
  rightEye.position.set(0.16, 0.03, 0.548);
  rightEye.rotation.z = -0.04;
  headPivot.add(rightEye);

  // Subtle top minimalist crown ring
  const crownGeo = trackGeo(new THREE.TorusGeometry(0.11, 0.01, 12, 32));
  const crown = new THREE.Mesh(crownGeo, chromeMat);
  crown.rotation.x = Math.PI / 2;
  crown.position.set(0, 0.505, 0);
  headPivot.add(crown);

  // ── 2. Translucent 3D Skincare Serum Bottle / Vessel ─────────
  // Uses lightweight physical clearcoat + specular reflection instead of multi-pass
  // `transmission`, eliminating ~70% GPU frame cost while keeping crisp glassy luster.
  const bottleGroup = new THREE.Group();
  bottleGroup.position.set(1.22, -0.22, 0.14);
  bottleGroup.rotation.z = -0.05;
  root.add(bottleGroup);

  const glassProfile = [
    new THREE.Vector2(0.0, -0.68),
    new THREE.Vector2(0.32, -0.68),
    new THREE.Vector2(0.38, -0.62),
    new THREE.Vector2(0.4, -0.52),
    new THREE.Vector2(0.4, 0.18),
    new THREE.Vector2(0.37, 0.3),
    new THREE.Vector2(0.22, 0.44),
    new THREE.Vector2(0.17, 0.5),
    new THREE.Vector2(0.17, 0.62),
    new THREE.Vector2(0.0, 0.62),
  ];
  const bottleGlassGeo = trackGeo(new THREE.LatheGeometry(glassProfile, 36));
  const bottleGlassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xfbf8f3,
      roughness: 0.1,
      metalness: 0.04,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 0.95,
      envMapIntensity: 1.5,
      side: THREE.DoubleSide,
    })
  );
  const bottleGlass = new THREE.Mesh(bottleGlassGeo, bottleGlassMat);
  bottleGlass.renderOrder = 2;
  bottleGroup.add(bottleGlass);

  // Warm translucent essence fluid core inside bottle
  const liquidGeo = trackGeo(new THREE.CylinderGeometry(0.345, 0.345, 0.72, 28));
  const liquidMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xe6d2b0,
      roughness: 0.18,
      metalness: 0.0,
      transparent: true,
      opacity: 0.78,
      clearcoat: 0.7,
    })
  );
  const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
  liquidMesh.position.set(0, -0.24, 0);
  liquidMesh.renderOrder = 1;
  bottleGroup.add(liquidMesh);

  // Internal glass dropper pipette tube
  const pipetteGeo = trackGeo(new THREE.CylinderGeometry(0.036, 0.022, 0.95, 20));
  const pipetteMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.08,
      transparent: true,
      opacity: 0.55,
    })
  );
  const pipette = new THREE.Mesh(pipetteGeo, pipetteMat);
  pipette.position.set(0, -0.02, 0);
  bottleGroup.add(pipette);

  // Brushed chrome neck collar + crimson index hairline
  const collarGeo = trackGeo(new THREE.CylinderGeometry(0.195, 0.21, 0.075, 36));
  const collar = new THREE.Mesh(collarGeo, chromeMat);
  collar.position.set(0, 0.55, 0);
  bottleGroup.add(collar);

  const bottleSealGeo = trackGeo(new THREE.TorusGeometry(0.402, 0.008, 12, 64));
  const bottleSeal = new THREE.Mesh(bottleSealGeo, crimsonMat);
  bottleSeal.rotation.x = Math.PI / 2;
  bottleSeal.position.set(0, -0.1, 0);
  bottleGroup.add(bottleSeal);

  // Matte obsidian dropper cap & rubber bulb
  const capGeo = trackGeo(new THREE.CylinderGeometry(0.19, 0.19, 0.24, 36));
  const cap = new THREE.Mesh(capGeo, obsidianMat);
  cap.position.set(0, 0.7, 0);
  bottleGroup.add(cap);

  const bulbGeo = trackGeo(new THREE.CapsuleGeometry(0.095, 0.18, 14, 24));
  const bulb = new THREE.Mesh(bulbGeo, obsidianMat);
  bulb.position.set(0, 0.92, 0);
  bottleGroup.add(bulb);

  // ── 3. Rising Micro-Droplets / Oxygen Bubbles ────────────────
  const bubbleGeo = trackGeo(new THREE.SphereGeometry(1, 14, 10));
  const bubbleMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.06,
      metalness: 0.08,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      clearcoat: 1.0,
      reflectivity: 1.0,
      envMapIntensity: 1.6,
    })
  );

  const bubbles: BubbleParticle[] = [];
  const bubbleCount = 16;

  for (let i = 0; i < bubbleCount; i++) {
    const angle = (i / bubbleCount) * Math.PI * 2 + i * 0.43;
    const radius = 0.5 + (i % 4) * 0.12;
    const baseScale = 0.022 + (i % 5) * 0.012;
    const mesh = new THREE.Mesh(bubbleGeo, bubbleMat);
    const baseX = Math.cos(angle) * radius;
    const baseZ = Math.sin(angle) * radius * 0.78;
    const minY = -0.62;
    const maxY = 1.15;

    mesh.position.set(
      baseX,
      minY + (i / bubbleCount) * (maxY - minY),
      baseZ
    );
    mesh.scale.setScalar(baseScale);
    bottleGroup.add(mesh);

    bubbles.push({
      mesh,
      baseX,
      baseZ,
      speed: 0.14 + (i % 4) * 0.045,
      phase: i * 1.17,
      driftAmp: 0.03 + (i % 3) * 0.015,
      minY,
      maxY,
      baseScale,
    });
  }

  return {
    root,
    conciergeGroup,
    torsoPivot,
    headPivot,
    leftArmPivot,
    rightArmPivot,
    leftEye,
    rightEye,
    eyeMaterial,
    chestSealMaterial,
    bottleGroup,
    bubbles,
    conciergeHitTargets,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
