import { motion } from 'motion/react';

export type WrappedStage = 'hero' | 'envelope' | 'crisis' | 'memories' | 'finale';

interface CornerGradientBackdropProps {
  colorsConverged: boolean;
  stage: WrappedStage;
}

const STAGE_THEMES: Record<
  WrappedStage,
  {
    topLeft: string;
    topRight: string;
    bottomLeft: string;
    bottomRight: string;
    ribbonStroke: string;
    opacity: number;
  }
> = {
  hero: {
    topLeft:
      'radial-gradient(circle, rgba(255, 77, 109, 0.82) 0%, rgba(255, 77, 109, 0.28) 52%, transparent 74%)',
    topRight:
      'radial-gradient(circle, rgba(139, 92, 246, 0.78) 0%, rgba(56, 189, 248, 0.28) 54%, transparent 74%)',
    bottomLeft:
      'radial-gradient(circle, rgba(255, 159, 28, 0.75) 0%, rgba(251, 146, 60, 0.24) 52%, transparent 74%)',
    bottomRight:
      'radial-gradient(circle, rgba(30, 215, 96, 0.7) 0%, rgba(45, 212, 191, 0.26) 54%, transparent 74%)',
    ribbonStroke: 'rgba(255, 255, 255, 0.08)',
    opacity: 0.72,
  },
  envelope: {
    topLeft:
      'radial-gradient(circle, rgba(244, 63, 94, 0.78) 0%, rgba(217, 70, 239, 0.25) 54%, transparent 75%)',
    topRight:
      'radial-gradient(circle, rgba(124, 58, 237, 0.76) 0%, rgba(99, 102, 241, 0.28) 54%, transparent 75%)',
    bottomLeft:
      'radial-gradient(circle, rgba(251, 113, 133, 0.68) 0%, rgba(249, 115, 22, 0.22) 54%, transparent 75%)',
    bottomRight:
      'radial-gradient(circle, rgba(56, 189, 248, 0.62) 0%, rgba(167, 139, 250, 0.24) 54%, transparent 75%)',
    ribbonStroke: 'rgba(251, 113, 133, 0.14)',
    opacity: 0.66,
  },
  crisis: {
    topLeft:
      'radial-gradient(circle, rgba(99, 102, 241, 0.82) 0%, rgba(59, 130, 246, 0.3) 54%, transparent 75%)',
    topRight:
      'radial-gradient(circle, rgba(255, 77, 109, 0.78) 0%, rgba(244, 63, 94, 0.28) 54%, transparent 75%)',
    bottomLeft:
      'radial-gradient(circle, rgba(30, 215, 96, 0.62) 0%, rgba(16, 185, 129, 0.22) 54%, transparent 75%)',
    bottomRight:
      'radial-gradient(circle, rgba(168, 85, 247, 0.72) 0%, rgba(79, 70, 229, 0.26) 54%, transparent 75%)',
    ribbonStroke: 'rgba(129, 140, 248, 0.16)',
    opacity: 0.68,
  },
  memories: {
    topLeft:
      'radial-gradient(circle, rgba(255, 159, 28, 0.78) 0%, rgba(251, 113, 133, 0.28) 54%, transparent 75%)',
    topRight:
      'radial-gradient(circle, rgba(56, 189, 248, 0.76) 0%, rgba(52, 211, 153, 0.26) 54%, transparent 75%)',
    bottomLeft:
      'radial-gradient(circle, rgba(244, 114, 182, 0.7) 0%, rgba(168, 85, 247, 0.24) 54%, transparent 75%)',
    bottomRight:
      'radial-gradient(circle, rgba(250, 204, 21, 0.68) 0%, rgba(249, 115, 22, 0.22) 54%, transparent 75%)',
    ribbonStroke: 'rgba(251, 191, 36, 0.14)',
    opacity: 0.65,
  },
  finale: {
    topLeft:
      'radial-gradient(circle, rgba(30, 215, 96, 0.78) 0%, rgba(16, 185, 129, 0.28) 54%, transparent 75%)',
    topRight:
      'radial-gradient(circle, rgba(255, 77, 109, 0.8) 0%, rgba(244, 63, 94, 0.28) 54%, transparent 75%)',
    bottomLeft:
      'radial-gradient(circle, rgba(56, 189, 248, 0.76) 0%, rgba(99, 102, 241, 0.26) 54%, transparent 75%)',
    bottomRight:
      'radial-gradient(circle, rgba(255, 159, 28, 0.76) 0%, rgba(251, 191, 36, 0.26) 54%, transparent 75%)',
    ribbonStroke: 'rgba(30, 215, 96, 0.16)',
    opacity: 0.75,
  },
};

