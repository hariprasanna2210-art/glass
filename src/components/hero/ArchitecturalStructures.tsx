import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createBeveledPanelGeometry, createCurvedGlassGeometry } from '../../utils/webglProbe';
import {
  createLowIronEdgeMaterial,
  createVolumetricBeamMaterial,
  type ArchitecturalMaterialSuite,
} from './architecturalShaders';

const _dummy = new THREE.Object3D();

export interface ArchitecturalSceneRefs {
  /** 0..1 film timeline progress (0-0.25 Scene 1, 0.25-0.55 Scene 2, 0.55-0.80 Scene 3, 0.80-1.0 Scene 4) */
  filmProgress: number;
  /** 0..1 GSAP ScrollTrigger scroll storytelling progress */
  scrollStory: number;
  /** Manual explode toggle (0 or 1) combined with scroll construction inspection */
  explodeTarget: number;
  /** Pointer parallax (-1..1) */
  pointerX: number;
  pointerY: number;
}

interface SharedProps {
  materials: ArchitecturalMaterialSuite;
  stateRef: React.MutableRefObject<ArchitecturalSceneRefs>;
  isMobile: boolean;
  reducedMotion: boolean;
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Scene 1 Opening Hero Glass Panel + Volumetric Light Beam.
 * Emerges from near-black darkness at extreme close-up, then docks seamlessly into
 * the floating architectural showcase as the camera dollies back.
 */
export function OpeningGlassMonolith({
  materials,
  stateRef,
  reducedMotion,
}: Omit<SharedProps, 'isMobile'>) {
  const groupRef = useRef<THREE.Group>(null);
  const beamRef = useRef<THREE.Mesh>(null);
  const edgeMat = useMemo(() => createLowIronEdgeMaterial(), []);
  const beamMat = useMemo(() => createVolumetricBeamMaterial(), []);

  const geos = useMemo(() => {
    const mainPane = createBeveledPanelGeometry(2.15, 3.35, 0.095, 0.025);
    const edgeFrame = new THREE.EdgesGeometry(mainPane, 24);
    // Thin outer edge rim shell to catch authentic blue-green low-iron edge refraction
    const rimH = new THREE.BoxGeometry(2.18, 0.022, 0.112);
    const rimV = new THREE.BoxGeometry(0.022, 3.38, 0.112);
    const clampCap = new THREE.CylinderGeometry(0.044, 0.044, 0.15, 18);
    const beamPlane = new THREE.PlaneGeometry(4.4, 9.2);
    return { mainPane, edgeFrame, rimH, rimV, clampCap, beamPlane };
  }, []);

  useEffect(() => {
    return () => {
      edgeMat.dispose();
      beamMat.dispose();
      Object.values(geos).forEach((g) => g.dispose());
    };
  }, [edgeMat, beamMat, geos]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    const { filmProgress, scrollStory, pointerX, pointerY } = stateRef.current;

    edgeMat.uniforms.uTime.value = t;
    beamMat.uniforms.uTime.value = t;

    // Scene 1 volumetric light beam peaks during 0.02 -> 0.24 then fades softly into sunlight
    const beamVis =
      smoothstep(0.0, 0.09, filmProgress) * (1 - smoothstep(0.24, 0.44, filmProgress));
    beamMat.uniforms.uOpacity.value = THREE.MathUtils.damp(
      beamMat.uniforms.uOpacity.value,
      beamVis * 0.78,
      5,
      delta,
    );

    if (beamRef.current) {
      beamRef.current.visible = beamMat.uniforms.uOpacity.value > 0.01;
      beamRef.current.position.x = -0.35 + Math.sin(t * 0.35) * 0.28 + filmProgress * 1.4;
      beamRef.current.rotation.z = -0.36 + Math.sin(t * 0.2) * 0.03;
    }

    // Hero panel emerges in Scene 1 at center-front, then glides to foreground right-flank specimen position
    const toStage = smoothstep(0.22, 0.56, filmProgress);
    const scrollShift = smoothstep(0.0, 0.65, scrollStory);

    const targetX = THREE.MathUtils.lerp(0.05, 0.45, toStage) - scrollShift * 0.55;
    const targetY =
      THREE.MathUtils.lerp(-0.35, 0.42, smoothstep(0.0, 0.2, filmProgress)) +
      toStage * 0.35 +
      Math.sin(t * 0.45) * 0.06;
    const targetZ = THREE.MathUtils.lerp(2.4, 2.75, toStage) + scrollShift * 0.75;
    const targetRotY =
      THREE.MathUtils.lerp(0.18, -0.42, toStage) + pointerX * 0.09 + Math.sin(t * 0.26) * 0.04;
    const targetRotX = -pointerY * 0.045 + Math.cos(t * 0.22) * 0.018;
    const targetScale = THREE.MathUtils.lerp(1.06, 0.58, toStage);

    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, targetX, 4.2, delta);
      groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, targetY, 4.2, delta);
      groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, targetZ, 4.2, delta);
      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 4.2, delta);
      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetRotX, 4.2, delta);
      const s = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 4.2, delta);
      groupRef.current.scale.setScalar(s);
    }
  });

  return (
    <>
      {/* Scene 1 Volumetric Opening Beam */}
      <mesh
        ref={beamRef}
        geometry={geos.beamPlane}
        material={beamMat}
        position={[-0.2, 0.7, 2.05]}
        rotation={[0, 0.14, -0.36]}
      />

      {/* Opening Heavy Tempered Low-Iron Architectural Glass Panel */}
      <group ref={groupRef} position={[0.05, -0.35, 2.4]}>
        <mesh geometry={geos.mainPane} material={materials.temperedHeroGlass} renderOrder={4} />

        {/* Low-iron blue-green polished edge highlights */}
        <mesh geometry={geos.rimH} material={edgeMat} position={[0, 1.685, 0]} renderOrder={5} />
        <mesh geometry={geos.rimH} material={edgeMat} position={[0, -1.685, 0]} renderOrder={5} />
        <mesh geometry={geos.rimV} material={edgeMat} position={[1.085, 0, 0]} renderOrder={5} />
        <mesh geometry={geos.rimV} material={edgeMat} position={[-1.085, 0, 0]} renderOrder={5} />

        {/* Anodized Architectural Head & Base Shoes */}
        <mesh position={[0, -1.7, 0]} material={materials.anodizedMullion}>
          <boxGeometry args={[2.22, 0.08, 0.17]} />
        </mesh>
        <mesh position={[0, 1.7, 0]} material={materials.anodizedMullion}>
          <boxGeometry args={[2.2, 0.048, 0.135]} />
        </mesh>

        {/* Four Brushed Stainless Architectural Spider Bolts */}
        {[-0.84, 0.84].map((x) =>
          [-1.22, 1.22].map((y) => (
            <mesh
              key={`hero-spider-${x}-${y}`}
              geometry={geos.clampCap}
              material={materials.brushedSteel}
              position={[x, y, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            />
          )),
        )}
      </group>
    </>
  );
}

interface PanelSlot {
  x: number;
  y: number;
  z: number;
  rotY: number;
  width: number;
  height: number;
  delay: number;
  offsetDirX: number;
  offsetDirZ: number;
}

/**
 * Monumental Modern Glass Curtain-Wall Skyscraper.
 * Built as a true multi-part architectural structure:
 * - Dark structural concrete core & 16 interior floor slabs (visible through glass)
 * - Recessed silver-blue interior linear ceiling lighting
 * - Exterior dark anodized vertical mullions & horizontal transoms
 * - 120+ Instanced curtain-wall glass panels that slide precisely into structural bays in Scene 2
 * - Curved architectural glass corner atrium + structural glass entrance fins + rooftop parapet crown
 */
export function SkyscraperTower({ materials, stateRef, isMobile, reducedMotion }: SharedProps) {
  const towerRootRef = useRef<THREE.Group>(null);
  const frameGroupRef = useRef<THREE.Group>(null);
  const glassInstancesRef = useRef<THREE.InstancedMesh>(null);
  const curvedCornerRef = useRef<THREE.Mesh>(null);

  const floors = isMobile ? 12 : 16;
  const floorHeight = 0.72;
  const towerHeight = floors * floorHeight;
  const towerWidth = 3.6;
  const towerDepth = 2.85;
  const colsFront = 5;
  const colsSide = 4;

  // Build deterministic curtain-wall bay positions around front (-Z/ +Z facing viewer) & left/right faces
  const panelSlots = useMemo<PanelSlot[]>(() => {
    const slots: PanelSlot[] = [];
    const colWFront = towerWidth / colsFront;
    const colWSide = towerDepth / colsSide;

    for (let f = 0; f < floors; f++) {
      const y = f * floorHeight + floorHeight * 0.5;
      const floorRatio = f / floors;

      // Front façade (+Z facing camera)
      for (let c = 0; c < colsFront; c++) {
        const x = -towerWidth / 2 + colWFront * (c + 0.5);
        slots.push({
          x,
          y,
          z: towerDepth / 2 + 0.03,
          rotY: 0,
          width: colWFront - 0.055,
          height: floorHeight - 0.05,
          delay: floorRatio * 0.52 + (c / colsFront) * 0.16,
          offsetDirX: (c - (colsFront - 1) / 2) * 0.55,
          offsetDirZ: 2.3 + (c % 2) * 0.65,
        });
      }

      // Left façade (-X facing hero typography / camera angle)
      for (let c = 0; c < colsSide; c++) {
        const z = -towerDepth / 2 + colWSide * (c + 0.5);
        slots.push({
          x: -towerWidth / 2 - 0.03,
          y,
          z,
          rotY: -Math.PI / 2,
          width: colWSide - 0.055,
          height: floorHeight - 0.05,
          delay: floorRatio * 0.52 + (c / colsSide) * 0.16 + 0.06,
          offsetDirX: -2.25 - (c % 2) * 0.55,
          offsetDirZ: (c - (colsSide - 1) / 2) * 0.45,
        });
      }

      // Right façade (+X)
      for (let c = 0; c < colsSide; c++) {
        const z = -towerDepth / 2 + colWSide * (c + 0.5);
        slots.push({
          x: towerWidth / 2 + 0.03,
          y,
          z,
          rotY: Math.PI / 2,
          width: colWSide - 0.055,
          height: floorHeight - 0.05,
          delay: floorRatio * 0.52 + (c / colsSide) * 0.16 + 0.1,
          offsetDirX: 2.25,
          offsetDirZ: 0.25,
        });
      }
    }
    return slots;
  }, [floors]);

  const geos = useMemo(() => {
    const unitPane = new THREE.BoxGeometry(1, 1, 0.045);
    const curvedCorner = createCurvedGlassGeometry(0.46, 0.06, towerHeight * 0.94, Math.PI * 0.5);
    const lobbyFin = createBeveledPanelGeometry(0.42, floorHeight * 2.2, 0.06, 0.015);
    return { unitPane, curvedCorner, lobbyFin };
  }, [towerHeight]);

  useEffect(() => {
    return () => {
      Object.values(geos).forEach((g) => g.dispose());
    };
  }, [geos]);

  // Structural mullion coordinates
  const mullionPositions = useMemo(() => {
    const vertsFront: number[] = [];
    const colWFront = towerWidth / colsFront;
    for (let c = 0; c <= colsFront; c++) {
      vertsFront.push(-towerWidth / 2 + c * colWFront);
    }
    const vertsSide: number[] = [];
    const colWSide = towerDepth / colsSide;
    for (let c = 0; c <= colsSide; c++) {
      vertsSide.push(-towerDepth / 2 + c * colWSide);
    }
    return { vertsFront, vertsSide };
  }, []);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const { filmProgress, scrollStory } = stateRef.current;

    // Structural frame rises smoothly at start of Scene 2 (filmProgress 0.20 -> 0.44)
    const frameBuild = smoothstep(0.18, 0.42, filmProgress);
    if (frameGroupRef.current) {
      const targetScaleY = Math.max(0.001, frameBuild);
      frameGroupRef.current.scale.y = THREE.MathUtils.damp(
        frameGroupRef.current.scale.y,
        targetScaleY,
        4.8,
        delta,
      );
      frameGroupRef.current.visible = frameGroupRef.current.scale.y > 0.01;
    }

    // Curtain-wall glass panels glide with architectural precision into structural mullion bays
    // Also responds slightly to scrollStory (subtle architectural breathing/reassembly)
    const assemblyMaster = smoothstep(0.24, 0.64, filmProgress);
    const scrollOpen =
      smoothstep(0.18, 0.42, scrollStory) * (1 - smoothstep(0.55, 0.85, scrollStory)) * 0.22;

    if (glassInstancesRef.current) {
      for (let i = 0; i < panelSlots.length; i++) {
        const slot = panelSlots[i];
        const localT = smoothstep(slot.delay * 0.65, slot.delay * 0.65 + 0.34, assemblyMaster);
        const eased = 1 - Math.pow(1 - localT, 3);
        const detach = 1 - eased + scrollOpen * (0.4 + (i % 3) * 0.25);

        const px = slot.x + slot.offsetDirX * detach;
        const py = slot.y + detach * 0.45;
        const pz = slot.z + slot.offsetDirZ * detach;
        const scaleFactor = localT > 0.01 ? 0.35 + 0.65 * eased : 0.0001;

        _dummy.position.set(px, py, pz);
        _dummy.rotation.set(0, slot.rotY + detach * 0.12, 0);
        _dummy.scale.set(slot.width * scaleFactor, slot.height * scaleFactor, 1);
        _dummy.updateMatrix();
        glassInstancesRef.current.setMatrixAt(i, _dummy.matrix);
      }
      glassInstancesRef.current.instanceMatrix.needsUpdate = true;
    }

    if (curvedCornerRef.current) {
      const cReveal = smoothstep(0.38, 0.68, filmProgress);
      curvedCornerRef.current.scale.y = THREE.MathUtils.damp(
        curvedCornerRef.current.scale.y,
        Math.max(0.001, cReveal),
        4.5,
        delta,
      );
      curvedCornerRef.current.visible = curvedCornerRef.current.scale.y > 0.02;
    }

    if (towerRootRef.current) {
      const subtleTurn = reducedMotion ? 0 : scrollStory * 0.24;
      towerRootRef.current.rotation.y = THREE.MathUtils.damp(
        towerRootRef.current.rotation.y,
        -0.46 + subtleTurn,
        3.5,
        delta,
      );
    }
  });

  return (
    <group
      ref={towerRootRef}
      position={[2.75, -5.6, -2.55]}
      rotation={[0, -0.46, 0]}
    >
      {/* Structural Steel & Concrete Architectural Core (scales upward smoothly in Scene 2) */}
      <group ref={frameGroupRef} scale={[1, 0.001, 1]}>
        {/* Interior Central Elevator/Structural Core */}
        <mesh
          position={[0, towerHeight / 2, 0]}
          material={materials.structuralConcrete}
          receiveShadow
          castShadow
        >
          <boxGeometry args={[towerWidth * 0.56, towerHeight - 0.1, towerDepth * 0.54]} />
        </mesh>

        {/* Ground Plinth Base */}
        <mesh position={[0, -0.25, 0]} material={materials.structuralConcrete} receiveShadow>
          <boxGeometry args={[towerWidth + 1.2, 0.5, towerDepth + 1.2]} />
        </mesh>

        {/* Architectural Floor Slabs & Recessed Interior Lighting Visible Through Glass */}
        {Array.from({ length: floors + 1 }, (_, idx) => {
          const y = idx * floorHeight;
          const isCrown = idx === floors;
          const isSkyTerrace = idx === Math.floor(floors * 0.72);
          return (
            <group key={`slab-${idx}`} position={[0, y, 0]}>
              <mesh material={materials.interiorAtriumSlab}>
                <boxGeometry
                  args={[
                    isSkyTerrace ? towerWidth + 0.36 : towerWidth - 0.04,
                    isCrown ? 0.18 : 0.075,
                    isSkyTerrace ? towerDepth + 0.36 : towerDepth - 0.04,
                  ]}
                />
              </mesh>
              {/* Horizontal anodized aluminum transom bar */}
              <mesh
                position={[0, 0, towerDepth / 2 + 0.04]}
                material={materials.anodizedMullion}
              >
                <boxGeometry args={[towerWidth + 0.08, 0.045, 0.07]} />
              </mesh>
              <mesh
                position={[-towerWidth / 2 - 0.04, 0, 0]}
                material={materials.anodizedMullion}
              >
                <boxGeometry args={[0.07, 0.045, towerDepth + 0.08]} />
              </mesh>
              {/* Subtle recessed architectural floor light visible through transparent glass */}
              {!isCrown && idx > 0 && idx % 2 === 0 && (
                <mesh position={[0, -0.045, towerDepth * 0.34]} material={materials.interiorLightStrip}>
                  <boxGeometry args={[towerWidth * 0.78, 0.018, 0.06]} />
                </mesh>
              )}
            </group>
          );
        })}

        {/* Vertical Exterior Anodized Aluminum Curtain-Wall Mullions (Front) */}
        {mullionPositions.vertsFront.map((x, idx) => (
          <mesh
            key={`mullion-f-${idx}`}
            position={[x, towerHeight / 2, towerDepth / 2 + 0.05]}
            material={materials.anodizedMullion}
          >
            <boxGeometry args={[0.052, towerHeight + 0.4, 0.09]} />
          </mesh>
        ))}

        {/* Vertical Mullions (Left & Right) */}
        {mullionPositions.vertsSide.map((z, idx) => (
          <group key={`mullion-s-${idx}`}>
            <mesh
              position={[-towerWidth / 2 - 0.05, towerHeight / 2, z]}
              material={materials.anodizedMullion}
            >
              <boxGeometry args={[0.09, towerHeight + 0.4, 0.052]} />
            </mesh>
            <mesh
              position={[towerWidth / 2 + 0.05, towerHeight / 2, z]}
              material={materials.anodizedMullion}
            >
              <boxGeometry args={[0.09, towerHeight + 0.4, 0.052]} />
            </mesh>
          </group>
        ))}

        {/* Rooftop Architectural Parapet Crown & Brushed Steel Accent Fin */}
        <mesh position={[0, towerHeight + 0.42, towerDepth / 2]} material={materials.anodizedMullion}>
          <boxGeometry args={[towerWidth + 0.14, 0.72, 0.08]} />
        </mesh>
        <mesh position={[-towerWidth / 2, towerHeight + 0.42, 0]} material={materials.anodizedMullion}>
          <boxGeometry args={[0.08, 0.72, towerDepth + 0.14]} />
        </mesh>
        <mesh position={[0, towerHeight + 0.82, towerDepth / 2 + 0.02]} material={materials.brushedSteel}>
          <boxGeometry args={[towerWidth + 0.16, 0.035, 0.09]} />
        </mesh>

        {/* Double-Height Lobby Structural Glass Fins */}
        {[-1.1, 0, 1.1].map((x) => (
          <mesh
            key={`lobby-fin-${x}`}
            geometry={geos.lobbyFin}
            material={materials.structuralFinGlass}
            position={[x, floorHeight * 1.1, towerDepth / 2 + 0.28]}
            rotation={[0, Math.PI / 2, 0]}
          />
        ))}
      </group>

      {/* Curved Architectural Glass Corner Atrium Feature */}
      <mesh
        ref={curvedCornerRef}
        geometry={geos.curvedCorner}
        material={materials.curvedFacadeGlass}
        position={[-towerWidth / 2 + 0.12, towerHeight * 0.48, towerDepth / 2 - 0.12]}
        rotation={[0, -Math.PI * 0.75, 0]}
        renderOrder={2}
      />

      {/* Instanced Animated Curtain-Wall Glass Panels */}
      <instancedMesh
        ref={glassInstancesRef}
        args={[geos.unitPane, materials.curtainWallGlass, panelSlots.length]}
        frustumCulled={false}
        renderOrder={1}
      />
    </group>
  );
}

