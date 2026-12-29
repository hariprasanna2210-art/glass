import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import gsap from 'gsap';
import * as THREE from 'three';
import { BRAND_ASSETS } from '../../data/company';
import { probeWebGL, type WebGLProbe } from '../../utils/webglProbe';
import { SafeImage } from '../SafeImage';
import {
  createArchitecturalMaterials,
  createArchitecturalSkyMaterial,
} from './architecturalShaders';
import {
  FloatingArchitecturalPanels,
  OpeningGlassMonolith,
  SkylineContext,
  SkyscraperTower,
  type ArchitecturalSceneRefs,
} from './ArchitecturalStructures';

export type FilmChapterIndex = 0 | 1 | 2 | 3;

export const FILM_CHAPTER_TARGETS: Record<FilmChapterIndex, number> = {
  0: 0.14, // Scene 1: Macro glass panel & opening light beam
  1: 0.43, // Scene 2: Architectural façade & multi-panel assembly
  2: 0.7, // Scene 3: Vertical skyscraper curtain-wall reveal
  3: 1.0, // Scene 4: Wide architectural hero composition (tower on right)
};

interface CinematicSkyscraperSceneProps {
  scrollStoryRef: React.MutableRefObject<number>;
  exploded: boolean;
  chapterCommand: { chapter: FilmChapterIndex; nonce: number } | null;
  replayNonce: number;
  onChapterChange: (chapter: FilmChapterIndex) => void;
  onFilmReady: () => void;
}

// Pre-allocated vectors outside render loop for zero GC
const _camPos = new THREE.Vector3();
const _camLook = new THREE.Vector3();
const _curLook = new THREE.Vector3(0.1, 0.1, 0);
const _sunVec = new THREE.Vector3();

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Evaluates the 4-scene architectural film camera path + GSAP ScrollTrigger camera storytelling.
 */
function evaluateCameraRig(
  filmP: number,
  scrollP: number,
  t: number,
  ptrX: number,
  ptrY: number,
  isMobile: boolean,
  reducedMotion: boolean,
  outPos: THREE.Vector3,
  outLook: THREE.Vector3,
) {
  // Keyframe anchors across the 4 cinematic acts:
  // Act 1 (0.00 -> 0.25): Extreme close-up gliding across the hero glass panel & bevels
  const p1x = -0.35 + filmP * 1.4;
  const p1y = -0.15 + filmP * 0.9;
  const p1z = isMobile ? 5.15 : 4.55;
  const l1x = 0.08;
  const l1y = 0.05;
  const l1z = 2.15;

  // Act 2 (0.25 -> 0.55): Dolly back & orbital reveal of assembling building & floating glass panels
  const p2x = -2.25;
  const p2y = 0.45;
  const p2z = isMobile ? 10.6 : 8.65;
  const l2x = 1.65;
  const l2y = 0.25;
  const l2z = -0.6;

  // Act 3 (0.55 -> 0.80): Dramatic upward vertical climb along the soaring glass skyscraper façade
  const act3Local = smoothstep(0.54, 0.82, filmP);
  const p3x = -1.25 + act3Local * 0.4;
  const p3y = -2.1 + act3Local * 5.8;
  const p3z = isMobile ? 8.8 : 6.95;
  const l3x = 2.45;
  const l3y = -0.6 + act3Local * 4.5;
  const l3z = -2.2;

  // Act 4 (0.80 -> 1.00): Monumental wide-angle architectural hero composition
  // Skyscraper sits prominently on the RIGHT half; left side stays deep midnight for hero typography.
  const driftX = reducedMotion ? 0 : Math.sin(t * 0.16) * 0.34;
  const driftY = reducedMotion ? 0 : Math.cos(t * 0.13) * 0.18;
  const p4x = (isMobile ? 0.55 : -1.55) + driftX;
  const p4y = (isMobile ? 0.65 : 0.72) + driftY;
  const p4z = isMobile ? 12.2 : 9.45;
  const l4x = isMobile ? 2.15 : 0.78;
  const l4y = 0.35;
  const l4z = -1.7;

  // Smoothly stitch Act 1 -> Act 2 -> Act 3 -> Act 4
  const b12 = smoothstep(0.2, 0.44, filmP);
  const b23 = smoothstep(0.5, 0.66, filmP);
  const b34 = smoothstep(0.76, 0.96, filmP);

  let cx = THREE.MathUtils.lerp(p1x, p2x, b12);
  let cy = THREE.MathUtils.lerp(p1y, p2y, b12);
  let cz = THREE.MathUtils.lerp(p1z, p2z, b12);

  cx = THREE.MathUtils.lerp(cx, p3x, b23);
  cy = THREE.MathUtils.lerp(cy, p3y, b23);
  cz = THREE.MathUtils.lerp(cz, p3z, b23);

  cx = THREE.MathUtils.lerp(cx, p4x, b34);
  cy = THREE.MathUtils.lerp(cy, p4y, b34);
  cz = THREE.MathUtils.lerp(cz, p4z, b34);

  let lx = THREE.MathUtils.lerp(l1x, l2x, b12);
  let ly = THREE.MathUtils.lerp(l1y, l2y, b12);
  let lz = THREE.MathUtils.lerp(l1z, l2z, b12);

  lx = THREE.MathUtils.lerp(lx, l3x, b23);
  ly = THREE.MathUtils.lerp(ly, l3y, b23);
  lz = THREE.MathUtils.lerp(lz, l3z, b23);

  lx = THREE.MathUtils.lerp(lx, l4x, b34);
  ly = THREE.MathUtils.lerp(ly, l4y, b34);
  lz = THREE.MathUtils.lerp(lz, l4z, b34);

  // Layer GSAP ScrollTrigger storytelling on top when user scrolls:
  // 0.0 -> 0.45: glide inward to inspect exploding IGU & laminated architectural glass construction
  // 0.45 -> 1.0: sweep wide and upward for completed skyscraper curtain-wall finale
  if (scrollP > 0.002) {
    const inspectPhase = smoothstep(0.0, 0.35, scrollP) * (1 - smoothstep(0.48, 0.82, scrollP));
    const finalePhase = smoothstep(0.45, 1.0, scrollP);

    cx += inspectPhase * 1.45 - finalePhase * 0.9;
    cy += inspectPhase * -0.95 + finalePhase * 2.15;
    cz += inspectPhase * -3.05 + finalePhase * 1.6;

    lx += inspectPhase * 0.45 + finalePhase * 0.65;
    ly += inspectPhase * -0.85 + finalePhase * 1.55;
    lz += inspectPhase * 1.45 - finalePhase * 0.5;
  }

  // Subtle dignified mouse parallax
  const parallaxStrength = reducedMotion ? 0 : 1;
  outPos.set(
    cx + ptrX * 0.42 * parallaxStrength,
    cy - ptrY * 0.24 * parallaxStrength,
    cz,
  );
  outLook.set(lx + ptrX * 0.12 * parallaxStrength, ly - ptrY * 0.08 * parallaxStrength, lz);
}