export function CornerGradientBackdrop({
  colorsConverged,
  stage,
}: CornerGradientBackdropProps) {
  const theme = STAGE_THEMES[stage];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden bg-[#222328]"
    >
      {/* Neutral gray base canvas */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(52, 54, 62, 0.38) 0%, rgba(24, 25, 30, 0.94) 76%)',
        }}
      />

      {/* Top-Left corner bloom */}
      <motion.div
        initial={{ x: '-44vw', y: '-44vh', scale: 0.72, opacity: 0.95 }}
        animate={
          colorsConverged
            ? {
                x: '-14vw',
                y: '-12vh',
                scale: 1.2,
                opacity: theme.opacity,
              }
            : { x: '-44vw', y: '-44vh', scale: 0.72, opacity: 0.95 }
        }
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-1/2 top-1/2 -ml-[340px] -mt-[340px] h-[680px] w-[680px] rounded-full blur-[110px]"
        style={{ background: theme.topLeft }}
      />

      {/* Top-Right corner bloom */}
      <motion.div
        initial={{ x: '44vw', y: '-44vh', scale: 0.72, opacity: 0.95 }}
        animate={
          colorsConverged
            ? {
                x: '15vw',
                y: '-10vh',
                scale: 1.18,
                opacity: theme.opacity,
              }
            : { x: '44vw', y: '-44vh', scale: 0.72, opacity: 0.95 }
        }
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
        className="absolute left-1/2 top-1/2 -ml-[320px] -mt-[320px] h-[640px] w-[640px] rounded-full blur-[110px]"
        style={{ background: theme.topRight }}
      />

      {/* Bottom-Left corner bloom */}
      <motion.div
        initial={{ x: '-44vw', y: '44vh', scale: 0.72, opacity: 0.95 }}
        animate={
          colorsConverged
            ? {
                x: '-16vw',
                y: '14vh',
                scale: 1.15,
                opacity: theme.opacity * 0.92,
              }
            : { x: '-44vw', y: '44vh', scale: 0.72, opacity: 0.95 }
        }
        transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
        className="absolute left-1/2 top-1/2 -ml-[310px] -mt-[310px] h-[620px] w-[620px] rounded-full blur-[110px]"
        style={{ background: theme.bottomLeft }}
      />

      {/* Bottom-Right corner bloom */}
      <motion.div
        initial={{ x: '44vw', y: '44vh', scale: 0.72, opacity: 0.95 }}
        animate={
          colorsConverged
            ? {
                x: '14vw',
                y: '14vh',
                scale: 1.2,
                opacity: theme.opacity * 0.95,
              }
            : { x: '44vw', y: '44vh', scale: 0.72, opacity: 0.95 }
        }
        transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="absolute left-1/2 top-1/2 -ml-[320px] -mt-[320px] h-[640px] w-[640px] rounded-full blur-[115px]"
        style={{ background: theme.bottomRight }}
      />

      {/* Spotify Wrapped kinetic geometric waves & concentric vinyl arcs */}
      <motion.svg
        initial={{ opacity: 0, scale: 0.96 }}
        animate={
          colorsConverged
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 0.96 }
        }
        transition={{ duration: 1.1, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        {/* Bold sweeping Wrapped ribbons */}
        <motion.path
          d="M-120 680 C 260 520, 480 820, 860 580 C 1140 400, 1280 560, 1580 340"
          stroke={theme.ribbonStroke}
          strokeWidth="44"
          strokeLinecap="round"
          animate={{ x: [0, 18, 0], y: [0, -10, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M-140 220 C 180 360, 460 80, 760 250 C 1060 420, 1260 120, 1560 210"
          stroke={theme.ribbonStroke}
          strokeWidth="26"
          strokeLinecap="round"
          animate={{ x: [0, -16, 0], y: [0, 12, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Subtle kinetic vinyl / orbital arcs */}
        <motion.circle
          cx="1240"
          cy="180"
          r="210"
          stroke={theme.ribbonStroke}
          strokeWidth="2"
          strokeDasharray="14 14"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '1240px 180px' }}
        />
        <motion.circle
          cx="180"
          cy="760"
          r="170"
          stroke={theme.ribbonStroke}
          strokeWidth="2"
          strokeDasharray="10 18"
          animate={{ rotate: -360 }}
          transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '180px 760px' }}
        />
      </motion.svg>
    </div>
  );
}
