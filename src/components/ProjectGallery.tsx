import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { useState } from 'react';
import type { ProjectScreenshot } from '../config/portfolio';

interface ProjectGalleryProps {
  screenshots: ProjectScreenshot[];
  activeIndex?: number;
  onIndexChange?: (index: number) => void;
  onExpand?: () => void;
  mode?: 'card' | 'modal';
}

export function ProjectGallery({
  screenshots,
  activeIndex,
  onIndexChange,
  onExpand,
  mode = 'card',
}: ProjectGalleryProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const currentIndex = activeIndex ?? internalIndex;
  const current = screenshots[currentIndex] ?? screenshots[0];

  const selectIndex = (next: number) => {
    const wrapped = (next + screenshots.length) % screenshots.length;
    if (onIndexChange) {
      onIndexChange(wrapped);
    } else {
      setInternalIndex(wrapped);
    }
  };

  if (!current) return null;

  const isModal = mode === 'modal';

  return (
    <div
      className={`flex h-full flex-col justify-between gap-3.5 ${
        isModal
          ? 'bg-[#0A0716]/95 p-4 sm:p-6'
          : 'bg-gradient-to-br from-[#120D27]/90 via-[#0B0818]/90 to-[#080711]/95 p-4 sm:p-5 lg:p-6'
      }`}
    >
      {/* Main selected screenshot stage */}
      <div className="relative overflow-hidden rounded-2xl border border-[#8B5CF6]/28 bg-[#070511] shadow-[0_18px_48px_-20px_rgba(0,0,0,0.9)]">
        <div
          className={`relative w-full overflow-hidden ${
            isModal ? 'aspect-[2/1] max-h-[52vh]' : 'aspect-[2/1]'
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={current.src}
              src={current.src}
              alt={current.alt}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.01 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              loading={isModal ? 'eager' : 'lazy'}
              className="h-full w-full object-contain object-center"
            />
          </AnimatePresence>

          {/* Click overlay to open full modal from card */}
          {onExpand ? (
            <button
              type="button"
              onClick={onExpand}
              aria-label={`Inspect ${current.title} in larger view`}
              className="group/expand absolute inset-0 cursor-pointer focus-visible:outline-offset-[-3px]"
            >
              <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#080711]/82 px-2.5 py-1 font-mono text-[10px] font-medium text-[#F5F5FA] opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover/expand:opacity-100 group-focus-visible/expand:opacity-100">
                <Maximize2 className="h-3 w-3 text-[#35E8ED]" />
                <span>Expand</span>
              </span>
            </button>
          ) : null}

          {/* Prev / Next arrows */}
          {screenshots.length > 1 ? (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  selectIndex(currentIndex - 1);
                }}
                aria-label="Previous screenshot"
                className="absolute left-2.5 top-1/2 z-10 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-[#080711]/78 text-[#F5F5FA] backdrop-blur-md transition-all hover:scale-105 hover:border-[#35E8ED]/65 hover:text-[#35E8ED] sm:h-9 sm:w-9"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  selectIndex(currentIndex + 1);
                }}
                aria-label="Next screenshot"
                className="absolute right-2.5 top-1/2 z-10 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-[#080711]/78 text-[#F5F5FA] backdrop-blur-md transition-all hover:scale-105 hover:border-[#35E8ED]/65 hover:text-[#35E8ED] sm:h-9 sm:w-9"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          ) : null}
        </div>

        {/* Caption bar */}
        <div className="flex flex-col gap-1 border-t border-white/10 bg-[#0D091D]/92 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-4 sm:py-3">
          <div className="min-w-0">
            <p className="font-display text-xs font-semibold text-[#F5F5FA] sm:text-sm">
              {current.title}
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-[#A3A0B5] sm:text-xs">
              {current.caption}
            </p>
          </div>
          <span className="shrink-0 self-start rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/14 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#D8B4FE] sm:self-center">
            {currentIndex + 1} / {screenshots.length}
          </span>
        </div>
      </div>

      {/* Four clickable thumbnail previews */}
      <div
        role="group"
        aria-label="Screenshot thumbnails"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
      >
        {screenshots.map((shot, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={shot.src}
              type="button"
              onClick={() => selectIndex(idx)}
              aria-pressed={isActive}
              aria-label={`Show ${shot.title}`}
              className={`group/thumb relative cursor-pointer overflow-hidden rounded-xl border p-1 text-left transition-all duration-200 ${
                isActive
                  ? 'border-[#35E8ED]/80 bg-[#171130] shadow-[0_0_20px_-8px_rgba(53,232,237,0.85)]'
                  : 'border-white/10 bg-[#0B0816]/80 hover:-translate-y-0.5 hover:border-[#8B5CF6]/55'
              }`}
            >
              <div className="relative aspect-[2/1] w-full overflow-hidden rounded-lg bg-[#070511]">
                <img
                  src={shot.src}
                  alt={shot.shortLabel}
                  loading="lazy"
                  className={`h-full w-full object-cover object-top transition-all duration-300 ${
                    isActive
                      ? 'opacity-100 scale-[1.01]'
                      : 'opacity-65 group-hover/thumb:opacity-95 group-hover/thumb:scale-[1.03]'
                  }`}
                />
              </div>
              <span
                className={`mt-1.5 block truncate px-0.5 font-mono text-[10px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#35E8ED]'
                    : 'text-[#9F9AB5] group-hover/thumb:text-[#F5F5FA]'
                }`}
              >
                {shot.shortLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
