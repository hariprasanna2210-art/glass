import * as THREE from 'three';

/**
 * Custom GLSL architectural dusk-to-skyline sky dome with FBM clouds,
 * cinematic directional sunlight scatter, and smooth Scene 1 -> Scene 4 reveal.
 */
export function createArchitecturalSkyMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uReveal: { value: 0 }, // 0 = near-black studio void (Scene 1), 1 = full sunlit architectural sky
      uSunDir: { value: new THREE.Vector3(0.58, 0.34, -0.74).normalize() },
    },
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uReveal;
      uniform vec3 uSunDir;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float amp = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += amp * noise(p);
          p = rot * p * 2.02;
          amp *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
        float up = max(dir.y, 0.0);

        // Midnight black base for Scene 1 opening
        vec3 darkVoid = vec3(0.016, 0.024, 0.039);

        // Luxury architectural twilight-steel sky for Scenes 3 & 4
        vec3 horizonColor = vec3(0.11, 0.17, 0.25);
        vec3 midSky = vec3(0.045, 0.08, 0.145);
        vec3 zenithColor = vec3(0.018, 0.028, 0.055);
        vec3 softVioletScatter = vec3(0.12, 0.095, 0.20);

        vec3 sky = mix(horizonColor, midSky, smoothstep(0.0, 0.36, up));
        sky = mix(sky, zenithColor, smoothstep(0.28, 0.92, up));
        sky += softVioletScatter * smoothstep(0.04, 0.35, up) * (1.0 - smoothstep(0.35, 0.78, up)) * 0.35;

        // Subtle dark ground reflection below horizon
        vec3 groundDark = vec3(0.015, 0.022, 0.036);
        sky = mix(groundDark, sky, smoothstep(-0.12, 0.04, dir.y));

        // Procedural high-altitude architectural cloud strata
        vec2 cloudUv = dir.xz / (abs(dir.y) + 0.26);
        cloudUv = cloudUv * 0.55 + vec2(uTime * 0.014, uTime * 0.006);
        float cloudNoise = fbm(cloudUv);
        float cloudDetail = fbm(cloudUv * 2.4 - vec2(uTime * 0.01, 0.0));
        float cloudMask = smoothstep(0.46, 0.78, cloudNoise * 0.72 + cloudDetail * 0.28);
        cloudMask *= smoothstep(0.02, 0.24, dir.y) * (1.0 - smoothstep(0.55, 0.95, dir.y));

        // Cinematic directional sunlight and silver-cyan atmospheric Mie glow
        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
        float sunHalo = pow(sunDot, 12.0) * 0.42;
        float sunCore = pow(sunDot, 180.0) * 1.15;
        vec3 sunWarm = vec3(0.86, 0.91, 0.98);
        vec3 sunRim = vec3(0.36, 0.72, 0.94);

        vec3 cloudLit = mix(vec3(0.12, 0.18, 0.27), vec3(0.58, 0.73, 0.88), pow(sunDot, 2.2) * 0.85 + 0.15);
        sky = mix(sky, cloudLit, cloudMask * 0.48);
        sky += sunRim * sunHalo + sunWarm * sunCore;

        // Keep left-side sky subtly deeper so left hero typography always stays razor-readable
        float leftDarken = smoothstep(-0.85, 0.35, dir.x);
        sky *= mix(0.58, 1.0, leftDarken);

        // Blend from near-black Scene 1 void into full architectural skyline
        vec3 finalColor = mix(darkVoid, sky, smoothstep(0.0, 1.0, uReveal));

        // Subtle atmospheric horizon band even in Scene 1
        float subtleOpeningGlow = pow(sunDot, 18.0) * 0.14 * (1.0 - uReveal);
        finalColor += vec3(0.22, 0.58, 0.82) * subtleOpeningGlow;

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `,
  });
}

/**
 * Custom GLSL volumetric opening beam for Scene 1 (emerges from darkness across the glass panel).
 */
export function createVolumetricBeamMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0.7 },
      uColorA: { value: new THREE.Color('#7DD3FC') },
      uColorB: { value: new THREE.Color('#E2E8F0') },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uOpacity;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying vec2 vUv;

      void main() {
        // Soft radial beam profile horizontally and tapered lengthwise
        float across = 1.0 - abs(vUv.x * 2.0 - 1.0);
        float core = pow(max(across, 0.0), 2.8);
        float halo = pow(max(across, 0.0), 1.2) * 0.28;

        float along = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.62, 1.0, vUv.y));
        float shimmer = 0.88 + 0.12 * sin(vUv.y * 9.0 - uTime * 1.4);

        vec3 col = mix(uColorA, uColorB, core * 0.65);
        float alpha = (core * 0.55 + halo) * along * shimmer * uOpacity;
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

/**
 * Custom GLSL Fresnel optical rim shader for polished low-iron architectural glass edges.
 * Gives authentic blue-green low-iron refractive edge depth without washing out transparency.
 */
export function createLowIronEdgeMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0.72 },
      uEdgeColor: { value: new THREE.Color('#6EE7DF') },
      uRimColor: { value: new THREE.Color('#BAE6FD') },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uIntensity;
      uniform vec3 uEdgeColor;
      uniform vec3 uRimColor;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying vec2 vUv;

      void main() {
        vec3 viewDir = normalize(vViewPos);
        float ndotv = abs(dot(normalize(vNormal), viewDir));
        float fresnel = pow(1.0 - ndotv, 2.2);
        float sweep = 0.72 + 0.28 * sin(vUv.y * 6.2831 - uTime * 0.9);
        vec3 col = mix(uEdgeColor, uRimColor, fresnel * 0.65);
        float alpha = clamp((0.18 + fresnel * 0.78) * sweep * uIntensity, 0.0, 0.95);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

/**
 * Generates a procedural architectural interior ceiling-light & concrete floor texture
 * visible *through* the skyscraper's transparent curtain wall to convey real architectural depth.
 */
export function createInteriorSlabTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Deep architectural charcoal concrete floor
    ctx.fillStyle = '#0D131E';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle structural grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 512; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }

    // Recessed warm-silver architectural linear ceiling light strips
    for (let y = 44; y < 512; y += 128) {
      for (let x = 32; x < 512; x += 128) {
        const grad = ctx.createLinearGradient(x, y, x + 76, y);
        grad.addColorStop(0, 'rgba(186, 230, 253, 0.05)');
        grad.addColorStop(0.5, 'rgba(226, 242, 255, 0.34)');
        grad.addColorStop(1, 'rgba(186, 230, 253, 0.05)');
        ctx.fillStyle = grad;
        ctx.fillRect(x, y, 76, 6);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a subtle procedural normal/roughness micro-variation map for anodized steel mullions.
 */
export function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const shade = 112 + ((y * 37) % 32);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.needsUpdate = true;
  return tex;
}

export interface ArchitecturalMaterialSuite {
  lowIronClearGlass: THREE.MeshPhysicalMaterial;
  curtainWallGlass: THREE.MeshPhysicalMaterial;
  temperedHeroGlass: THREE.MeshPhysicalMaterial;
  laminatedInterlayer: THREE.MeshPhysicalMaterial;
  curvedFacadeGlass: THREE.MeshPhysicalMaterial;
  structuralFinGlass: THREE.MeshPhysicalMaterial;
  anodizedMullion: THREE.MeshPhysicalMaterial;
  brushedSteel: THREE.MeshPhysicalMaterial;
  spacerAluminum: THREE.MeshPhysicalMaterial;
  structuralConcrete: THREE.MeshStandardMaterial;
  interiorAtriumSlab: THREE.MeshStandardMaterial;
  interiorLightStrip: THREE.MeshStandardMaterial;
  contextTowerGlass: THREE.MeshPhysicalMaterial;
  dispose: () => void;
}

/**
 * Builds physically calibrated architectural glass & skyscraper materials.
 * Uses true architectural float glass IOR (1.50 - 1.52), low-iron blue-green edge attenuation,
 * crisp Fresnel reflections, and software-WebGL parity fallback.
 */
export function createArchitecturalMaterials(isSoftwareGl: boolean): ArchitecturalMaterialSuite {
  const slabTex = createInteriorSlabTexture();
  const brushedTex = createBrushedMetalTexture();

  const lowIronClearGlass = new THREE.MeshPhysicalMaterial({
    color: '#F4FAFC',
    metalness: isSoftwareGl ? 0.14 : 0.01,
    roughness: 0.032,
    transmission: isSoftwareGl ? 0 : 0.94,
    transparent: true,
    opacity: isSoftwareGl ? 0.36 : 1,
    ior: 1.51,
    thickness: 1.15,
    attenuationColor: new THREE.Color('#C8EFEA'), // Natural low-iron blue-green tint
    attenuationDistance: 2.8,
    iridescence: 0.24,
    iridescenceIOR: 1.32,
    iridescenceThicknessRange: [180, 420],
    clearcoat: 1.0,
    clearcoatRoughness: 0.025,
    reflectivity: 0.98,
    envMapIntensity: 1.85,
    depthWrite: false,
  });

  const temperedHeroGlass = new THREE.MeshPhysicalMaterial({
    color: '#F7FCFE',
    metalness: isSoftwareGl ? 0.15 : 0.015,
    roughness: 0.024,
    transmission: isSoftwareGl ? 0 : 0.95,
    transparent: true,
    opacity: isSoftwareGl ? 0.42 : 1,
    ior: 1.52,
    thickness: 1.45,
    attenuationColor: new THREE.Color('#B9ECE6'),
    attenuationDistance: 2.3,
    iridescence: 0.3,
    iridescenceIOR: 1.35,
    iridescenceThicknessRange: [160, 480],
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    reflectivity: 1.0,
    envMapIntensity: 2.1,
    depthWrite: false,
  });

  const curtainWallGlass = new THREE.MeshPhysicalMaterial({
    color: '#DCECF7',
    metalness: isSoftwareGl ? 0.26 : 0.06,
    roughness: 0.045,
    transmission: isSoftwareGl ? 0 : 0.78,
    transparent: true,
    opacity: isSoftwareGl ? 0.46 : 0.96,
    ior: 1.52,
    thickness: 0.85,
    attenuationColor: new THREE.Color('#9ED8EA'),
    attenuationDistance: 2.2,
    iridescence: 0.26,
    iridescenceIOR: 1.34,
    iridescenceThicknessRange: [190, 500],
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 1.0,
    envMapIntensity: 2.25,
    depthWrite: false,
  });

  const laminatedInterlayer = new THREE.MeshPhysicalMaterial({
    color: '#C7E8F9',
    metalness: 0.04,
    roughness: 0.16,
    transparent: true,
    opacity: 0.34,
    ior: 1.48,
    iridescence: 0.42,
    iridescenceIOR: 1.38,
    clearcoat: 0.8,
    envMapIntensity: 1.5,
    depthWrite: false,
  });

  const curvedFacadeGlass = new THREE.MeshPhysicalMaterial({
    color: '#EEF8FD',
    metalness: isSoftwareGl ? 0.18 : 0.02,
    roughness: 0.03,
    transmission: isSoftwareGl ? 0 : 0.92,
    transparent: true,
    opacity: isSoftwareGl ? 0.4 : 1,
    ior: 1.5,
    thickness: 1.2,
    attenuationColor: new THREE.Color('#B4E5EC'),
    attenuationDistance: 2.5,
    iridescence: 0.32,
    iridescenceIOR: 1.36,
    iridescenceThicknessRange: [180, 520],
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    reflectivity: 1.0,
    envMapIntensity: 2.0,
    depthWrite: false,
  });

  const structuralFinGlass = new THREE.MeshPhysicalMaterial({
    color: '#D8F1F6',
    metalness: isSoftwareGl ? 0.16 : 0.02,
    roughness: 0.05,
    transmission: isSoftwareGl ? 0 : 0.88,
    transparent: true,
    opacity: isSoftwareGl ? 0.44 : 1,
    ior: 1.52,
    thickness: 1.5,
    attenuationColor: new THREE.Color('#7AD7D2'),
    attenuationDistance: 1.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.9,
    depthWrite: false,
  });

  const anodizedMullion = new THREE.MeshPhysicalMaterial({
    color: '#19202D',
    metalness: 0.88,
    roughness: 0.26,
    roughnessMap: brushedTex,
    anisotropy: 0.65,
    clearcoat: 0.25,
    envMapIntensity: 1.45,
  });

  const brushedSteel = new THREE.MeshPhysicalMaterial({
    color: '#C5D1DF',
    metalness: 0.94,
    roughness: 0.16,
    roughnessMap: brushedTex,
    anisotropy: 0.78,
    clearcoat: 0.35,
    envMapIntensity: 1.75,
  });

  const spacerAluminum = new THREE.MeshPhysicalMaterial({
    color: '#8EA0B5',
    metalness: 0.92,
    roughness: 0.22,
    anisotropy: 0.55,
    envMapIntensity: 1.5,
  });

  const structuralConcrete = new THREE.MeshStandardMaterial({
    color: '#121824',
    metalness: 0.14,
    roughness: 0.78,
    envMapIntensity: 0.65,
  });

  const interiorAtriumSlab = new THREE.MeshStandardMaterial({
    color: '#1A2334',
    map: slabTex,
    metalness: 0.2,
    roughness: 0.62,
    envMapIntensity: 0.8,
  });

  const interiorLightStrip = new THREE.MeshStandardMaterial({
    color: '#DCEEFF',
    emissive: '#93C5FD',
    emissiveIntensity: 0.95,
    roughness: 0.3,
    metalness: 0.1,
  });

  const contextTowerGlass = new THREE.MeshPhysicalMaterial({
    color: '#0D1422',
    metalness: 0.72,
    roughness: 0.18,
    clearcoat: 0.9,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.4,
  });

  const allMaterials = [
    lowIronClearGlass,
    curtainWallGlass,
    temperedHeroGlass,
    laminatedInterlayer,
    curvedFacadeGlass,
    structuralFinGlass,
    anodizedMullion,
    brushedSteel,
    spacerAluminum,
    structuralConcrete,
    interiorAtriumSlab,
    interiorLightStrip,
    contextTowerGlass,
  ];

  return {
    lowIronClearGlass,
    curtainWallGlass,
    temperedHeroGlass,
    laminatedInterlayer,
    curvedFacadeGlass,
    structuralFinGlass,
    anodizedMullion,
    brushedSteel,
    spacerAluminum,
    structuralConcrete,
    interiorAtriumSlab,
    interiorLightStrip,
    contextTowerGlass,
    dispose: () => {
      slabTex.dispose();
      brushedTex.dispose();
      allMaterials.forEach((m) => m.dispose());
    },
  };
}
