import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import type { GlassSpecimenStyle } from '../data/products';
import {
  createBeveledPanelGeometry,
  createCurvedGlassGeometry,
  probeWebGL,
  type WebGLProbe,
} from '../utils/webglProbe';
import { GlassSpecimenVisual } from './GlassSpecimenVisual';

interface SpecimenSpec {
  color: string;
  attenuation: string;
  roughness: number;
  metalness: number;
  transmission: number;
  iridescence: number;
  layers: 1 | 2;
  kind: 'standard' | 'igu' | 'laminated' | 'fluted' | 'curved' | 'mirror';
}

const SPECIMEN_CONFIGS: Record<GlassSpecimenStyle, SpecimenSpec> = {
  'clear-float': {
    color: '#E6F5FF',
    attenuation: '#38BDF8',
    roughness: 0.03,
    metalness: 0.02,
    transmission: 0.94,
    iridescence: 0.4,
    layers: 1,
    kind: 'standard',
  },
  'tinted-blue': {
    color: '#38BDF8',
    attenuation: '#0369A1',
    roughness: 0.04,
    metalness: 0.04,
    transmission: 0.84,
    iridescence: 0.55,
    layers: 1,
    kind: 'standard',
  },
  'reflective-silver': {
    color: '#CBD5E1',
    attenuation: '#38BDF8',
    roughness: 0.05,
    metalness: 0.62,
    transmission: 0.35,
    iridescence: 0.7,
    layers: 1,
    kind: 'mirror',
  },
  'toughened-safety': {
    color: '#DCEEFF',
    attenuation: '#38BDF8',
    roughness: 0.03,
    metalness: 0.03,
    transmission: 0.92,
    iridescence: 0.85,
    layers: 1,
    kind: 'standard',
  },
  'laminated-acoustic': {
    color: '#DBEAFE',
    attenuation: '#60A5FA',
    roughness: 0.04,
    metalness: 0.02,
    transmission: 0.88,
    iridescence: 0.6,
    layers: 2,
    kind: 'laminated',
  },
  'insulated-igu': {
    color: '#CFFAFE',
    attenuation: '#0EA5E9',
    roughness: 0.03,
    metalness: 0.02,
    transmission: 0.92,
    iridescence: 0.65,
    layers: 2,
    kind: 'igu',
  },
  'low-e-coating': {
    color: '#CCFBF1',
    attenuation: '#14B8A6',
    roughness: 0.04,
    metalness: 0.08,
    transmission: 0.88,
    iridescence: 0.95,
    layers: 2,
    kind: 'igu',
  },
  'frosted-satin': {
    color: '#E2E8F0',
    attenuation: '#94A3B8',
    roughness: 0.42,
    metalness: 0.02,
    transmission: 0.75,
    iridescence: 0.25,
    layers: 1,
    kind: 'standard',
  },
  'patterned-fluted': {
    color: '#FEF3C7',
    attenuation: '#F59E0B',
    roughness: 0.08,
    metalness: 0.02,
    transmission: 0.88,
    iridescence: 0.55,
    layers: 1,
    kind: 'fluted',
  },
  'textured-cathedral': {
    color: '#FDE68A',
    attenuation: '#D97706',
    roughness: 0.22,
    metalness: 0.04,
    transmission: 0.82,
    iridescence: 0.75,
    layers: 1,
    kind: 'fluted',
  },
  'decorative-etched': {
    color: '#E0F2FE',
    attenuation: '#38BDF8',
    roughness: 0.26,
    metalness: 0.04,
    transmission: 0.8,
    iridescence: 0.7,
    layers: 1,
    kind: 'standard',
  },
  'coloured-lacquered': {
    color: '#F59E0B',
    attenuation: '#B45309',
    roughness: 0.06,
    metalness: 0.12,
    transmission: 0.2,
    iridescence: 0.45,
    layers: 1,
    kind: 'standard',
  },
  'mirror-silver': {
    color: '#F8FAFC',
    attenuation: '#94A3B8',
    roughness: 0.03,
    metalness: 0.96,
    transmission: 0,
    iridescence: 0.2,
    layers: 1,
    kind: 'mirror',
  },
  'custom-bent': {
    color: '#D8F3FF',
    attenuation: '#38BDF8',
    roughness: 0.04,
    metalness: 0.03,
    transmission: 0.9,
    iridescence: 0.9,
    layers: 1,
    kind: 'curved',
  },
  'special-application': {
    color: '#D1FAE5',
    attenuation: '#10B981',
    roughness: 0.05,
    metalness: 0.04,
    transmission: 0.88,
    iridescence: 0.85,
    layers: 2,
    kind: 'laminated',
  },
};

