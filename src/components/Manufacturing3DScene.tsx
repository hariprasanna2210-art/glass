import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { BRAND_ASSETS } from '../data/company';
import { createBeveledPanelGeometry, probeWebGL, type WebGLProbe } from '../utils/webglProbe';
import { SafeImage } from './SafeImage';

export type ManufacturingStage = 'overview' | 'cnc' | 'tempering' | 'inspection';

const STAGE_META: {
  id: ManufacturingStage;
  step: string;
  label: string;
  caption: string;
  camPos: [number, number, number];
  lookAt: [number, number, number];
}[] = [
  {
    id: 'overview',
    step: '01',
    label: 'Float Line',
    caption: 'Continuous flat glass substrates advancing across synchronized titanium rollers.',
    camPos: [0.4, 3.1, 7.6],
    lookAt: [0, 0.2, 0],
  },
  {
    id: 'cnc',
    step: '02',
    label: 'CNC Precision',
    caption: 'Automated optical gantry scoring exact dimensions and chamfered edges.',
    camPos: [-3.2, 2.3, 4.4],
    lookAt: [-2.1, 0.35, 0],
  },
  {
    id: 'tempering',
    step: '03',
    label: 'Thermal Furnace',
    caption: 'Controlled radiant heat chamber transforming flat sheets into safety glass.',
    camPos: [0.2, 2.1, 4.7],
    lookAt: [0.1, 0.45, 0],
  },
  {
    id: 'inspection',
    step: '04',
    label: 'Optical Scan',
    caption: 'Laser clarity verification checking flatness, edge finish, and optical purity.',
    camPos: [3.4, 2.2, 4.5],
    lookAt: [2.4, 0.35, 0],
  },
];

const _camTarget = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();
const _currentLook = new THREE.Vector3(0, 0.2, 0);

interface ProductionLineProps {
  stage: ManufacturingStage;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
}

