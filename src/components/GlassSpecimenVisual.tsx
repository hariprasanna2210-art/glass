import type { GlassSpecimenStyle } from '../data/products';

interface GlassSpecimenVisualProps {
  styleType: GlassSpecimenStyle;
  title: string;
  className?: string;
}

/**
 * Obsidian dark-studio animated architectural glass specimen plates.
 * Features continuous floating depth, diagonal optical sheen sweeps, and
 * luminous cyan/amber refraction edges matching each glass type.
 */
export function GlassSpecimenVisual({
  styleType,
  title,
  className = 'w-full h-full',
}: GlassSpecimenVisualProps) {
  const palette: Record<
    GlassSpecimenStyle,
    {
      bg: string;
      paneFill: string;
      edgeStroke: string;
      edgeFill: string;
      caustic: string;
      label: string;
      layers: number;
      pattern?: 'fluted' | 'frosted' | 'textured' | 'etched' | 'igu' | 'mirror' | 'curved';
    }
  > = {
    'clear-float': {
      bg: 'from-[#070C16] via-[#0B1424] to-[#05070B]',
      paneFill: 'rgba(186, 230, 253, 0.16)',
      edgeStroke: '#38BDF8',
      edgeFill: '#7DD3FC',
      caustic: '#38BDF8',
      label: 'Optical Float Substrate',
      layers: 1,
    },
    'tinted-blue': {
      bg: 'from-[#060B17] via-[#091930] to-[#05070B]',
      paneFill: 'rgba(14, 165, 233, 0.28)',
      edgeStroke: '#38BDF8',
      edgeFill: '#0284C7',
      caustic: '#0EA5E9',
      label: 'Solar Body-Tinted Profile',
      layers: 1,
    },
    'reflective-silver': {
      bg: 'from-[#080C14] via-[#131C2B] to-[#05070B]',
      paneFill: 'rgba(203, 213, 225, 0.34)',
      edgeStroke: '#E2E8F0',
      edgeFill: '#38BDF8',
      caustic: '#7DD3FC',
      label: 'Metallic Oxide Coating',
      layers: 1,
      pattern: 'mirror',
    },
    'toughened-safety': {
      bg: 'from-[#070B14] via-[#0D1628] to-[#05070B]',
      paneFill: 'rgba(56, 189, 248, 0.2)',
      edgeStroke: '#7DD3FC',
      edgeFill: '#38BDF8',
      caustic: '#38BDF8',
      label: 'Thermally Tempered Edge',
      layers: 1,
    },
    'laminated-acoustic': {
      bg: 'from-[#080B14] via-[#121629] to-[#05070B]',
      paneFill: 'rgba(125, 211, 252, 0.18)',
      edgeStroke: '#7DD3FC',
      edgeFill: '#F59E0B',
      caustic: '#F59E0B',
      label: 'Dual-Lite Interlayer Bond',
      layers: 2,
    },
    'insulated-igu': {
      bg: 'from-[#060C15] via-[#0A1A26] to-[#05070B]',
      paneFill: 'rgba(56, 189, 248, 0.18)',
      edgeStroke: '#38BDF8',
      edgeFill: '#94A3B8',
      caustic: '#38BDF8',
      label: 'Hermetic Double-Glazed Cavity',
      layers: 2,
      pattern: 'igu',
    },
    'low-e-coating': {
      bg: 'from-[#060D12] via-[#0A1E24] to-[#05070B]',
      paneFill: 'rgba(45, 212, 191, 0.2)',
      edgeStroke: '#2DD4BF',
      edgeFill: '#38BDF8',
      caustic: '#2DD4BF',
      label: 'Low-Emissivity Selective Coat',
      layers: 2,
      pattern: 'igu',
    },
    'frosted-satin': {
      bg: 'from-[#090D15] via-[#131A26] to-[#05070B]',
      paneFill: 'rgba(226, 232, 240, 0.34)',
      edgeStroke: '#CBD5E1',
      edgeFill: '#94A3B8',
      caustic: '#94A3B8',
      label: 'Acid-Etched Satin Diffusion',
      layers: 1,
      pattern: 'frosted',
    },
    'patterned-fluted': {
      bg: 'from-[#0C0A08] via-[#1A1510] to-[#05070B]',
      paneFill: 'rgba(251, 191, 36, 0.18)',
      edgeStroke: '#F59E0B',
      edgeFill: '#FBBF24',
      caustic: '#F59E0B',
      label: 'Linear Reeds / Fluted Profile',
      layers: 1,
      pattern: 'fluted',
    },
    'textured-cathedral': {
      bg: 'from-[#0B0A08] via-[#1C160F] to-[#05070B]',
      paneFill: 'rgba(245, 158, 11, 0.2)',
      edgeStroke: '#FBBF24',
      edgeFill: '#F59E0B',
      caustic: '#F59E0B',
      label: 'Relief Optical Diffusion',
      layers: 1,
      pattern: 'textured',
    },
    'decorative-etched': {
      bg: 'from-[#080B13] via-[#111828] to-[#05070B]',
      paneFill: 'rgba(186, 230, 253, 0.18)',
      edgeStroke: '#7DD3FC',
      edgeFill: '#38BDF8',
      caustic: '#38BDF8',
      label: 'Bespoke Architectural Motif',
      layers: 1,
      pattern: 'etched',
    },
    'coloured-lacquered': {
      bg: 'from-[#0D0A09] via-[#1D1510] to-[#05070B]',
      paneFill: 'rgba(245, 158, 11, 0.42)',
      edgeStroke: '#FBBF24',
      edgeFill: '#F59E0B',
      caustic: '#F59E0B',
      label: 'Back-Painted Gloss Finish',
      layers: 1,
    },
    'mirror-silver': {
      bg: 'from-[#080C14] via-[#151E2E] to-[#05070B]',
      paneFill: 'rgba(226, 232, 240, 0.65)',
      edgeStroke: '#F8FAFC',
      edgeFill: '#38BDF8',
      caustic: '#7DD3FC',
      label: 'High-Clarity Silvered Backing',
      layers: 1,
      pattern: 'mirror',
    },
    'custom-bent': {
      bg: 'from-[#060C16] via-[#0E192E] to-[#05070B]',
      paneFill: 'rgba(56, 189, 248, 0.2)',
      edgeStroke: '#38BDF8',
      edgeFill: '#7DD3FC',
      caustic: '#38BDF8',
      label: 'Precision CNC & Curved Forming',
      layers: 1,
      pattern: 'curved',
    },
    'special-application': {
      bg: 'from-[#060D12] via-[#0C1D24] to-[#05070B]',
      paneFill: 'rgba(45, 212, 191, 0.22)',
      edgeStroke: '#2DD4BF',
      edgeFill: '#38BDF8',
      caustic: '#2DD4BF',
      label: 'Engineered Technical Glazing',
      layers: 2,
    },
  };

  const cfg = palette[styleType];
  const uid = `dark-spec-${styleType}`;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${cfg.bg} select-none ${className}`}
      role="img"
      aria-label={`${title} architectural glass specimen`}
    >
      {/* Animated floating 3D glass SVG */}
      <svg
        viewBox="0 0 480 360"
        className="w-full h-full animate-glass-float"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`${uid}-sheen`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
            <stop offset="35%" stopColor="#38BDF8" stopOpacity="0.14" />
            <stop offset="72%" stopColor="#F59E0B" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id={`${uid}-caustic`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={cfg.caustic} stopOpacity="0.48" />
            <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#05070B" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-mirror`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.82" />
            <stop offset="30%" stopColor="#64748B" stopOpacity="0.6" />
            <stop offset="54%" stopColor="#F8FAFC" stopOpacity="0.9" />
            <stop offset="82%" stopColor="#334155" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.72" />
          </linearGradient>
          <pattern id={`${uid}-flutes`} width="14" height="240" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="7" height="240" fill="#FFFFFF" fillOpacity="0.22" />
            <rect x="7" y="0" width="2" height="240" fill="#F59E0B" fillOpacity="0.34" />
            <rect x="9" y="0" width="5" height="240" fill="#05070B" fillOpacity="0.25" />
          </pattern>
          <pattern id={`${uid}-texture`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path
              d="M0 14 Q7 6 14 14 T28 14"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />
            <path
              d="M0 24 Q7 16 14 24 T28 24"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="1.2"
              strokeOpacity="0.38"
            />
          </pattern>
        </defs>

        {/* Studio optical glow behind glass */}
        <circle cx="245" cy="164" r="128" fill={cfg.caustic} fillOpacity="0.14" />

        {/* Dark obsidian studio horizon */}
        <line x1="0" y1="278" x2="480" y2="278" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1" />
        <rect x="0" y="278" width="480" height="82" fill="#04060A" fillOpacity="0.82" />

        {/* Refracted caustic light cast on obsidian table */}
        <polygon points="154,282 328,282 414,334 218,334" fill={`url(#${uid}-caustic)`} />

        {cfg.pattern === 'curved' ? (
          <g>
            <path
              d="M145,74 Q240,38 335,74 L335,274 Q240,238 145,274 Z"
              fill={cfg.paneFill}
              stroke={cfg.edgeStroke}
              strokeOpacity="0.9"
              strokeWidth="1.8"
            />
            <path
              d="M145,74 Q240,38 335,74 L344,80 Q245,45 154,80 Z"
              fill={cfg.edgeFill}
              fillOpacity="0.82"
            />
            <path
              d="M168,86 Q240,58 312,86 L312,258 Q240,230 168,258 Z"
              fill={`url(#${uid}-sheen)`}
            />
          </g>
        ) : cfg.layers === 2 ? (
          <g>
            <polygon
              points="182,64 342,92 342,272 182,252"
              fill={cfg.paneFill}
              stroke={cfg.edgeStroke}
              strokeOpacity="0.65"
              strokeWidth="1.4"
            />
            {cfg.pattern === 'igu' ? (
              <>
                <polygon points="162,74 182,64 182,252 162,262" fill="#64748B" fillOpacity="0.7" />
                <polygon points="166,78 178,72 178,248 166,254" fill="#38BDF8" fillOpacity="0.4" />
              </>
            ) : (
              <polygon points="170,70 182,64 182,252 170,258" fill="#F59E0B" fillOpacity="0.58" />
            )}
            <polygon
              points="142,84 316,112 316,284 142,266"
              fill={cfg.paneFill}
              stroke={cfg.edgeStroke}
              strokeOpacity="0.92"
              strokeWidth="1.8"
            />
            <polygon points="132,86 142,84 142,266 132,264" fill={cfg.edgeFill} fillOpacity="0.88" />
            <polygon points="142,84 316,112 316,284 142,266" fill={`url(#${uid}-sheen)`} />
            <line
              x1="196"
              y1="94"
              x2="162"
              y2="268"
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="2.4"
            />
          </g>
        ) : (
          <g>
            <polygon
              points="158,68 332,96 332,282 158,266"
              fill={cfg.pattern === 'mirror' ? `url(#${uid}-mirror)` : cfg.paneFill}
              stroke={cfg.edgeStroke}
              strokeOpacity="0.88"
              strokeWidth="1.8"
            />
            <polygon points="144,71 158,68 158,266 144,264" fill={cfg.edgeFill} fillOpacity="0.85" />
            <polygon points="144,71 158,68 332,96 318,99" fill={cfg.edgeStroke} fillOpacity="0.5" />

            {cfg.pattern === 'fluted' && (
              <polygon points="158,68 332,96 332,282 158,266" fill={`url(#${uid}-flutes)`} />
            )}
            {cfg.pattern === 'textured' && (
              <polygon points="158,68 332,96 332,282 158,266" fill={`url(#${uid}-texture)`} />
            )}
            {cfg.pattern === 'frosted' && (
              <polygon points="158,68 332,96 332,282 158,266" fill="#E2E8F0" fillOpacity="0.28" />
            )}
            {cfg.pattern === 'etched' && (
              <g stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.4" fill="none">
                <line x1="178" y1="112" x2="312" y2="132" />
                <line x1="178" y1="142" x2="312" y2="162" />
                <line x1="178" y1="172" x2="312" y2="192" />
                <line x1="178" y1="202" x2="312" y2="222" />
                <line x1="218" y1="86" x2="218" y2="262" stroke="#38BDF8" strokeOpacity="0.55" />
                <line x1="274" y1="94" x2="274" y2="268" stroke="#F59E0B" strokeOpacity="0.45" />
              </g>
            )}

            <polygon points="158,68 332,96 332,282 158,266" fill={`url(#${uid}-sheen)`} />
            <polygon
              points="212,77 244,82 198,270 174,268"
              fill="#FFFFFF"
              fillOpacity="0.24"
            />
          </g>
        )}

        <text
          x="24"
          y="336"
          fill="#9AA8BC"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.04em"
        >
          {cfg.label}
        </text>
      </svg>

      {/* Continuous moving specular light sweep across the glass face */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.14] to-transparent animate-glass-sheen"
      />
    </div>
  );
}

