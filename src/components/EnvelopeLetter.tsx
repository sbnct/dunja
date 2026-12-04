import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { soundEngine } from '../utils/soundEffects';

interface EnvelopeLetterProps {
  onTapSpark: () => void;
  onOpened: () => void;
  onGoFurther: () => void;
}

const REQUIRED_TAPS = 10;

export function EnvelopeLetter({
  onTapSpark,
  onOpened,
  onGoFurther,
}: EnvelopeLetterProps) {
  const [taps, setTaps] = useState(0);
  const [isOpening, setIsOpening] = useState(false);
  const [isOpened, setIsOpened] = useState(false);

  const handleEnvelopeTap = () => {
    if (isOpening || isOpened) return;

    soundEngine.unlock();
    const next = taps + 1;
    setTaps(next);

    if (next < REQUIRED_TAPS) {
      soundEngine.playEnvelopeTap(next);
      onTapSpark();
    } else {
      soundEngine.playEnvelopeOpen();
      setIsOpening(true);
      onOpened();
      window.setTimeout(() => {
        setIsOpened(true);
      }, 650);
    }
  };

  const progress = Math.min(1, taps / REQUIRED_TAPS);
  const tiltAngle = taps === 0 ? 0 : taps % 2 === 0 ? -3.5 : 3.5;
  const sealScale = Math.max(0.75, 1 - progress * 0.2);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center">
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="envelope-closed"
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.96 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex w-full flex-col items-center"
          >
            <p className="mb-3 text-sm font-medium tracking-wide text-zinc-300">
              A note for Dunja
            </p>
            <h2 className="font-sora mb-8 text-center text-2xl font-bold tracking-tight text-white text-balance sm:text-3xl">
              Something waited inside for you.
            </h2>

            {/* Interactive 10-tap envelope */}
            <motion.button
              type="button"
              onClick={handleEnvelopeTap}
              aria-label={`Tap envelope to open (${taps} of ${REQUIRED_TAPS} taps)`}
              animate={{
                rotate: isOpening ? 0 : tiltAngle,
                scale: isOpening ? 1.05 : 1 + progress * 0.04,
                y: isOpening ? -8 : 0,
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              className="group relative flex h-56 w-full max-w-[360px] cursor-pointer items-center justify-center rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 focus-visible:ring-offset-4 focus-visible:ring-offset-[#232429] sm:h-64 sm:max-w-[420px]"
            >
              {/* Soft glow behind envelope */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-3xl opacity-60 blur-2xl transition-opacity duration-300 group-hover:opacity-90"
                style={{
                  background:
                    'radial-gradient(circle, rgba(251,113,133,0.34) 0%, rgba(167,139,250,0.22) 60%, transparent 80%)',
                }}
              />

              {/* Envelope body */}
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-stone-200/80 bg-[#F7F3EB] shadow-2xl">
                {/* Inner letter peeking when opening */}
                <motion.div
                  initial={false}
                  animate={{
                    y: isOpening ? -42 : -progress * 10,
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="mx-auto mt-6 h-36 w-[86%] rounded-t-xl border border-stone-200 bg-white px-5 pt-4 text-left shadow-sm"
                >
                  <div className="h-2 w-24 rounded-sm bg-stone-200" />
                  <div className="mt-2.5 h-2 w-40 rounded-sm bg-stone-100" />
                  <div className="mt-2 h-2 w-32 rounded-sm bg-stone-100" />
                </motion.div>

                {/* Bottom pocket triangles */}
                <svg
                  viewBox="0 0 420 256"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 0L210 144L0 256V0Z"
                    fill="#EFE9DC"
                  />
                  <path
                    d="M420 0L210 144L420 256V0Z"
                    fill="#EBE4D5"
                  />
                  <path
                    d="M0 256L210 124L420 256H0Z"
                    fill="#F5F0E6"
                  />
                  <path
                    d="M0 256L210 124L420 256"
                    stroke="#E2D9C8"
                    strokeWidth="1.5"
                  />
                </svg>

                {/* Top envelope flap */}
                <motion.div
                  initial={false}
                  animate={{
                    rotateX: isOpening ? 165 : progress * 22,
                  }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: 'top center' }}
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[58%]"
                >
                  <svg
                    viewBox="0 0 420 150"
                    fill="none"
                    aria-hidden="true"
                    className="h-full w-full drop-shadow-sm"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 0H420L210 145L0 0Z"
                      fill="#FAF7F0"
                      stroke="#E2D9C8"
                      strokeWidth="1.5"
                    />
                  </svg>
                </motion.div>

                {/* Wax seal in center */}
                <motion.div
                  animate={{
                    scale: isOpening ? 0.4 : sealScale,
                    opacity: isOpening ? 0 : 1,
                    rotate: taps * 6,
                  }}
                  transition={{ duration: 0.25 }}
                  className="pointer-events-none absolute left-1/2 top-[53%] z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-rose-200/70 bg-rose-500 text-white shadow-lg"
                >
                  <span className="font-sora text-base font-bold tracking-tight">
                    13
                  </span>
                </motion.div>
              </div>
            </motion.button>

            {/* Clean unboxed tap counter and hairline progress */}
            <div className="mt-7 flex w-full max-w-[280px] flex-col items-center gap-2.5">
              <div className="flex w-full items-center justify-between text-xs font-medium text-zinc-300">
                <span>
                  {taps === 0
                    ? 'Click 10 times to open'
                    : taps < REQUIRED_TAPS
                      ? 'Keep tapping'
                      : 'Opening...'}
                </span>
                <span className="font-mono tabular-nums text-zinc-200">
                  {taps} / {REQUIRED_TAPS}
                </span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
                <motion.div
                  className="h-full bg-rose-400"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: progress }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: 'left center' }}
                />
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.article
            key="letter-opened"
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl"
          >
            <div className="rounded-2xl border border-stone-200/70 bg-[#FAF8F4] p-7 text-zinc-900 shadow-2xl sm:p-11">
              <div className="mb-6 flex items-center justify-between border-b border-stone-200/80 pb-4 text-xs font-medium text-stone-500">
                <span>For Dunja</span>
                <span aria-hidden="true">·</span>
                <span>13th Birthday</span>
              </div>

              <div className="space-y-4 text-[15px] leading-[1.72] text-zinc-800 sm:text-base">
                <p className="font-sora text-lg font-semibold tracking-tight text-zinc-950">
                  so... ur 13! now ur officially a teenager!
                </p>

                <p>
                  a lot of things happened to u this year. some of them are good,
                  some are bad, some just exist. but the only thing that matters
                  is that you are happy (I SUPPOSE), and i&apos;m glad i&apos;ve
                  met u and that i can celebrate ur birthday with u! &lt;3
                </p>

                <p>
                  i wish u have a fantastic day and i really wish that all your
                  dreams come true, you absolute legend. you are an incredible
                  person, and i&apos;m not telling it bcz it is your birthday, but
                  because it is the honest truth. you are the best person and the
                  best friend i&apos;ve ever met. you&apos;re always there for me
                  whenever I need support or just someone to listen, you
                  understand me, and you truly care, and i am endlessly grateful
                  for all of that.
                </p>

                <p>happy birthday, dunja! and good luck in puerto rico ^^</p>

                <p className="font-sora pt-2 text-base font-semibold text-zinc-950">
                  &lt;3, max
                </p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.4 }}
              className="mt-8 flex justify-center"
            >
              <button
                type="button"
                onClick={onGoFurther}
                className="font-sora inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl bg-white px-7 py-3 text-sm font-semibold text-zinc-950 shadow-lg transition-all duration-150 hover:-translate-y-0.5 hover:bg-rose-50 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 whitespace-nowrap shrink-0"
              >
                <span>go further!</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}