function GlassProductionLine3D({ stage, isSoftwareGl, reducedMotion }: ProductionLineProps) {
  const rollersRef = useRef<THREE.Group>(null);
  const sheetsGroupRef = useRef<THREE.Group>(null);
  const cncHeadRef = useRef<THREE.Group>(null);
  const laserBeamRef = useRef<THREE.Mesh>(null);
  const furnaceGlowRef = useRef<THREE.PointLight>(null);
  const scanBeamRef = useRef<THREE.Mesh>(null);

  const stageInfo = useMemo(
    () => STAGE_META.find((s) => s.id === stage) || STAGE_META[0],
    [stage],
  );

  const geometries = useMemo(() => {
    const sheetGeo = createBeveledPanelGeometry(1.72, 1.38, 0.055, 0.03);
    sheetGeo.rotateX(Math.PI / 2);
    const rollerGeo = new THREE.CylinderGeometry(0.065, 0.065, 2.05, 14);
    rollerGeo.rotateX(Math.PI / 2);
    return { sheetGeo, rollerGeo };
  }, []);

  useEffect(() => {
    return () => {
      geometries.sheetGeo.dispose();
      geometries.rollerGeo.dispose();
    };
  }, [geometries]);

  const materials = useMemo(() => {
    const steelFrame = new THREE.MeshPhysicalMaterial({
      color: '#1E293B',
      metalness: 0.86,
      roughness: 0.32,
      envMapIntensity: 1.25,
    });

    const titaniumRoller = new THREE.MeshPhysicalMaterial({
      color: '#94A3B8',
      metalness: 0.92,
      roughness: 0.2,
      anisotropy: 0.7,
      envMapIntensity: 1.5,
    });

    const movingGlass = new THREE.MeshPhysicalMaterial({
      color: '#D8F3FF',
      metalness: isSoftwareGl ? 0.14 : 0.02,
      roughness: 0.04,
      transmission: isSoftwareGl ? 0 : 0.9,
      transparent: true,
      opacity: isSoftwareGl ? 0.56 : 1,
      ior: 1.54,
      thickness: 0.7,
      attenuationColor: new THREE.Color('#38BDF8'),
      attenuationDistance: 1.8,
      iridescence: 0.75,
      clearcoat: 1.0,
      envMapIntensity: 1.8,
      depthWrite: !isSoftwareGl,
    });

    const laserCyan = new THREE.MeshBasicMaterial({
      color: '#38BDF8',
      transparent: true,
      opacity: 0.85,
    });

    const furnaceCoil = new THREE.MeshStandardMaterial({
      color: '#F59E0B',
      emissive: '#F59E0B',
      emissiveIntensity: 2.2,
      roughness: 0.25,
      metalness: 0.3,
    });

    const scanPlane = new THREE.MeshBasicMaterial({
      color: '#38BDF8',
      transparent: true,
      opacity: 0.26,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    return {
      steelFrame,
      titaniumRoller,
      movingGlass,
      laserCyan,
      furnaceCoil,
      scanPlane,
    };
  }, [isSoftwareGl]);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  const rollerPositions = useMemo(
    () => Array.from({ length: 19 }, (_, i) => -4.5 + i * 0.5),
    [],
  );

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();

    // Smooth camera transition to active station
    _camTarget.set(
      stageInfo.camPos[0] + Math.sin(t * 0.25) * 0.18,
      stageInfo.camPos[1] + Math.cos(t * 0.2) * 0.06,
      stageInfo.camPos[2],
    );
    _lookTarget.set(stageInfo.lookAt[0], stageInfo.lookAt[1], stageInfo.lookAt[2]);

    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, _camTarget.x, 3.6, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, _camTarget.y, 3.6, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, _camTarget.z, 3.6, delta);

    _currentLook.x = THREE.MathUtils.damp(_currentLook.x, _lookTarget.x, 4.0, delta);
    _currentLook.y = THREE.MathUtils.damp(_currentLook.y, _lookTarget.y, 4.0, delta);
    _currentLook.z = THREE.MathUtils.damp(_currentLook.z, _lookTarget.z, 4.0, delta);
    state.camera.lookAt(_currentLook);

    // Spin conveyor rollers
    if (rollersRef.current && !reducedMotion) {
      rollersRef.current.children.forEach((roller) => {
        roller.rotation.z -= delta * 2.4;
      });
    }

    // Advance 4 architectural glass panes seamlessly along the production track
    if (sheetsGroupRef.current) {
      const span = 10.0;
      sheetsGroupRef.current.children.forEach((pane, idx) => {
        const progress = ((t * 0.65 + idx * 2.5) % span) - span / 2;
        pane.position.x = progress;
        // Subtle buoyancy lift inside inspection stage
        pane.position.y = 0.14 + Math.sin(t * 2 + idx) * 0.008;
      });
    }

    // CNC cutting gantry tracing across glass sheet width
    if (cncHeadRef.current) {
      cncHeadRef.current.position.z = Math.sin(t * 2.1) * 0.62;
    }
    if (laserBeamRef.current) {
      laserBeamRef.current.scale.y = 0.92 + Math.sin(t * 14) * 0.08;
    }

    // Molten tempering furnace warm breathing light
    if (furnaceGlowRef.current) {
      furnaceGlowRef.current.intensity = 18 + Math.sin(t * 3.2) * 4;
    }

    // Optical inspection scanner sweeping back and forth
    if (scanBeamRef.current) {
      scanBeamRef.current.position.x = 2.4 + Math.sin(t * 1.9) * 0.55;
    }
  });

  return (
    <>
      <fogExp2 attach="fog" args={['#070B12', 0.052]} />

      <hemisphereLight args={['#BAE6FD', '#090D16', 0.85]} />
      <directionalLight position={[4, 6, 5]} intensity={1.7} color="#F8FAFC" />
      <directionalLight position={[-5, 3, -3]} intensity={1.2} color="#38BDF8" />
      <pointLight
        ref={furnaceGlowRef}
        position={[0.1, 0.95, 0]}
        intensity={18}
        distance={6.5}
        decay={2}
        color="#F59E0B"
      />
      <pointLight position={[2.4, 1.3, 0]} intensity={10} distance={5.5} decay={2} color="#38BDF8" />

      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#FFFFFF"
          scale={[10, 3, 1]}
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3.5}
          color="#38BDF8"
          scale={[4, 6, 1]}
          position={[-5, 2, 2]}
          rotation={[0, Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#F59E0B"
          scale={[4, 6, 1]}
          position={[4, 2, -2]}
          rotation={[0, -Math.PI / 3, 0]}
        />
      </Environment>

      {/* Dark Floor Grid & Conveyor Bed */}
      <group position={[0, -0.3, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.42, 0]}>
          <planeGeometry args={[28, 18]} />
          <meshStandardMaterial color="#070B12" roughness={0.7} metalness={0.25} />
        </mesh>

        {/* Twin Structural Conveyor Side Rails */}
        {[-1.08, 1.08].map((zRail) => (
          <group key={zRail} position={[0, 0, zRail]}>
            <mesh material={materials.steelFrame}>
              <boxGeometry args={[10.2, 0.16, 0.14]} />
            </mesh>
            {[-4.2, -1.4, 1.4, 4.2].map((xLeg) => (
              <mesh
                key={xLeg}
                position={[xLeg, -0.22, 0]}
                material={materials.steelFrame}
              >
                <boxGeometry args={[0.14, 0.42, 0.14]} />
              </mesh>
            ))}
          </group>
        ))}

        {/* 19 Spinning Brushed-Titanium Conveyor Rollers */}
        <group ref={rollersRef}>
          {rollerPositions.map((xPos) => (
            <mesh
              key={xPos}
              position={[xPos, 0.04, 0]}
              geometry={geometries.rollerGeo}
              material={materials.titaniumRoller}
            />
          ))}
        </group>

        {/* 4 Continuously Advancing Animated Glass Sheets */}
        <group ref={sheetsGroupRef}>
          {[0, 1, 2, 3].map((idx) => (
            <mesh
              key={idx}
              geometry={geometries.sheetGeo}
              material={materials.movingGlass}
              position={[-3.5 + idx * 2.5, 0.14, 0]}
            />
          ))}
        </group>

        {/* STATION 02: Precision CNC Cutting Gantry */}
        <group position={[-2.1, 0, 0]}>
          {[-1.18, 1.18].map((zCol) => (
            <mesh key={zCol} position={[0, 0.65, zCol]} material={materials.steelFrame}>
              <boxGeometry args={[0.2, 1.45, 0.18]} />
            </mesh>
          ))}
          <mesh position={[0, 1.32, 0]} material={materials.titaniumRoller}>
            <boxGeometry args={[0.24, 0.16, 2.55]} />
          </mesh>
          {/* Animated CNC Laser Head */}
          <group ref={cncHeadRef} position={[0, 1.12, 0]}>
            <mesh material={materials.steelFrame}>
              <boxGeometry args={[0.3, 0.28, 0.26]} />
            </mesh>
            <mesh ref={laserBeamRef} position={[0, -0.52, 0]} material={materials.laserCyan}>
              <cylinderGeometry args={[0.012, 0.012, 0.92, 10]} />
            </mesh>
            <mesh position={[0, -0.96, 0]} material={materials.laserCyan}>
              <sphereGeometry args={[0.045, 12, 12]} />
            </mesh>
          </group>
        </group>

        {/* STATION 03: Molten Amber Thermal Tempering Furnace Arch */}
        <group position={[0.1, 0, 0]}>
          {/* Outer Insulated Chamber Housing */}
          {[-1.22, 1.22].map((zWall) => (
            <mesh key={zWall} position={[0, 0.68, zWall]} material={materials.steelFrame}>
              <boxGeometry args={[1.95, 1.38, 0.18]} />
            </mesh>
          ))}
          <mesh position={[0, 1.32, 0]} material={materials.steelFrame}>
            <boxGeometry args={[2.0, 0.24, 2.62]} />
          </mesh>
          {/* Glowing Radiant Thermal Coils inside the Furnace */}
          {[-0.58, 0, 0.58].map((xCoil) => (
            <mesh key={xCoil} position={[xCoil, 1.14, 0]} material={materials.furnaceCoil}>
              <boxGeometry args={[0.14, 0.06, 2.1]} />
            </mesh>
          ))}
        </group>

        {/* STATION 04: Optical Laser Inspection Portal */}
        <group position={[2.4, 0, 0]}>
          {[-1.18, 1.18].map((zPost) => (
            <mesh key={zPost} position={[0, 0.68, zPost]} material={materials.titaniumRoller}>
              <boxGeometry args={[0.14, 1.4, 0.14]} />
            </mesh>
          ))}
          <mesh position={[0, 1.34, 0]} material={materials.titaniumRoller}>
            <boxGeometry args={[0.18, 0.12, 2.5]} />
          </mesh>
          <mesh position={[0, 1.25, 0]} material={materials.laserCyan}>
            <boxGeometry args={[0.05, 0.03, 2.1]} />
          </mesh>
        </group>
        {/* Sweeping Optical Laser Sheet */}
        <mesh ref={scanBeamRef} position={[2.4, 0.72, 0]} material={materials.scanPlane}>
          <planeGeometry args={[0.03, 1.16]} />
        </mesh>
      </group>
    </>
  );
}

