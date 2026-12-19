import { Code2, Database, Layers } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';

interface PortraitFrameProps {
  variant?: 'hero' | 'about';
}

export function PortraitFrame({ variant = 'hero' }: PortraitFrameProps) {
  const { profileImageUrl, profileImageAlt, initials, displayName } = portfolioConfig.personal;
  const isHero = variant === 'hero';

  return (
    <div
      className={`relative mx-auto w-full ${
        isHero ? 'max-w-[300px] sm:max-w-[360px] lg:max-w-[400px]' : 'max-w-[320px] lg:max-w-[380px]'
      }`}
    >
      {/* Ambient outer aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-[#8B5CF6]/28 via-[#6D28D9]/12 to-[#35E8ED]/24 blur-3xl"
      />

      {/* Rotating conic gradient rim */}
      <div
        className={`relative overflow-hidden p-[2.5px] shadow-[0_28px_80px_-24px_rgba(139,92,246,0.55)] ${
          isHero ? 'aspect-square rounded-[2.25rem]' : 'aspect-[4/5] rounded-[2rem]'
        }`}
      >
        <div
          aria-hidden="true"
          className="animate-orbit-slow absolute -inset-[50%] bg-[conic-gradient(from_0deg,rgba(139,92,246,0.95),rgba(53,232,237,0.85),rgba(16,11,32,0.18),rgba(139,92,246,0.95))]"
        />

        <div
          className={`relative z-10 flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#171131] via-[#0F0B22] to-[#080711] ${
            isHero ? 'rounded-[calc(2.25rem-2.5px)]' : 'rounded-[calc(2rem-2.5px)]'
          }`}
        >
          {profileImageUrl ? (
            <img
              src={profileImageUrl}
              alt={profileImageAlt}
              loading={isHero ? 'eager' : 'lazy'}
              className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center">
              {/* Subtle architectural concentric geometry */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full border border-[#8B5CF6]/18"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-12 rounded-full border border-dashed border-[#35E8ED]/18"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(139,92,246,0.22),transparent_62%)]"
              />

              {/* Subtle floating tech glyphs inside the monogram canvas */}
              <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-[#8B5CF6]/45 bg-[#120D27]/90 shadow-[0_0_40px_-8px_rgba(139,92,246,0.65)] sm:h-28 sm:w-28">
                <span className="gradient-text font-display text-4xl font-bold tracking-tight sm:text-5xl">
                  {initials}
                </span>
              </div>

              <p className="relative mt-5 font-display text-lg font-semibold tracking-tight text-[#F5F5FA]">
                {displayName}
              </p>
              <p className="relative mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A0B5]">
                Photo Slot Ready
              </p>

              <div className="relative mt-5 flex items-center gap-2 text-[#A3A0B5]/80">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/8 bg-white/4">
                  <Code2 className="h-4 w-4 text-[#A78BFA]" />
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/8 bg-white/4">
                  <Layers className="h-4 w-4 text-[#35E8ED]" />
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/8 bg-white/4">
                  <Database className="h-4 w-4 text-[#A78BFA]" />
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
