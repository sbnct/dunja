import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react';
import { soundEngine } from '../utils/soundEffects';

export interface MemoryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export const MEMORY_PHOTOS: MemoryPhoto[] = [
  {
    id: 'mall-selfie',
    src: '/assets/aistudio/image_772c0a19.png',
    alt: 'Dunja and Max smiling together in front of an indoor tree',
    caption: 'Dunja & Max',
  },
  {
    id: 'calculator-laugh',
    src: '/assets/aistudio/image_f4f569ad.png',
    alt: 'Dunja laughing while holding up a scientific calculator',
    caption: 'Pure chaos',
  },
  {
    id: 'max-pigtails',
    src: '/assets/aistudio/image_a30b698f.png',
    alt: 'Max wearing two small pink hair ties in his hair',
    caption: 'Peak styling',
  },
  {
    id: 'cat-phone',
    src: '/assets/aistudio/image_7131ddfe.png',
    alt: 'Cute cat illustration holding a green retro phone handset',
    caption: 'Always on the line (part 1)',
  },
  {
    id: 'dog-phone',
    src: '/assets/aistudio/image_8b225bde.png',
    alt: 'Cute puppy illustration holding a red retro phone handset',
    caption: 'Always on the line (part 2)',
  },
];

function ResilientPhoto({
  photo,
  className,
  imgClassName,
}: {
  photo: MemoryPhoto;
  className?: string;
  imgClassName?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-zinc-800/80 p-6 text-center text-zinc-300 ${className ?? ''}`}
      >
        <ImageOff className="h-6 w-6 text-zinc-400" aria-hidden="true" />
        <span className="text-xs font-medium">{photo.caption}</span>
      </div>
    );
  }

  return (
    <img
      src={photo.src}
      alt={photo.alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={imgClassName ?? 'h-full w-full object-cover'}
    />
  );
}

export function MemoriesGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openPhoto = (index: number) => {
    soundEngine.playPhotoClick();
    setActiveIndex(index);
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        soundEngine.playPhotoClick();
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % MEMORY_PHOTOS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        soundEngine.playPhotoClick();
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + MEMORY_PHOTOS.length) % MEMORY_PHOTOS.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? MEMORY_PHOTOS[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* Photo 1: Featured portrait */}
        <motion.button
          type="button"
          onClick={() => openPhoto(0)}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 text-left shadow-xl transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 md:col-span-4"
        >
          <ResilientPhoto
            photo={MEMORY_PHOTOS[0]}
            imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4">
            <p className="text-xs font-medium text-zinc-100">
              {MEMORY_PHOTOS[0].caption}
            </p>
          </div>
        </motion.button>

        {/* Photo 2: Dunja calculator laugh */}
        <motion.button
          type="button"
          onClick={() => openPhoto(1)}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 text-left shadow-xl transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 md:col-span-4"
        >
          <ResilientPhoto
            photo={MEMORY_PHOTOS[1]}
            imgClassName="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4">
            <p className="text-xs font-medium text-zinc-100">
              {MEMORY_PHOTOS[1].caption}
            </p>
          </div>
        </motion.button>

        {/* Photo 3: Max pigtails */}
        <motion.button
          type="button"
          onClick={() => openPhoto(2)}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.29, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 text-left shadow-xl transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 md:col-span-4"
        >
          <ResilientPhoto
            photo={MEMORY_PHOTOS[2]}
            imgClassName="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4">
            <p className="text-xs font-medium text-zinc-100">
              {MEMORY_PHOTOS[2].caption}
            </p>
          </div>
        </motion.button>

        {/* Photos 4 & 5: Matching phone-cord cat & puppy side-by-side */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden rounded-2xl border border-white/15 bg-white shadow-xl md:col-span-12"
        >
          <div className="grid grid-cols-2 items-center bg-white">
            <button
              type="button"
              onClick={() => openPhoto(3)}
              aria-label="View cat on phone illustration"
              className="group relative flex aspect-[16/10] cursor-pointer items-center justify-end overflow-hidden bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-rose-400 sm:aspect-[16/8]"
            >
              <ResilientPhoto
                photo={MEMORY_PHOTOS[3]}
                imgClassName="h-full w-full object-contain object-right transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>

            <button
              type="button"
              onClick={() => openPhoto(4)}
              aria-label="View puppy on phone illustration"
              className="group relative flex aspect-[16/10] cursor-pointer items-center justify-start overflow-hidden bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-rose-400 sm:aspect-[16/8]"
            >
              <ResilientPhoto
                photo={MEMORY_PHOTOS[4]}
                imgClassName="h-full w-full object-contain object-left transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
          </div>
          <div className="flex items-center justify-between border-t border-zinc-100 bg-white px-5 py-3 text-xs font-medium text-zinc-600">
            <span>Matching call icons</span>
            <span className="text-zinc-400">Click any photo to enlarge</span>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <span className="text-xs font-medium text-zinc-300">
                  {activePhoto.caption} ·{' '}
                  <span className="font-mono tabular-nums text-zinc-400">
                    {activeIndex + 1} / {MEMORY_PHOTOS.length}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close photo viewer"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative flex min-h-[300px] items-center justify-center bg-zinc-950 p-4 sm:min-h-[440px]">
                <ResilientPhoto
                  photo={activePhoto}
                  imgClassName="max-h-[68vh] w-auto max-w-full rounded-xl object-contain"
                />

                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    openPhoto(
                      (activeIndex - 1 + MEMORY_PHOTOS.length) %
                        MEMORY_PHOTOS.length
                    )
                  }
                  className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white transition-colors hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() =>
                    openPhoto((activeIndex + 1) % MEMORY_PHOTOS.length)
                  }
                  className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white transition-colors hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
