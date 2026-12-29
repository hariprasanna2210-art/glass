import * as THREE from 'three';

export interface WebGLProbe {
  supported: boolean;
  isSoftwareGl: boolean;
}

let cachedProbe: WebGLProbe | null = null;

/**
 * Probes WebGL support and detects software rasterizers (SwiftShader, llvmpipe, WARP)
 * from the GPU renderer string so rendering cost adapts while keeping scene content identical.
 */
export function probeWebGL(): WebGLProbe {
  if (cachedProbe) return cachedProbe;
  if (typeof window === 'undefined') {
    return { supported: false, isSoftwareGl: false };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      cachedProbe = { supported: false, isSoftwareGl: false };
      return cachedProbe;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererStr = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
    cachedProbe = { supported: true, isSoftwareGl };
    return cachedProbe;
  } catch {
    cachedProbe = { supported: false, isSoftwareGl: false };
    return cachedProbe;
  }
}

export function createBeveledPanelGeometry(
  width: number,
  height: number,
  depth: number,
  radius = 0.045,
) {
  const w = width / 2;
  const h = height / 2;
  const r = Math.min(radius, w * 0.4, h * 0.4);
  const shape = new THREE.Shape();
  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.quadraticCurveTo(w, -h, w, -h + r);
  shape.lineTo(w, h - r);
  shape.quadraticCurveTo(w, h, w - r, h);
  shape.lineTo(-w + r, h);
  shape.quadraticCurveTo(-w, h, -w, h - r);
  shape.lineTo(-w, -h + r);
  shape.quadraticCurveTo(-w, -h, -w + r, -h);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.016,
    bevelThickness: 0.016,
  });
  geo.center();
  return geo;
}

export function createCurvedGlassGeometry(
  innerRadius: number,
  thickness: number,
  height: number,
  arcAngle: number,
) {
  const outerRadius = innerRadius + thickness;
  const segments = 32;
  const startAngle = -arcAngle / 2;
  const shape = new THREE.Shape();

  for (let i = 0; i <= segments; i++) {
    const a = startAngle + (arcAngle * i) / segments;
    const x = Math.cos(a) * outerRadius;
    const y = Math.sin(a) * outerRadius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  for (let i = segments; i >= 0; i--) {
    const a = startAngle + (arcAngle * i) / segments;
    const x = Math.cos(a) * innerRadius;
    const y = Math.sin(a) * innerRadius;
    shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.014,
    bevelThickness: 0.014,
  });
  geo.center();
  geo.rotateX(Math.PI / 2);
  return geo;
}