interface SlabMeshProps {
  styleType: GlassSpecimenStyle;
  exploded: boolean;
  isSoftwareGl: boolean;
  dragYawRef: React.MutableRefObject<number>;
  dragPitchRef: React.MutableRefObject<number>;
}

function InteractiveGlassSlab({
  styleType,
  exploded,
  isSoftwareGl,
  dragYawRef,
  dragPitchRef,
}: SlabMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const frontPaneRef = useRef<THREE.Mesh>(null);
  const backPaneRef = useRef<THREE.Mesh>(null);
  const interlayerRef = useRef<THREE.Mesh>(null);
  const spec = SPECIMEN_CONFIGS[styleType];

  const geometries = useMemo(() => {
    const standardPane = createBeveledPanelGeometry(1.9, 2.5, 0.11, 0.04);
    const thinPane = createBeveledPanelGeometry(1.86, 2.46, 0.075, 0.035);
    const curvedPane = createCurvedGlassGeometry(1.35, 0.09, 2.42, Math.PI * 0.56);
    const fluteRib = new THREE.CylinderGeometry(0.065, 0.065, 2.42, 16);
    return { standardPane, thinPane, curvedPane, fluteRib };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  const materials = useMemo(() => {
    const mainGlass = new THREE.MeshPhysicalMaterial({
      color: spec.color,
      roughness: spec.roughness,
      metalness: isSoftwareGl ? Math.max(spec.metalness, 0.15) : spec.metalness,
      transmission: isSoftwareGl ? 0 : spec.transmission,
      transparent: spec.transmission > 0,
      opacity: isSoftwareGl && spec.transmission > 0 ? 0.58 : 1,
      ior: 1.54,
      thickness: 1.1,
      attenuationColor: new THREE.Color(spec.attenuation),
      attenuationDistance: 1.5,
      iridescence: spec.iridescence,
      iridescenceIOR: 1.38,
      iridescenceThicknessRange: [160, 580],
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.85,
      depthWrite: !isSoftwareGl || spec.transmission === 0,
    });

    const spacerMetal = new THREE.MeshPhysicalMaterial({
      color: '#94A3B8',
      metalness: 0.92,
      roughness: 0.22,
      envMapIntensity: 1.5,
    });

    const pvbInterlayer = new THREE.MeshPhysicalMaterial({
      color: '#F59E0B',
      roughness: 0.18,
      metalness: 0.05,
      transparent: true,
      opacity: 0.42,
      clearcoat: 0.8,
      envMapIntensity: 1.4,
    });

    return { mainGlass, spacerMetal, pvbInterlayer };
  }, [spec, isSoftwareGl]);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetY = t * 0.34 + dragYawRef.current;
      const targetX = Math.sin(t * 0.45) * 0.08 + dragPitchRef.current;
      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetY, 5, delta);
      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetX, 5, delta);
      groupRef.current.position.y = Math.sin(t * 0.8) * 0.08;
    }

    const sep = exploded ? 0.36 : 0.14;
    if (frontPaneRef.current) {
      frontPaneRef.current.position.z = THREE.MathUtils.damp(
        frontPaneRef.current.position.z,
        sep,
        5.5,
        delta,
      );
    }
    if (backPaneRef.current) {
      backPaneRef.current.position.z = THREE.MathUtils.damp(
        backPaneRef.current.position.z,
        -sep,
        5.5,
        delta,
      );
    }
    if (interlayerRef.current) {
      interlayerRef.current.scale.setScalar(
        THREE.MathUtils.damp(interlayerRef.current.scale.x, exploded ? 1.03 : 0.99, 5, delta),
      );
    }
  });

  const fluteOffsets = useMemo(
    () => Array.from({ length: 13 }, (_, i) => -0.84 + i * 0.14),
    [],
  );

  return (
    <>
      <hemisphereLight args={['#E0F2FE', '#080C14', 0.9]} />
      <directionalLight position={[4, 5, 5]} intensity={2.0} color="#FFF8EC" />
      <directionalLight position={[-4, 2, -3]} intensity={1.4} color="#38BDF8" />
      <pointLight position={[3, -2, 3]} intensity={12} distance={14} decay={2} color="#F59E0B" />

      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.0}
          color="#FFFFFF"
          scale={[8, 4, 1]}
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3.8}
          color="#38BDF8"
          scale={[3, 7, 1]}
          position={[-5, 1, 2]}
          rotation={[0, Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3.4}
          color="#F59E0B"
          scale={[3, 7, 1]}
          position={[5, 0, 2]}
          rotation={[0, -Math.PI / 3, 0]}
        />
      </Environment>

      <group ref={groupRef}>
        {spec.kind === 'curved' ? (
          <mesh geometry={geometries.curvedPane} material={materials.mainGlass} />
        ) : spec.kind === 'fluted' ? (
          <group>
            <mesh geometry={geometries.thinPane} material={materials.mainGlass} />
            {fluteOffsets.map((x) => (
              <mesh
                key={x}
                position={[x, 0, 0.05]}
                geometry={geometries.fluteRib}
                material={materials.mainGlass}
              />
            ))}
          </group>
        ) : spec.layers === 2 ? (
          <group>
            <mesh
              ref={frontPaneRef}
              geometry={geometries.thinPane}
              material={materials.mainGlass}
              position={[0, 0, 0.14]}
            />
            <mesh
              ref={backPaneRef}
              geometry={geometries.thinPane}
              material={materials.mainGlass}
              position={[0, 0, -0.14]}
            />
            {spec.kind === 'igu' ? (
              <group>
                <mesh position={[0, -1.16, 0]} material={materials.spacerMetal}>
                  <boxGeometry args={[1.76, 0.08, 0.22]} />
                </mesh>
                <mesh position={[0, 1.16, 0]} material={materials.spacerMetal}>
                  <boxGeometry args={[1.76, 0.08, 0.22]} />
                </mesh>
                <mesh position={[-0.84, 0, 0]} material={materials.spacerMetal}>
                  <boxGeometry args={[0.08, 2.32, 0.22]} />
                </mesh>
                <mesh position={[0.84, 0, 0]} material={materials.spacerMetal}>
                  <boxGeometry args={[0.08, 2.32, 0.22]} />
                </mesh>
              </group>
            ) : (
              <mesh ref={interlayerRef} material={materials.pvbInterlayer}>
                <boxGeometry args={[1.8, 2.4, 0.03]} />
              </mesh>
            )}
          </group>
        ) : (
          <group>
            <mesh geometry={geometries.standardPane} material={materials.mainGlass} />
            <mesh position={[0, -1.32, 0]} material={materials.spacerMetal}>
              <boxGeometry args={[1.98, 0.075, 0.18]} />
            </mesh>
          </group>
        )}
      </group>
    </>
  );
}