/**
 * Collection of 6 additional floating architectural glass specimens at layered depths:
 * - Insulated Double-Glazed Unit (IGU) with aluminum thermal spacer (explodable layers)
 * - Laminated Safety Glass (dual panes + optical PVB interlayer, explodable layers)
 * - Curved Bent Architectural Glass Panel
 * - Tall Curtain-Wall Façade Sheet
 * - Wide Low-Iron Float Glass Sheet
 * - Heavy Structural Glass Fin
 */
export function FloatingArchitecturalPanels({
  materials,
  stateRef,
  isMobile,
  reducedMotion,
}: SharedProps) {
  const containerRef = useRef<THREE.Group>(null);
  const iguOuterRef = useRef<THREE.Mesh>(null);
  const iguSpacerRef = useRef<THREE.Group>(null);
  const iguInnerRef = useRef<THREE.Mesh>(null);

  const lamFrontRef = useRef<THREE.Mesh>(null);
  const lamPvbRef = useRef<THREE.Mesh>(null);
  const lamBackRef = useRef<THREE.Mesh>(null);

  const curvedRef = useRef<THREE.Mesh>(null);
  const tallFacadeRef = useRef<THREE.Group>(null);
  const floatSheetRef = useRef<THREE.Group>(null);
  const finRef = useRef<THREE.Mesh>(null);

  const explodeValRef = useRef(0);
  const edgeMat = useMemo(() => createLowIronEdgeMaterial(), []);

  const geos = useMemo(() => {
    const iguPane = createBeveledPanelGeometry(1.42, 0.96, 0.042, 0.018);
    const lamPane = createBeveledPanelGeometry(0.92, 1.56, 0.038, 0.018);
    const lamPvb = new THREE.BoxGeometry(0.89, 1.53, 0.016);
    const curvedPanel = createCurvedGlassGeometry(1.15, 0.055, 1.85, Math.PI * 0.42);
    const tallFacade = createBeveledPanelGeometry(0.84, 2.35, 0.055, 0.02);
    const floatWide = createBeveledPanelGeometry(1.62, 0.92, 0.048, 0.02);
    const structuralFin = createBeveledPanelGeometry(0.55, 2.1, 0.095, 0.015);
    return { iguPane, lamPane, lamPvb, curvedPanel, tallFacade, floatWide, structuralFin };
  }, []);

  useEffect(() => {
    return () => {
      edgeMat.dispose();
      Object.values(geos).forEach((g) => g.dispose());
    };
  }, [edgeMat, geos]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    const { filmProgress, scrollStory, explodeTarget, pointerX, pointerY } = stateRef.current;

    edgeMat.uniforms.uTime.value = t;

    // Panels appear smoothly during Scene 2 (0.24 -> 0.50)
    const appear = smoothstep(0.22, 0.48, filmProgress);
    // Scroll storytelling automatically explodes multi-pane IGU & Laminated units during 0.08..0.45
    const scrollExplode =
      smoothstep(0.06, 0.28, scrollStory) * (1 - smoothstep(0.55, 0.85, scrollStory));
    const targetExplode = Math.max(explodeTarget, scrollExplode);
    explodeValRef.current = THREE.MathUtils.damp(explodeValRef.current, targetExplode, 4.5, delta);
    const ex = explodeValRef.current;

    if (containerRef.current) {
      const s = THREE.MathUtils.damp(containerRef.current.scale.x, Math.max(0.001, appear), 3.8, delta);
      containerRef.current.scale.setScalar(s);
      containerRef.current.visible = s > 0.01;
      containerRef.current.rotation.y = THREE.MathUtils.damp(
        containerRef.current.rotation.y,
        pointerX * 0.08,
        3.2,
        delta,
      );
      containerRef.current.rotation.x = THREE.MathUtils.damp(
        containerRef.current.rotation.x,
        -pointerY * 0.04,
        3.2,
        delta,
      );
    }

    // Explodable Double-Glazed IGU construction (outer pane, aluminum thermal spacer, inner pane)
    if (iguOuterRef.current) iguOuterRef.current.position.z = 0.065 + ex * 0.26;
    if (iguSpacerRef.current) iguSpacerRef.current.position.z = 0;
    if (iguInnerRef.current) iguInnerRef.current.position.z = -0.065 - ex * 0.26;

    // Explodable Laminated Glass construction (front pane, PVB acoustic interlayer, rear pane)
    if (lamFrontRef.current) lamFrontRef.current.position.z = 0.042 + ex * 0.22;
    if (lamPvbRef.current) lamPvbRef.current.position.z = 0;
    if (lamBackRef.current) lamBackRef.current.position.z = -0.042 - ex * 0.22;

    if (curvedRef.current) {
      curvedRef.current.rotation.y = -0.78 + Math.sin(t * 0.22) * 0.1;
      curvedRef.current.position.y = 1.65 + Math.sin(t * 0.42) * 0.11;
    }

    if (tallFacadeRef.current) {
      tallFacadeRef.current.position.y = -0.35 + Math.cos(t * 0.38) * 0.1;
      tallFacadeRef.current.rotation.y = -0.32 + Math.sin(t * 0.24) * 0.06;
    }

    if (floatSheetRef.current) {
      floatSheetRef.current.position.y = 2.05 + Math.sin(t * 0.34 + 1.4) * 0.1;
      floatSheetRef.current.rotation.y = 0.38 + Math.cos(t * 0.21) * 0.05;
    }

    if (finRef.current) {
      finRef.current.position.y = -1.35 + Math.cos(t * 0.36 + 2.2) * 0.09;
      finRef.current.rotation.y = 0.55 + Math.sin(t * 0.19) * 0.08;
    }
  });

  return (
    <group ref={containerRef} scale={[0.001, 0.001, 0.001]}>
      {/* 1. Insulated Double-Glazed Unit (IGU) — Fore-Right Hero Showcase */}
      <group position={[1.55, -0.92, 1.55]} rotation={[0.05, -0.44, 0.02]}>
        <mesh ref={iguOuterRef} geometry={geos.iguPane} material={materials.curtainWallGlass} renderOrder={4} />
        <group ref={iguSpacerRef}>
          {/* Perimeter brushed aluminum thermal spacer frame */}
          <mesh position={[0, 0.44, 0]} material={materials.spacerAluminum}>
            <boxGeometry args={[1.34, 0.036, 0.078]} />
          </mesh>
          <mesh position={[0, -0.44, 0]} material={materials.spacerAluminum}>
            <boxGeometry args={[1.34, 0.036, 0.078]} />
          </mesh>
          <mesh position={[-0.66, 0, 0]} material={materials.spacerAluminum}>
            <boxGeometry args={[0.036, 0.88, 0.078]} />
          </mesh>
          <mesh position={[0.66, 0, 0]} material={materials.spacerAluminum}>
            <boxGeometry args={[0.036, 0.88, 0.078]} />
          </mesh>
        </group>
        <mesh ref={iguInnerRef} geometry={geos.iguPane} material={materials.lowIronClearGlass} renderOrder={3} />
      </group>

      {/* 2. Laminated Architectural Safety Glass (Dual Panes + PVB Interlayer) */}
      <group position={[0.18, -1.05, 0.72]} rotation={[-0.04, 0.32, -0.02]}>
        <mesh ref={lamFrontRef} geometry={geos.lamPane} material={materials.lowIronClearGlass} renderOrder={4} />
        <mesh ref={lamPvbRef} geometry={geos.lamPvb} material={materials.laminatedInterlayer} renderOrder={3} />
        <mesh ref={lamBackRef} geometry={geos.lamPane} material={materials.lowIronClearGlass} renderOrder={2} />
      </group>

      {/* 3. Curved Architectural Bent Glass Panel */}
      <mesh
        ref={curvedRef}
        geometry={geos.curvedPanel}
        material={materials.curvedFacadeGlass}
        position={[0.72, 1.65, 0.42]}
        rotation={[0.04, -0.78, 0]}
        renderOrder={4}
      />

      {/* 4. Tall Curtain-Wall Façade Panel with Anodized Transom Clamps */}
      {!isMobile && (
        <group ref={tallFacadeRef} position={[4.55, -0.35, 0.52]} rotation={[0, -0.32, 0]}>
          <mesh geometry={geos.tallFacade} material={materials.lowIronClearGlass} renderOrder={4} />
          <mesh position={[0, 1.18, 0]} material={materials.anodizedMullion}>
            <boxGeometry args={[0.88, 0.05, 0.095]} />
          </mesh>
          <mesh position={[0, -1.18, 0]} material={materials.anodizedMullion}>
            <boxGeometry args={[0.88, 0.05, 0.095]} />
          </mesh>
          <mesh position={[0.425, 0, 0]} material={edgeMat} renderOrder={5}>
            <boxGeometry args={[0.014, 2.34, 0.062]} />
          </mesh>
        </group>
      )}

      {/* 5. Wide Low-Iron Float Glass Sheet */}
      {!isMobile && (
        <group ref={floatSheetRef} position={[3.35, 2.05, 0.95]} rotation={[0.06, 0.38, -0.04]}>
          <mesh geometry={geos.floatWide} material={materials.temperedHeroGlass} renderOrder={4} />
          <mesh position={[0, -0.465, 0]} material={edgeMat} renderOrder={5}>
            <boxGeometry args={[1.62, 0.015, 0.058]} />
          </mesh>
        </group>
      )}

      {/* 6. Heavy Structural Glass Fin */}
      <mesh
        ref={finRef}
        geometry={geos.structuralFin}
        material={materials.structuralFinGlass}
        position={[3.85, -1.35, 1.65]}
        rotation={[0, 0.55, 0]}
        renderOrder={4}
      />
    </group>
  );
}