interface InnerSceneProps {
  isSoftwareGl: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  stateRef: React.MutableRefObject<ArchitecturalSceneRefs>;
  onChapterChange: (chapter: FilmChapterIndex) => void;
}

function ArchitecturalFilmWorld({
  isSoftwareGl,
  isMobile,
  reducedMotion,
  stateRef,
  onChapterChange,
}: InnerSceneProps) {
  const skyMat = useMemo(() => createArchitecturalSkyMaterial(), []);
  const materials = useMemo(() => createArchitecturalMaterials(isSoftwareGl), [isSoftwareGl]);
  const sunLightRef = useRef<THREE.DirectionalLight>(null);
  const lastReportedChapterRef = useRef<FilmChapterIndex>(0);

  useEffect(() => {
    return () => {
      skyMat.dispose();
      materials.dispose();
    };
  }, [skyMat, materials]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    const { filmProgress, scrollStory, pointerX, pointerY } = stateRef.current;

    // Report active chapter only when index changes
    const ch: FilmChapterIndex =
      filmProgress < 0.25 ? 0 : filmProgress < 0.56 ? 1 : filmProgress < 0.82 ? 2 : 3;
    if (ch !== lastReportedChapterRef.current) {
      lastReportedChapterRef.current = ch;
      onChapterChange(ch);
    }

    // Update sky dome shader (near-black in Scene 1, reveals atmospheric sky in Scene 3 & 4)
    skyMat.uniforms.uTime.value = t;
    const targetSkyReveal = smoothstep(0.32, 0.78, filmProgress);
    skyMat.uniforms.uReveal.value = THREE.MathUtils.damp(
      skyMat.uniforms.uReveal.value,
      targetSkyReveal,
      3.5,
      delta,
    );

    // Smooth cinematic sunlight traveling across the glass curtain-wall façade
    const sunAngle = 0.58 + (reducedMotion ? 0 : Math.sin(t * 0.14) * 0.28) + scrollStory * 0.35;
    _sunVec.set(Math.cos(sunAngle) * 0.75, 0.36 + Math.sin(t * 0.1) * 0.08, -0.58).normalize();
    skyMat.uniforms.uSunDir.value.copy(_sunVec);

    if (sunLightRef.current) {
      sunLightRef.current.position.set(_sunVec.x * 16, _sunVec.y * 16 + 4, 8.5 + _sunVec.z * 4);
      const sunIntensity = THREE.MathUtils.lerp(1.1, 2.35, targetSkyReveal);
      sunLightRef.current.intensity = THREE.MathUtils.damp(
        sunLightRef.current.intensity,
        sunIntensity,
        3.5,
        delta,
      );
    }

    // Evaluate cinematic camera & apply silky exponential damping
    evaluateCameraRig(
      filmProgress,
      scrollStory,
      t,
      pointerX,
      pointerY,
      isMobile,
      reducedMotion,
      _camPos,
      _camLook,
    );

    const dampSpeed = reducedMotion ? 12 : 3.6;
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, _camPos.x, dampSpeed, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, _camPos.y, dampSpeed, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, _camPos.z, dampSpeed, delta);

    _curLook.x = THREE.MathUtils.damp(_curLook.x, _camLook.x, dampSpeed, delta);
    _curLook.y = THREE.MathUtils.damp(_curLook.y, _camLook.y, dampSpeed, delta);
    _curLook.z = THREE.MathUtils.damp(_curLook.z, _camLook.z, dampSpeed, delta);
    state.camera.lookAt(_curLook);
  });

  return (
    <>
      <fogExp2 attach="fog" args={['#05080F', 0.028]} />

      {/* Custom GLSL Sky & Sunlight Atmosphere Dome */}
      <mesh material={skyMat} scale={[48, 48, 48]}>
        <sphereGeometry args={[1, 32, 24]} />
      </mesh>

      {/* Architectural 3-Point Lighting + Natural Sunlight Sweep */}
      <hemisphereLight args={['#B9DCFA', '#090D16', 0.72]} />
      <directionalLight
        ref={sunLightRef}
        position={[10, 9, 8]}
        intensity={2.2}
        color="#F8FAFC"
        castShadow={!isSoftwareGl}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      <directionalLight position={[-9, 4, 6]} intensity={1.15} color="#7DD3FC" />
      <directionalLight position={[6, -3, -8]} intensity={0.85} color="#A78BFA" />
      <pointLight position={[0.4, 1.5, 4.8]} intensity={8} distance={14} decay={2} color="#BAE6FD" />

      {/* Procedural Architectural Skyline Studio Environment Reflections */}
      <Environment resolution={256} frames={1}>
        {/* Zenith sky softbox */}
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#E2F1FF"
          scale={[18, 6, 1]}
          position={[0, 10, 2]}
          rotation={[Math.PI / 2.1, 0, 0]}
        />
        {/* Cinematic architectural sunlight key strip */}
        <Lightformer
          form="rect"
          intensity={4.5}
          color="#FFFFFF"
          scale={[3.2, 14, 1]}
          position={[9, 4.5, 5]}
          rotation={[0, -Math.PI / 2.8, 0]}
        />
        {/* Cool cyan-silver architectural reflection band (simulating neighboring glass towers) */}
        <Lightformer
          form="rect"
          intensity={2.9}
          color="#7DD3FC"
          scale={[4, 12, 1]}
          position={[-8.5, 2.5, 4]}
          rotation={[0, Math.PI / 3, 0]}
        />
        {/* Subtle soft-violet horizon reflection */}
        <Lightformer
          form="rect"
          intensity={1.7}
          color="#C4B5FD"
          scale={[14, 3.5, 1]}
          position={[2, 1.5, -10]}
        />
        {/* Dark steel urban ground reflection */}
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#475569"
          scale={[20, 10, 1]}
          position={[0, -7, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      </Environment>

      {/* Scene 1 Opening Hero Glass Panel + Volumetric Light Beam */}
      <OpeningGlassMonolith
        materials={materials}
        stateRef={stateRef}
        reducedMotion={reducedMotion}
      />

      {/* Monumental Glass Curtain-Wall Skyscraper (Assembles in Scene 2, Revealed in Scenes 3 & 4) */}
      <SkyscraperTower
        materials={materials}
        stateRef={stateRef}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />

      {/* 6 Distinct Floating Architectural Glass Specimens (IGU, Laminated, Curved, Tempered, Float, Fin) */}
      <FloatingArchitecturalPanels
        materials={materials}
        stateRef={stateRef}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />

      {/* Contextual Distant Skyline Towers for Metropolitan Depth */}
      <SkylineContext materials={materials} stateRef={stateRef} isMobile={isMobile} />

      {/* Grounding Contact Shadow beneath Skyscraper & Floating Panels */}
      {!isSoftwareGl && (
        <ContactShadows
          position={[2.4, -5.82, -1.8]}
          opacity={0.5}
          scale={18}
          blur={2.4}
          far={9}
          color="#020409"
        />
      )}
    </>
  );
}

export function CinematicSkyscraperScene({
  scrollStoryRef,
  exploded,
  chapterCommand,
  replayNonce,
  onChapterChange,
  onFilmReady,
}: CinematicSkyscraperSceneProps) {
  const [probe] = useState<WebGLProbe>(() => probeWebGL());
  const [contextLost, setContextLost] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const activeTweenRef = useRef<gsap.core.Tween | null>(null);

  const sceneRefs = useRef<ArchitecturalSceneRefs>({
    filmProgress: 0,
    scrollStory: 0,
    explodeTarget: 0,
    pointerX: 0,
    pointerY: 0,
  });

  // Keep explode & scroll refs synced cleanly without re-creating Canvas
  useEffect(() => {
    sceneRefs.current.explodeTarget = exploded ? 1 : 0;
  }, [exploded]);

  useEffect(() => {
    let rafId = 0;
    const syncScroll = () => {
      sceneRefs.current.scrollStory = scrollStoryRef.current;
      rafId = requestAnimationFrame(syncScroll);
    };
    rafId = requestAnimationFrame(syncScroll);
    return () => cancelAnimationFrame(rafId);
  }, [scrollStoryRef]);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 768px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setIsMobile(mobileQuery.matches);
      setReducedMotion(motionQuery.matches);
    };
    update();
    mobileQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);
    return () => {
      mobileQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  // Launch the 4-scene architectural opening film using GSAP timeline choreography
  useEffect(() => {
    activeTweenRef.current?.kill();

    if (reducedMotion) {
      sceneRefs.current.filmProgress = 1;
      onChapterChange(3);
      onFilmReady();
      return;
    }

    sceneRefs.current.filmProgress = 0;
    onChapterChange(0);

    // Smooth cinematic 9.8-second architectural film opening through all 4 scenes
    activeTweenRef.current = gsap.to(sceneRefs.current, {
      filmProgress: 1,
      duration: 9.8,
      ease: 'power1.inOut',
      onComplete: () => {
        onChapterChange(3);
        onFilmReady();
      },
    });

    return () => {
      activeTweenRef.current?.kill();
    };
  }, [replayNonce, reducedMotion, onChapterChange, onFilmReady]);

  // Respond to manual chapter selection from the cinema dock
  useEffect(() => {
    if (!chapterCommand) return;
    activeTweenRef.current?.kill();
    const targetP = FILM_CHAPTER_TARGETS[chapterCommand.chapter];
    activeTweenRef.current = gsap.to(sceneRefs.current, {
      filmProgress: targetP,
      duration: reducedMotion ? 0.01 : 1.75,
      ease: 'power3.inOut',
    });
  }, [chapterCommand, reducedMotion]);

  // Subtle global pointer parallax without blocking scroll or clicks
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      sceneRefs.current.pointerX = Math.max(-1, Math.min(1, nx));
      sceneRefs.current.pointerY = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  if (!probe.supported || contextLost) {
    return (
      <div className="relative w-full h-full overflow-hidden bg-[#04060A]">
        <SafeImage
          src={BRAND_ASSETS.commercialFacade}
          alt="Modern architectural glass curtain-wall skyscraper engineered by KL Groups of Industries"
          className="w-full h-full object-cover object-right opacity-85"
          loading="eager"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04060A] via-[#04060A]/75 to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full select-none bg-[#04060A]"
      aria-label="Cinematic 3D architectural glass curtain-wall skyscraper film experience"
    >
      <Canvas
        dpr={probe.isSoftwareGl ? 1 : [1, isMobile ? 1.35 : 1.85]}
        shadows={!probe.isSoftwareGl}
        camera={{ position: [-0.35, -0.15, isMobile ? 5.15 : 4.55], fov: isMobile ? 44 : 38, near: 0.1, far: 120 }}
        gl={{
          antialias: !probe.isSoftwareGl,
          alpha: false,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          const domEl = gl.domElement;
          domEl.addEventListener(
            'webglcontextlost',
            (ev) => {
              ev.preventDefault();
              setContextLost(true);
            },
            false,
          );
          domEl.addEventListener(
            'webglcontextrestored',
            () => {
              setContextLost(false);
            },
            false,
          );
        }}
      >
        <ArchitecturalFilmWorld
          isSoftwareGl={probe.isSoftwareGl}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          stateRef={sceneRefs}
          onChapterChange={onChapterChange}
        />
      </Canvas>
    </div>
  );
}