interface Product3DInspectorProps {
  styleType: GlassSpecimenStyle;
  title: string;
  exploded: boolean;
}

export function Product3DInspector({ styleType, title, exploded }: Product3DInspectorProps) {
  const [probe] = useState<WebGLProbe>(() => probeWebGL());
  const [contextLost, setContextLost] = useState(false);
  const draggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const dragYawRef = useRef(0);
  const dragPitchRef = useRef(0);

  if (!probe.supported || contextLost) {
    return <GlassSpecimenVisual styleType={styleType} title={title} className="w-full h-full" />;
  }

  return (
    <div
      onPointerDown={(e) => {
        draggingRef.current = true;
        lastPosRef.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      onPointerLeave={() => {
        draggingRef.current = false;
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        const dx = e.clientX - lastPosRef.current.x;
        const dy = e.clientY - lastPosRef.current.y;
        lastPosRef.current = { x: e.clientX, y: e.clientY };
        dragYawRef.current += dx * 0.012;
        dragPitchRef.current = Math.max(-0.55, Math.min(0.55, dragPitchRef.current + dy * 0.008));
      }}
      className="w-full h-full cursor-grab active:cursor-grabbing select-none bg-[#060910]"
      aria-label={`Interactive 3D glass specimen for ${title}`}
    >
      <Canvas
        dpr={probe.isSoftwareGl ? 1 : [1, 1.75]}
        camera={{ position: [0, 0.15, 4.4], fov: 38, near: 0.1, far: 30 }}
        gl={{
          antialias: !probe.isSoftwareGl,
          alpha: false,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor('#060910', 1);
          gl.outputColorSpace = THREE.SRGBColorSpace;
          gl.domElement.addEventListener(
            'webglcontextlost',
            (ev) => {
              ev.preventDefault();
              setContextLost(true);
            },
            false,
          );
          gl.domElement.addEventListener(
            'webglcontextrestored',
            () => setContextLost(false),
            false,
          );
        }}
      >
        <InteractiveGlassSlab
          styleType={styleType}
          exploded={exploded}
          isSoftwareGl={probe.isSoftwareGl}
          dragYawRef={dragYawRef}
          dragPitchRef={dragPitchRef}
        />
      </Canvas>
    </div>
  );
}

export function isMultiLayerSpecimen(styleType: GlassSpecimenStyle): boolean {
  return SPECIMEN_CONFIGS[styleType].layers === 2;
}