interface ArchitecturalPlateProps {
  variant: 'igu-cutaway' | 'laminated-study' | 'facade-elevation';
  title: string;
  className?: string;
}

export function ArchitecturalPlate({
  variant,
  title,
  className = 'w-full h-full',
}: ArchitecturalPlateProps) {
  if (variant === 'igu-cutaway') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#070C15] via-[#0B1525] to-[#05070B] flex items-center justify-center ${className}`}
        role="img"
        aria-label={title}
      >
        <svg viewBox="0 0 480 400" className="w-full h-full animate-glass-float">
          <defs>
            <linearGradient id="igu-dark-pane" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
              <stop offset="50%" stopColor="#7DD3FC" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <rect x="28" y="28" width="424" height="344" fill="none" stroke="#38BDF8" strokeOpacity="0.25" strokeWidth="1" />
          <polygon points="118,86 154,74 154,310 118,322" fill="url(#igu-dark-pane)" stroke="#38BDF8" strokeWidth="1.6" />
          <rect x="154" y="256" width="84" height="44" fill="#1E293B" stroke="#94A3B8" strokeWidth="1" />
          <rect x="154" y="300" width="84" height="14" fill="#38BDF8" />
          <line x1="196" y1="92" x2="196" y2="244" stroke="#7DD3FC" strokeDasharray="5 5" strokeWidth="1.4" />
          <polygon points="238,86 274,74 274,310 238,322" fill="url(#igu-dark-pane)" stroke="#7DD3FC" strokeWidth="1.6" />
          <path d="M74,154 L118,154 L88,186" fill="none" stroke="#F59E0B" strokeWidth="2.2" />
          <path d="M74,198 L296,198" fill="none" stroke="#38BDF8" strokeWidth="1.6" strokeDasharray="4 4" />
          <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#E2E8F0">
            <text x="298" y="106">Exterior Float / Low-E Lite</text>
            <line x1="274" y1="102" x2="292" y2="102" stroke="#38BDF8" />
            <text x="298" y="162">Insulated Air Cavity</text>
            <line x1="202" y1="158" x2="292" y2="158" stroke="#7DD3FC" />
            <text x="298" y="276">Perimeter Thermal Spacer</text>
            <line x1="238" y1="272" x2="292" y2="272" stroke="#94A3B8" />
            <text x="298" y="310">Dual Hermetic Sealant</text>
            <line x1="238" y1="306" x2="292" y2="306" stroke="#F59E0B" />
          </g>
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.1] to-transparent animate-glass-sheen"
        />
      </div>
    );
  }

  if (variant === 'laminated-study') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#070B14] via-[#111829] to-[#05070B] flex items-center justify-center ${className}`}
        role="img"
        aria-label={title}
      >
        <svg viewBox="0 0 480 400" className="w-full h-full animate-glass-float">
          <rect x="28" y="28" width="424" height="344" fill="none" stroke="#38BDF8" strokeOpacity="0.22" strokeWidth="1" />
          <polygon points="104,132 284,82 376,120 196,170" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" strokeWidth="1.6" />
          <polygon points="104,192 284,142 376,180 196,230" fill="rgba(245,158,11,0.34)" stroke="#F59E0B" strokeWidth="1.6" />
          <polygon points="104,252 284,202 376,240 196,290" fill="rgba(125,211,252,0.18)" stroke="#7DD3FC" strokeWidth="1.6" />
          <line x1="240" y1="68" x2="240" y2="328" stroke="#94A3B8" strokeDasharray="3 4" strokeWidth="1" />
          <g fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#F4F7FB">
            <text x="52" y="96">01. Tempered / Float Glass Lite</text>
            <text x="52" y="336" fill="#F59E0B">02. Polymer Safety &amp; Acoustic Interlayer</text>
            <text x="52" y="354" fill="#9AA8BC">03. Bonded Structural Glass Substrate</text>
          </g>
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.1] to-transparent animate-glass-sheen"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#070B14] via-[#0D1726] to-[#05070B] flex items-center justify-center ${className}`}
      role="img"
      aria-label={title}
    >
      <svg viewBox="0 0 560 360" className="w-full h-full animate-glass-float">
        <g stroke="#38BDF8" strokeOpacity="0.28" strokeWidth="1">
          <line x1="60" y1="44" x2="500" y2="44" />
          <line x1="60" y1="138" x2="500" y2="138" />
          <line x1="60" y1="232" x2="500" y2="232" />
          <line x1="60" y1="316" x2="500" y2="316" />
          <line x1="60" y1="44" x2="60" y2="316" />
          <line x1="170" y1="44" x2="170" y2="316" />
          <line x1="280" y1="44" x2="280" y2="316" />
          <line x1="390" y1="44" x2="390" y2="316" />
          <line x1="500" y1="44" x2="500" y2="316" />
        </g>
        <polygon points="60,44 280,44 170,316 60,316" fill="#38BDF8" fillOpacity="0.14" />
        <polygon points="280,44 390,44 280,316 170,316" fill="#F59E0B" fillOpacity="0.12" />
        {[170, 280, 390].map((cx) =>
          [138, 232].map((cy) => (
            <g key={`${cx}-${cy}`} transform={`translate(${cx}, ${cy})`}>
              <circle r="7" fill="#0B111E" stroke="#38BDF8" strokeWidth="1.6" />
              <line x1="-14" y1="-14" x2="14" y2="14" stroke="#94A3B8" strokeWidth="1.4" />
              <line x1="14" y1="-14" x2="-14" y2="14" stroke="#94A3B8" strokeWidth="1.4" />
              <circle cx="-14" cy="-14" r="2.8" fill="#38BDF8" />
              <circle cx="14" cy="-14" r="2.8" fill="#F59E0B" />
              <circle cx="-14" cy="14" r="2.8" fill="#7DD3FC" />
              <circle cx="14" cy="14" r="2.8" fill="#F4F7FB" />
            </g>
          )),
        )}
        <text x="60" y="342" fill="#7DD3FC" fontSize="10" fontFamily="JetBrains Mono, monospace">
          POINT-SUPPORTED STRUCTURAL GLAZING ELEVATION
        </text>
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.1] to-transparent animate-glass-sheen"
      />
    </div>
  );
}
