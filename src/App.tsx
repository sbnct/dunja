import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ImageOff,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ConfettiCanvas, ConfettiHandle } from './components/ConfettiCanvas';
import {
  CornerGradientBackdrop,
  WrappedStage,
} from './components/CornerGradientBackdrop';
import { EnvelopeLetter } from './components/EnvelopeLetter';
import { MemoriesGallery } from './components/MemoriesGallery';
import { soundEngine } from './utils/soundEffects';

const STAGE_ORDER: WrappedStage[] = [
  'hero',
  'envelope',
  'crisis',
  'memories',
  'finale',
];

const STAGE_LABELS: Record<WrappedStage, string> = {
  hero: 'Intro',
  envelope: 'Letter',
  crisis: 'Survival',
  memories: 'Memories',
  finale: '2026',
};

function HeroFeaturedPhoto() {
  const [failed, setFailed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, rotate: 2.5, scale: 0.96 }}
      animate={{ opacity: 1, rotate: 1.5, scale: 1 }}
      whileHover={{ rotate: 0, scale: 1.015 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="relative h-full min-h-[340px] w-full overflow-hidden rounded-2xl border-2 border-white/20 bg-zinc-900 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] sm:min-h-[430px]"
    >
      {failed ? (
        <div className="flex h-full min-h-[340px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-rose-500/20 via-zinc-900 to-violet-500/20 p-8 text-center">
          <ImageOff className="h-7 w-7 text-zinc-400" aria-hidden="true" />
          <p className="font-sora text-sm font-medium text-zinc-200">
            Dunja &amp; Max
          </p>
        </div>
      ) : (
        <img
          src="/assets/aistudio/image_772c0a19.png"
          alt="Dunja and Max smiling together in front of an indoor tree"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-center"
        />
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/85 via-black/40 to-transparent px-5 py-4">
        <p className="font-sora text-xs font-semibold tracking-wide text-white">
          Dunja &amp; Max
        </p>
        <p className="font-mono text-xs tabular-nums text-[#1ED760]">2026</p>
      </div>
    </motion.div>
  );
}

export default function App() {
  const confettiRef = useRef<ConfettiHandle | null>(null);
  const timersRef = useRef<number[]>([]);

  const [replayKey, setReplayKey] = useState(0);
  const [stage, setStage] = useState<WrappedStage>('hero');
  const [highestVisited, setHighestVisited] = useState(0);
  const [colorsConverged, setColorsConverged] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const [muted, setMuted] = useState(false);

  const clearScheduledTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const runOpeningSequence = useCallback(
    (playSwell = false) => {
      clearScheduledTimers();
      setStage('hero');
      setHighestVisited(0);
      setColorsConverged(false);
      setHeroVisible(false);

      const t1 = window.setTimeout(() => {
        setColorsConverged(true);
        if (playSwell) {
          soundEngine.playIntroSwell();
        }
      }, 120);

      const t2 = window.setTimeout(() => {
        confettiRef.current?.shower();
        if (playSwell) {
          soundEngine.playConfettiPop();
        }
      }, 1050);

      const t3 = window.setTimeout(() => {
        setHeroVisible(true);
      }, 1220);

      timersRef.current = [t1, t2, t3];
    },
    [clearScheduledTimers]
  );

  useEffect(() => {
    runOpeningSequence(false);
    return () => clearScheduledTimers();
  }, [runOpeningSequence]);

  // Unlock Web Audio cleanly on first pointer/keyboard interaction
  useEffect(() => {
    const unlockAudio = () => {
      soundEngine.unlock();
    };
    window.addEventListener('pointerdown', unlockAudio, { once: true });
    window.addEventListener('keydown', unlockAudio, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, []);

  const goToStage = (nextStage: WrappedStage) => {
    const nextIdx = STAGE_ORDER.indexOf(nextStage);
    setHighestVisited((prev) => Math.max(prev, nextIdx));
    setStage(nextStage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    soundEngine.setMuted(nextMuted);
    if (!nextMuted) {
      soundEngine.unlock();
      soundEngine.playButtonClick();
    }
  };

  const handleStartWrapped = () => {
    soundEngine.unlock();
    soundEngine.playWhooshTransition();
    goToStage('envelope');
  };

  const handleGoFurtherFromLetter = () => {
    soundEngine.unlock();
    soundEngine.playConfettiPop();
    soundEngine.playWhooshTransition();
    confettiRef.current?.burst();
    goToStage('crisis');
  };

  const handleGoToMemories = () => {
    soundEngine.unlock();
    soundEngine.playWhooshTransition();
    goToStage('memories');
  };

  const handleGoToFinale = () => {
    soundEngine.unlock();
    soundEngine.playFinaleFanfare();
    confettiRef.current?.shower();
    goToStage('finale');
  };

  const handleRenew = () => {
    soundEngine.unlock();
    soundEngine.playButtonClick();
    setReplayKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    runOpeningSequence(true);
  };

  const handleBack = () => {
    const idx = STAGE_ORDER.indexOf(stage);
    if (idx > 0) {
      soundEngine.playWhooshTransition();
      setStage(STAGE_ORDER[idx - 1]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const stageIndex = STAGE_ORDER.indexOf(stage);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#222328] text-zinc-100">
      <CornerGradientBackdrop
        key={`backdrop-${replayKey}`}
        colorsConverged={colorsConverged}
        stage={stage}
      />

      <ConfettiCanvas ref={confettiRef} />

      {/* Spotify Wrapped Story Progress Header */}
      <motion.header
        initial={false}
        animate={{ opacity: heroVisible ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-20 mx-auto w-full max-w-6xl px-6 pt-4 pb-2 sm:px-10"
      >
        {/* Story progress segments */}
        <div
          aria-label="Wrapped chapters"
          className="mb-3 grid grid-cols-5 gap-2"
        >
          {STAGE_ORDER.map((item, idx) => {
            const isActive = idx === stageIndex;
            const isCompleted = idx < stageIndex;
            const isReachable = idx <= highestVisited;

            return (
              <button
                key={item}
                type="button"
                disabled={!isReachable}
                onClick={() => {
                  if (!isReachable || idx === stageIndex) return;
                  soundEngine.playWhooshTransition();
                  setStage(item);
                }}
                aria-label={`Chapter ${idx + 1}: ${STAGE_LABELS[item]}`}
                className={`group relative h-1.5 overflow-hidden rounded-full bg-white/20 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ED760] ${
                  isReachable ? 'cursor-pointer hover:bg-white/30' : 'cursor-default'
                }`}
              >
                <motion.span
                  initial={false}
                  animate={{
                    scaleX: isCompleted || isActive ? 1 : 0,
                  }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: 'left center' }}
                  className={`block h-full w-full rounded-full ${
                    isActive ? 'bg-[#1ED760]' : 'bg-white/90'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Clean single-row bar */}
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
            <span className="font-sora text-sm font-bold tracking-tight text-white">
              Dunja 13 Wrapped
            </span>
            <span className="text-zinc-500" aria-hidden="true">
              ·
            </span>
            <span className="text-xs font-medium text-zinc-300">
              {STAGE_LABELS[stage]}
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {stage !== 'hero' && (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-xs font-medium text-zinc-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ED760] whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-black/25 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ED760] whitespace-nowrap shrink-0"
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-[#1ED760]" aria-hidden="true" />
              )}
              <span>{muted ? 'Sound off' : 'Sound on'}</span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Main Centered Stage */}
      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-92px)] w-full max-w-6xl flex-col justify-center px-6 pb-16 pt-4 sm:px-10">
        <AnimatePresence mode="wait">
          {stage === 'hero' && heroVisible && (
            <motion.section
              key={`hero-${replayKey}`}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -22, scale: 0.98 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="grid w-full grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12"
            >
              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="mb-4 text-xs font-semibold tracking-wide text-[#1ED760]">
                  <span>2026 Edition</span>
                  <span className="mx-2 text-zinc-400" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-zinc-200">13th Birthday Recap</span>
                </p>

                <h1 className="font-sora text-4xl font-bold leading-[1.06] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
                  Happy Birthday! Let&apos;s review the year.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-200">
                  Your turning-13 highlights, one hidden letter, and the
                  moments worth keeping forever.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleStartWrapped}
                    className="font-sora inline-flex min-h-[50px] cursor-pointer items-center gap-3 rounded-xl bg-[#1ED760] px-8 py-3.5 text-sm font-bold text-zinc-950 shadow-[0_14px_34px_-8px_rgba(30,215,96,0.55)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#2ce870] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
                  >
                    <span>Dunja 13 wrapped</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <HeroFeaturedPhoto />
              </div>
            </motion.section>
          )}

          {stage === 'envelope' && (
            <motion.section
              key={`envelope-${replayKey}`}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -22 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="w-full py-4"
            >
              <EnvelopeLetter
                onTapSpark={() => confettiRef.current?.spark()}
                onOpened={() => confettiRef.current?.burst()}
                onGoFurther={handleGoFurtherFromLetter}
              />
            </motion.section>
          )}

          {stage === 'crisis' && (
            <motion.section
              key="crisis"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -22 }}
              transition={{ duration: 0.45 }}
              className="mx-auto flex w-full max-w-4xl flex-col items-start py-6"
            >
              <div className="w-full rounded-3xl border border-white/15 bg-black/30 p-8 shadow-2xl backdrop-blur-md sm:p-12 lg:p-14">
                <motion.p
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="font-sora text-lg font-semibold text-[#1ED760] sm:text-xl"
                >
                  This year...
                </motion.p>

                <motion.h2
                  initial={{ opacity: 0, y: 28, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: 0.28,
                    duration: 0.65,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-sora mt-4 text-4xl font-bold leading-[1.08] tracking-tight text-white text-balance sm:text-6xl"
                >
                  You survived an existential crisis.
                </motion.h2>

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.55, duration: 0.5 }}
                  style={{ transformOrigin: 'left center' }}
                  className="my-7 h-px w-24 bg-rose-400/80"
                />

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.62,
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg"
                >
                  I suppose it still continues, but I can say you are better
                  than you were. I&apos;m proud of you.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.85, duration: 0.45 }}
                  className="mt-10"
                >
                  <button
                    type="button"
                    onClick={handleGoToMemories}
                    className="font-sora inline-flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-zinc-950 shadow-xl transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1ED760] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </motion.div>
              </div>
            </motion.section>
          )}

          {stage === 'memories' && (
            <motion.section
              key="memories"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -22 }}
              transition={{ duration: 0.45 }}
              className="mx-auto w-full max-w-5xl py-4"
            >
              <div className="mb-8 max-w-3xl">
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="font-sora text-lg font-semibold text-amber-300 sm:text-xl"
                >
                  This year...
                </motion.p>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.18,
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-sora mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-white text-balance sm:text-4xl lg:text-5xl"
                >
                  We had a lot of unforgettable memories.
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.34, duration: 0.5 }}
                  className="mt-4 text-sm leading-relaxed text-zinc-200 sm:text-base"
                >
                  I will never forget some moments :) I&apos;m sorry there are
                  just a few photos, older photos are no longer available on my
                  phone, it&apos;s on the old one (
                </motion.p>
              </div>

              <MemoriesGallery />

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="mt-9 flex justify-end"
              >
                <button
                  type="button"
                  onClick={handleGoToFinale}
                  className="font-sora inline-flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl bg-[#1ED760] px-7 py-3.5 text-sm font-bold text-zinc-950 shadow-xl transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#2ce870] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
                >
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.div>
            </motion.section>
          )}

          {stage === 'finale' && (
            <motion.section
              key="finale"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto w-full max-w-4xl py-6"
            >
              {/* Spotify Wrapped Finale Summary Poster Card */}
              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-zinc-950/75 p-8 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md sm:p-12 lg:p-14">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#1ED760]/20 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-rose-500/20 blur-3xl"
                />

                <div className="relative space-y-5 sm:space-y-7">
                  <motion.h2
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.1,
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="font-sora text-4xl font-bold tracking-tight text-white sm:text-6xl"
                  >
                    Happy Birthday.
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.45,
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="font-sora text-4xl font-bold tracking-tight text-rose-300 sm:text-6xl"
                  >
                    Don&apos;t fall apart.
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.8,
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="font-sora text-4xl font-bold tracking-tight text-[#1ED760] sm:text-6xl"
                  >
                    Good luck in Puerto Rico.
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.05, duration: 0.45 }}
                  className="relative mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-7"
                >
                  <div className="text-xs font-medium text-zinc-300">
                    <span>Dunja 13 Wrapped</span>
                    <span className="mx-2 text-zinc-500" aria-hidden="true">
                      ·
                    </span>
                    <span>From Max</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleRenew}
                    className="font-sora inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl bg-white px-7 py-3 text-sm font-bold text-zinc-950 shadow-xl transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1ED760] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Renew</span>
                  </button>
                </motion.div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