/**
 * Contextual Distant Architectural Skyline Towers + Ground Reflection Plinth.
 * Adds atmospheric perspective and authentic metropolitan skyscraper scale in Scenes 3 & 4.
 */
export function SkylineContext({ materials, stateRef, isMobile }: Omit<SharedProps, 'reducedMotion'>) {
  const skylineRef = useRef<THREE.Group>(null);

  const towers = useMemo(
    () => [
      { pos: [7.6, -2.1, -8.5] as [number, number, number], size: [2.8, 10.5, 2.4] as [number, number, number] },
      { pos: [11.2, -3.4, -12.0] as [number, number, number], size: [3.2, 8.2, 2.8] as [number, number, number] },
      { pos: [-2.4, -3.6, -11.5] as [number, number, number], size: [2.6, 8.6, 2.5] as [number, number, number] },
      { pos: [4.2, -4.0, -14.5] as [number, number, number], size: [3.5, 9.8, 3.0] as [number, number, number] },
      { pos: [8.8, -4.5, -5.2] as [number, number, number], size: [2.1, 6.2, 2.0] as [number, number, number] },
    ],
    [],
  );

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const reveal = smoothstep(0.45, 0.78, stateRef.current.filmProgress);
    if (skylineRef.current) {
      const targetY = THREE.MathUtils.lerp(-3.5, 0, reveal);
      skylineRef.current.position.y = THREE.MathUtils.damp(skylineRef.current.position.y, targetY, 3.2, delta);
      skylineRef.current.visible = reveal > 0.02;
    }
  });

  if (isMobile) return null;

  return (
    <group ref={skylineRef} position={[0, -3.5, 0]}>
      {towers.map((t, i) => (
        <mesh
          key={`ctx-tower-${i}`}
          position={t.pos}
          material={materials.contextTowerGlass}
        >
          <boxGeometry args={t.size} />
        </mesh>
      ))}
    </group>
  );
}