interface Manufacturing3DSceneProps {
  className?: string;
}

export function Manufacturing3DScene({ className = '' }: Manufacturing3DSceneProps) {
  const [probe] = useState<WebGLProbe>(() => probeWebGL());
  const [stage, setStage] = useState<ManufacturingStage>('overview');
  const [contextLost, setContextLost] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const activeMeta = STAGE_META.find((s) => s.id === stage) || STAGE_META[0];

  return (
    <div
      className={`rounded-2xl overflow-hidden border border-white/10 bg-[#070B12] flex flex-col ${className}`}
    >
      {/* 3D Interactive Viewport */}
      <div className="relative h-[320px] sm:h-[380px] lg:h-[420px] w-full bg-[#070B12]">
        {!probe.supported || contextLost ? (
          <SafeImage
            src={BRAND_ASSETS.manufacturingFacility}
            alt="Modern architectural glass manufacturing line"
            className="w-full h-full object-cover"
          />
        ) : (
          <Canvas
            dpr={probe.isSoftwareGl ? 1 : [1, 1.75]}
            camera={{ position: [0.4, 3.1, 7.6], fov: 36, near: 0.1, far: 40 }}
            gl={{
              antialias: !probe.isSoftwareGl,
              alpha: false,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.12,
            }}
            onCreated={({ gl }) => {
              gl.setClearColor('#070B12', 1);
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
            <GlassProductionLine3D
              stage={stage}
              isSoftwareGl={probe.isSoftwareGl}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        )}
      </div>

      {/* Bottom Interactive Process Stage Dock (zero occlusion over 3D line) */}
      <div className="border-t border-white/10 bg-[#0A0F1A] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div
          role="tablist"
          aria-label="Inspect glass manufacturing stages in 3D"
          className="flex flex-wrap items-center gap-1.5"
        >
          {STAGE_META.map((item) => {
            const active = stage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStage(item.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? item.id === 'tempering'
                      ? 'bg-[#F59E0B] text-[#05070B] font-semibold'
                      : 'bg-[#38BDF8] text-[#05070B] font-semibold'
                    : 'bg-white/[0.04] text-[#9AA8BC] hover:text-[#F4F7FB] hover:bg-white/[0.08]'
                }`}
              >
                <span className="font-mono mr-1.5 opacity-75">{item.step}.</span>
                {item.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs sm:text-sm text-[#9AA8BC] leading-relaxed max-w-md">
          {activeMeta.caption}
        </p>
      </div>
    </div>
  );
}
