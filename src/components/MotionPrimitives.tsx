import { useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from 'framer-motion';

/**
 * Razor-thin scroll progress beam pinned to the top edge of the viewport.
 */
export function ScrollProgressBeam() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-[#38BDF8] via-[#E2F2FF] to-[#F59E0B] pointer-events-none"
    />
  );
}

interface TiltGlassCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  maxTilt?: number;
}

/**
 * Interactive 3D perspective tilt glass card with cursor-tracked specular rim highlight
 * and smooth spring-damped physics.
 */
export function TiltGlassCard({
  children,
  className = '',
  spotlightColor = 'rgba(56, 189, 248, 0.16)',
  maxTilt = 7,
}: TiltGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}% ${mouseY}%, ${spotlightColor}, transparent 68%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    mouseX.set(px);
    mouseY.set(py);

    const nx = (px - 50) / 50; // -1 to 1
    const ny = (py - 50) / 50; // -1 to 1
    rawRotateY.set(nx * maxTilt);
    rawRotateX.set(-ny * maxTilt);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div style={{ perspective: '1100px' }} className="h-full">
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative h-full rounded-2xl obsidian-glass transition-colors duration-200 overflow-hidden ${className}`}
      >
        {/* Dynamic cursor-tracking specular glass reflection */}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute inset-0 z-10"
        />
        <div className="relative z-20 h-full flex flex-col">{children}</div>
      </motion.div>
    </div>
  );
}

interface KineticHeadingProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3';
}

/**
 * Masked editorial kinetic heading that rises cleanly into view.
 */
export function KineticHeading({
  children,
  className = '',
  delay = 0,
  as = 'h2',
}: KineticHeadingProps) {
  const Tag = as;
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: '36%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        <Tag className={className}>{children}</Tag>
      </motion.div>
    </div>
  );
}

const MARQUEE_ITEMS = [
  'Architectural Float Glass',
  'Thermal Tempering',
  'Precision CNC Edging',
  'Acoustic Laminated Units',
  'Double-Glazed IGU',
  'Low-E Solar Control',
  'Curved & Bent Glass',
  'Wholesale & Project Supply',
];

/**
 * Continuous seamless architectural marquee band separating major chapters.
 */
export function GlassMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      aria-label="KL Groups of Industries capabilities"
      className="relative overflow-hidden border-y border-white/[0.08] bg-[#070B12] py-4 select-none"
    >
      <div className="flex w-max animate-marquee">
        {repeated.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="flex items-center gap-8 px-4 text-xs sm:text-sm font-medium tracking-[0.14em] text-[#9AA8BC] whitespace-nowrap"
          >
            <span className="hover:text-[#F4F7FB] transition-colors">{item}</span>
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rotate-45 bg-[#38BDF8]/70 shrink-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

interface KineticPageHeroProps {
  kicker: string;
  title: ReactNode;
  description: string;
  actions?: ReactNode;
  accent?: 'ice' | 'furnace';
}

/**
 * Animated 3D-perspective dark architectural hero banner for secondary pages
 * (About, Products, Gallery, Contact).
 */
export function KineticPageHero({
  kicker,
  title,
  description,
  actions,
  accent = 'ice',
}: KineticPageHeroProps) {
  const accentText = accent === 'furnace' ? 'text-[#F59E0B]' : 'text-[#38BDF8]';
  const glowA =
    accent === 'furnace' ? 'bg-[#F59E0B]/14' : 'bg-[#38BDF8]/14';
  const glowB =
    accent === 'furnace' ? 'bg-[#38BDF8]/10' : 'bg-[#F59E0B]/10';

  return (
    <section className="relative overflow-hidden bg-[#05070B] pt-20 pb-20 lg:pt-28 lg:pb-26 border-b border-white/[0.08]">
      {/* Animated architectural grid + floating 3D glass planes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 architectural-grid opacity-80" />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -14, 0], rotate: [12, 16, 12] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-12 right-[8%] w-72 h-72 rounded-3xl border border-white/[0.09] bg-gradient-to-br from-[#38BDF8]/[0.08] via-white/[0.02] to-transparent"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 16, 0], rotate: [-10, -15, -10] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-16 right-[20%] w-56 h-56 rounded-2xl border border-[#F59E0B]/20 bg-gradient-to-tr from-[#F59E0B]/[0.07] to-transparent"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 left-[15%] w-[420px] h-[420px] rounded-full blur-[130px] ${glowA}`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-24 right-[10%] w-[360px] h-[360px] rounded-full blur-[120px] ${glowB}`}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`text-xs font-mono font-medium tracking-[0.22em] mb-4 ${accentText}`}
          >
            {kicker}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F4F7FB] leading-[1.06] mb-5"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-[#9AA8BC] max-w-2xl leading-relaxed"
          >
            {description}
          </motion.p>
        </div>

        {actions && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3 shrink-0"
          >
            {actions}
          </motion.div>
        )}
      </div>
    </section>
  );
}
