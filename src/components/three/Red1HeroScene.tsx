"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildRed1Scene } from "./buildRed1Scene";

export interface Red1HeroSceneProps {
  /** Fired when a visitor clicks or taps the 3D RED1 Concierge character. */
  onCharacterInteract?: () => void;
  /** External trigger counter so UI controls can also nod/wave the character. */
  interactSignal?: number;
  /** Called if WebGL cannot initialize so a graceful photo fallback can display. */
  onWebGLError?: () => void;
}

export default function Red1HeroScene({
  onCharacterInteract,
  interactSignal = 0,
  onWebGLError,
}: Red1HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const waveTriggerRef = useRef(0);
  const onInteractRef = useRef(onCharacterInteract);
  const onErrorRef = useRef(onWebGLError);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    onInteractRef.current = onCharacterInteract;
  }, [onCharacterInteract]);

  useEffect(() => {
    onErrorRef.current = onWebGLError;
  }, [onWebGLError]);

  useEffect(() => {
    if (interactSignal > 0) {
      waveTriggerRef.current = performance.now();
    }
  }, [interactSignal]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onErrorRef.current?.();
      return;
    }

    // Cap DPR at 1.5 for crisp visuals without overheating integrated laptop GPUs
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Soft luxury studio environment map (100% procedural, zero network calls)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.72;

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0.18, 0.35, 6.2);
    camera.lookAt(0.15, -0.05, 0);

    // Three-point soft studio lighting calibrated to RED1 Warm Alabaster
    const hemiLight = new THREE.HemisphereLight(0xfefcf9, 0xd8cfc2, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff8ee, 1.55);
    keyLight.position.set(3.8, 5.2, 4.6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xeef2f6, 0.65);
    fillLight.position.set(-4.2, 2.2, 3.2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xfff0e4, 0.85);
    rimLight.position.set(-2.2, 3.5, -4.5);
    scene.add(rimLight);

    const rig = buildRed1Scene();
    rig.root.position.y = prefersReducedMotion ? 0 : -0.35;
    rig.root.scale.setScalar(prefersReducedMotion ? 1 : 0.9);
    scene.add(rig.root);

    const fitCamera = (w: number, h: number) => {
      const aspect = Math.max(w / Math.max(h, 1), 0.5);
      camera.aspect = aspect;
      // Gently pull camera back on narrower portrait viewports so character + bottle stay centered
      camera.position.z = aspect < 0.88 ? 7.45 : aspect < 1.05 ? 6.65 : 6.1;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    fitCamera(width, height);

    const resizeObserver = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || rect.width === 0 || rect.height === 0) return;
      fitCamera(rect.width, rect.height);
    });
    resizeObserver.observe(container);

    // Pointer tracking & raycasting for hover/click wave + nod
    const targetPointer = new THREE.Vector2(0, 0);
    const smoothPointer = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    const localPointer = new THREE.Vector2(0, 0);
    let isHoveringCharacter = false;

    const handleWindowPointerMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -((e.clientY / window.innerHeight) * 2 - 1);
      targetPointer.set(
        THREE.MathUtils.clamp(x, -1, 1),
        THREE.MathUtils.clamp(y, -1, 1)
      );
    };

    const handleCanvasPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      localPointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      localPointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(localPointer, camera);
      const hits = raycaster.intersectObjects(rig.conciergeHitTargets, false);
      const hitNow = hits.length > 0;
      if (hitNow !== isHoveringCharacter) {
        isHoveringCharacter = hitNow;
        setHovered(hitNow);
      }
    };

    const handleCanvasPointerLeave = () => {
      if (isHoveringCharacter) {
        isHoveringCharacter = false;
        setHovered(false);
      }
    };

    const handleCanvasClick = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      localPointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      localPointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(localPointer, camera);
      const hits = raycaster.intersectObjects(rig.conciergeHitTargets, false);
      if (hits.length > 0) {
        waveTriggerRef.current = performance.now();
        onInteractRef.current?.();
      }
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      onErrorRef.current?.();
    };

    window.addEventListener("pointermove", handleWindowPointerMove, {
      passive: true,
    });
    renderer.domElement.addEventListener("pointermove", handleCanvasPointerMove);
    renderer.domElement.addEventListener("pointerleave", handleCanvasPointerLeave);
    renderer.domElement.addEventListener("click", handleCanvasClick);
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);

    // ── Smooth 60fps Animation Loop (pauses off-screen & hidden tab) ──
    let rafId = 0;
    let isVisible = true;
    let isPageActive = !document.hidden;
    const startTime = performance.now();
    let lastTime = startTime;
    let nextBlinkAt = startTime + 2600;
    let blinkStartAt = -1;

    const shouldRun = () => isVisible && isPageActive;

    const startLoop = () => {
      if (rafId !== 0 || !shouldRun()) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(animate);
    };

    const stopLoop = () => {
      if (rafId === 0) return;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (shouldRun()) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isPageActive = !document.hidden;
      if (shouldRun()) startLoop();
      else stopLoop();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const animate = (now: number) => {
      if (!shouldRun()) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      // Smooth arrival ease-out
      if (!prefersReducedMotion) {
        const arrival = Math.min(elapsed / 1.15, 1);
        const eased = 1 - Math.pow(1 - arrival, 3);
        rig.root.position.y = THREE.MathUtils.lerp(-0.32, 0, eased);
        rig.root.scale.setScalar(THREE.MathUtils.lerp(0.9, 1, eased));
      }

      // Exponential pointer smoothing
      const damping = 1 - Math.exp(-dt * 5.2);
      smoothPointer.lerp(targetPointer, damping);

      // Wave / nod pulse duration: 1.45s
      const waveElapsed =
        waveTriggerRef.current > 0 ? (now - waveTriggerRef.current) / 1000 : 99;
      const waveActive = waveElapsed < 1.45;
      const waveEnv = waveActive ? Math.sin((waveElapsed / 1.45) * Math.PI) : 0;
      const nodOffset = waveActive
        ? Math.sin(waveElapsed * Math.PI * 2.2) * 0.14 * waveEnv
        : 0;

      // Idle organic float + breathing
      const floatAmt = prefersReducedMotion ? 0 : 1;
      rig.conciergeGroup.position.y =
        -0.04 + Math.sin(elapsed * 1.45) * 0.055 * floatAmt;

      // Torso subtle cursor tracking
      rig.torsoPivot.rotation.y = THREE.MathUtils.lerp(
        rig.torsoPivot.rotation.y,
        smoothPointer.x * 0.22 + (isHoveringCharacter ? 0.04 : 0),
        damping
      );
      rig.torsoPivot.rotation.x = THREE.MathUtils.lerp(
        rig.torsoPivot.rotation.x,
        -smoothPointer.y * 0.06,
        damping
      );

      // Head tracks cursor smoothly + nods on interaction
      rig.headPivot.rotation.y = THREE.MathUtils.lerp(
        rig.headPivot.rotation.y,
        smoothPointer.x * 0.42,
        1 - Math.exp(-dt * 7.2)
      );
      rig.headPivot.rotation.x = THREE.MathUtils.lerp(
        rig.headPivot.rotation.x,
        -smoothPointer.y * 0.22 + nodOffset,
        1 - Math.exp(-dt * 7.2)
      );

      // Gentle breathing / hover floating for arms
      rig.leftArmPivot.rotation.x =
        Math.sin(elapsed * 1.45 + 0.6) * 0.05 * floatAmt;
      rig.leftArmPivot.position.y =
        0.26 + Math.sin(elapsed * 1.45 + 0.4) * 0.028 * floatAmt;

      // Right arm waves smoothly when interacted with
      const waveLift = isHoveringCharacter ? 0.48 : 0;
      const waveTargetZ = waveActive
        ? 1.95 + Math.sin(waveElapsed * Math.PI * 4.5) * 0.28 * waveEnv
        : waveLift;
      rig.rightArmPivot.rotation.z = THREE.MathUtils.lerp(
        rig.rightArmPivot.rotation.z,
        waveTargetZ,
        1 - Math.exp(-dt * 8.5)
      );
      rig.rightArmPivot.position.y =
        0.26 + Math.sin(elapsed * 1.45 + 1.1) * 0.028 * floatAmt;

      // Subtle organic eye blink + brightness pulse on hover/click
      if (now >= nextBlinkAt) {
        blinkStartAt = now;
        nextBlinkAt = now + 3200 + Math.random() * 2400;
      }
      let eyeScaleY = 1;
      if (blinkStartAt >= 0) {
        const b = (now - blinkStartAt) / 170;
        if (b >= 1) {
          blinkStartAt = -1;
        } else {
          eyeScaleY = 1 - Math.sin(b * Math.PI) * 0.88;
        }
      }
      rig.leftEye.scale.y = eyeScaleY;
      rig.rightEye.scale.y = eyeScaleY;

      // Subtle eye drift inside visor following pointer
      rig.leftEye.position.x = -0.16 + smoothPointer.x * 0.032;
      rig.rightEye.position.x = 0.16 + smoothPointer.x * 0.032;
      rig.leftEye.position.y = 0.03 + smoothPointer.y * 0.022;
      rig.rightEye.position.y = 0.03 + smoothPointer.y * 0.022;

      rig.eyeMaterial.emissiveIntensity = THREE.MathUtils.lerp(
        rig.eyeMaterial.emissiveIntensity,
        isHoveringCharacter || waveActive ? 1.55 : 1.15,
        damping
      );
      rig.chestSealMaterial.emissiveIntensity = THREE.MathUtils.lerp(
        rig.chestSealMaterial.emissiveIntensity,
        isHoveringCharacter || waveActive ? 0.65 : 0.22,
        damping
      );

      // 3D Skincare serum bottle gentle levitation & poise rotation
      rig.bottleGroup.position.y =
        -0.2 + Math.sin(elapsed * 1.18 + 1.6) * 0.075 * floatAmt;
      rig.bottleGroup.rotation.y =
        elapsed * 0.22 * floatAmt + smoothPointer.x * 0.18;

      // Ascending micro-droplets / oxygen bubbles
      if (!prefersReducedMotion) {
        for (const b of rig.bubbles) {
          b.mesh.position.y += b.speed * dt;
          if (b.mesh.position.y > b.maxY) {
            b.mesh.position.y = b.minY;
          }
          const span = b.maxY - b.minY;
          const norm = (b.mesh.position.y - b.minY) / span;
          const fadeScale = Math.sin(norm * Math.PI);
          b.mesh.scale.setScalar(b.baseScale * (0.45 + 0.65 * fadeScale));
          b.mesh.position.x =
            b.baseX + Math.sin(elapsed * 1.2 + b.phase) * b.driftAmp;
          b.mesh.position.z =
            b.baseZ + Math.cos(elapsed * 0.95 + b.phase) * b.driftAmp;
        }
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      stopLoop();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handleWindowPointerMove);
      renderer.domElement.removeEventListener(
        "pointermove",
        handleCanvasPointerMove
      );
      renderer.domElement.removeEventListener(
        "pointerleave",
        handleCanvasPointerLeave
      );
      renderer.domElement.removeEventListener("click", handleCanvasClick);
      renderer.domElement.removeEventListener(
        "webglcontextlost",
        handleContextLost
      );
      rig.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D RED1 concierge character and skincare serum vessel"
      className={`h-full w-full ${hovered ? "cursor-pointer" : "cursor-default"}`}
    />
  );
}
