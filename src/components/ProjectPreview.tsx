import {
  Activity,
  BookOpen,
  CloudRain,
  Database,
  Download,
  Lock,
  MapPin,
  Mountain,
  Search,
  Server,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import type { ProjectItem } from '../config/portfolio';

interface ProjectPreviewProps {
  project: ProjectItem;
  compact?: boolean;
}

export function ProjectPreview({ project, compact = false }: ProjectPreviewProps) {
  if (project.screenshotUrl) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0B0816]">
        <img
          src={project.screenshotUrl}
          alt={`${project.title} preview screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (project.previewKind === 'elibrary') {
    return <ELibraryPreview compact={compact} />;
  }
  if (project.previewKind === 'medreach') {
    return <MedReachPreview compact={compact} />;
  }
  return <LandslidePreview compact={compact} />;
}

function ELibraryPreview({ compact }: { compact: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col overflow-hidden bg-gradient-to-br from-[#130E29] via-[#0B0819] to-[#080711] p-4 sm:p-5"
    >
      {/* Subtle glows */}
      <div className="pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full bg-[#8B5CF6]/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 right-0 h-36 w-36 rounded-full bg-[#35E8ED]/18 blur-3xl" />

      {/* App window chrome */}
      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#8B5CF6]/25 bg-[#0D091D]/90 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/8 bg-[#120D27]/90 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#8B5CF6]/70" />
            <span className="h-2 w-2 rounded-full bg-[#35E8ED]/60" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
          </div>
          <span className="font-mono text-[10px] text-[#A3A0B5]">AMC E-Library • Portal UI</span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#4ADE80]/30 bg-[#4ADE80]/10 px-2 py-0.5 font-mono text-[9px] text-[#86EFAC]">
            <ShieldCheck className="h-2.5 w-2.5" /> Auth
          </span>
        </div>

        <div className={`relative grid flex-1 gap-3 p-3.5 ${compact ? 'grid-cols-1' : 'sm:grid-cols-12 sm:p-4'}`}>
          {/* Sidebar module nav */}
          <div className="hidden flex-col gap-1.5 rounded-xl border border-white/6 bg-white/[0.025] p-2.5 sm:col-span-4 sm:flex">
            {[
              { icon: BookOpen, label: 'Catalog', active: true },
              { icon: UserCheck, label: 'Role Auth', active: false },
              { icon: Download, label: 'Downloads', active: false },
              { icon: Database, label: 'PostgreSQL', active: false },
            ].map((row) => (
              <div
                key={row.label}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-medium ${
                  row.active
                    ? 'border border-[#8B5CF6]/40 bg-[#8B5CF6]/20 text-[#F5F5FA]'
                    : 'text-[#928DA8]'
                }`}
              >
                <row.icon className={`h-3.5 w-3.5 ${row.active ? 'text-[#35E8ED]' : ''}`} />
                <span>{row.label}</span>
              </div>
            ))}
          </div>

          {/* Main library catalog illustration */}
          <div className="flex flex-col gap-2.5 sm:col-span-8">
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#080711]/80 px-2.5 py-1.5">
              <Search className="h-3.5 w-3.5 text-[#8B5CF6]" />
              <span className="font-mono text-[10px] text-[#8E89A6]">
                Browse categorized resources…
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {['Engineering', 'Reference', 'Course Notes', 'Archives'].map((cat, idx) => (
                <div
                  key={cat}
                  className="rounded-xl border border-[#8B5CF6]/18 bg-gradient-to-br from-[#1B1338]/70 to-[#0E0A1F]/70 p-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`h-1.5 w-8 rounded-full ${
                        idx % 2 === 0 ? 'bg-[#8B5CF6]/80' : 'bg-[#35E8ED]/75'
                      }`}
                    />
                    <BookOpen className="h-3 w-3 text-[#C4B5FD]/75" />
                  </div>
                  <p className="mt-2 font-display text-[11px] font-semibold text-[#F5F5FA]">
                    {cat}
                  </p>
                  <p className="mt-0.5 font-mono text-[9px] text-[#8E89A6]">View • Download</p>
                </div>
              ))}
            </div>

            <div className="mt-auto flex items-center justify-between rounded-lg border border-[#35E8ED]/20 bg-[#35E8ED]/[0.06] px-2.5 py-1.5 font-mono text-[9px] text-[#A5F3FC]">
              <span>Frontend: Netlify</span>
              <span className="text-white/30">•</span>
              <span>Backend: Render</span>
            </div>
          </div>
        </div>
      </div>

      <span className="absolute bottom-2 right-3 font-mono text-[9px] uppercase tracking-wider text-[#7D7896]">
        Illustrative Preview
      </span>
    </div>
  );
}

function MedReachPreview({ compact }: { compact: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col overflow-hidden bg-gradient-to-br from-[#140D2A] via-[#0B0818] to-[#080711] p-4 sm:p-5"
    >
      <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-full bg-[#8B5CF6]/28 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-28 w-28 rounded-full bg-[#35E8ED]/16 blur-3xl" />

      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#8B5CF6]/25 bg-[#0D091D]/90 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/8 bg-[#120D27]/90 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#8B5CF6]/70" />
            <span className="h-2 w-2 rounded-full bg-[#35E8ED]/60" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
          </div>
          <span className="font-mono text-[10px] text-[#A3A0B5]">MedReach AI • Architecture</span>
          <Activity className="h-3.5 w-3.5 text-[#C4B5FD]" />
        </div>

        <div className="flex flex-1 flex-col justify-center gap-3 p-4">
          {/* Layered full-stack diagram */}
          {[
            { label: 'React.js Client', sub: 'Frontend Layer', icon: Activity, tone: 'violet' },
            { label: 'Node.js + Express API', sub: 'JWT Auth • bcrypt', icon: Lock, tone: 'cyan' },
            { label: 'PostgreSQL Database', sub: 'Structured Storage', icon: Database, tone: 'violet' },
          ].map((layer, idx) => (
            <div key={layer.label} className="relative">
              <div
                className={`flex items-center justify-between rounded-xl border px-3 py-2.5 ${
                  layer.tone === 'cyan'
                    ? 'border-[#35E8ED]/30 bg-[#35E8ED]/[0.07]'
                    : 'border-[#8B5CF6]/28 bg-[#8B5CF6]/[0.09]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                      layer.tone === 'cyan'
                        ? 'bg-[#35E8ED]/15 text-[#35E8ED]'
                        : 'bg-[#8B5CF6]/20 text-[#C4B5FD]'
                    }`}
                  >
                    <layer.icon className="h-3.5 w-3.5" />
                  </span>
                  <div className="leading-tight">
                    <p className="font-display text-xs font-semibold text-[#F5F5FA]">
                      {layer.label}
                    </p>
                    <p className="font-mono text-[9.5px] text-[#A3A0B5]">{layer.sub}</p>
                  </div>
                </div>
                <Server className="h-3 w-3 text-white/30" />
              </div>
              {idx < 2 && !compact ? (
                <div className="mx-auto h-2 w-px bg-gradient-to-b from-[#8B5CF6]/70 to-[#35E8ED]/70" />
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <span className="absolute bottom-2 right-3 font-mono text-[9px] uppercase tracking-wider text-[#7D7896]">
        Architecture Preview
      </span>
    </div>
  );
}

function LandslidePreview({ compact }: { compact: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col overflow-hidden bg-gradient-to-br from-[#0E1028] via-[#0B081A] to-[#080711] p-4 sm:p-5"
    >
      <div className="pointer-events-none absolute left-1/4 top-0 h-36 w-36 rounded-full bg-[#35E8ED]/18 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-36 w-36 rounded-full bg-[#8B5CF6]/24 blur-3xl" />

      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#35E8ED]/25 bg-[#0A0918]/92 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/8 bg-[#100D22]/90 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#35E8ED]/75" />
            <span className="h-2 w-2 rounded-full bg-[#8B5CF6]/70" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
          </div>
          <span className="font-mono text-[10px] text-[#A5F3FC]">SIH 2026 • PS 26001</span>
          <Mountain className="h-3.5 w-3.5 text-[#35E8ED]" />
        </div>

        {/* Stylized topographic contour illustration */}
        <div className="relative flex flex-1 flex-col justify-between p-3.5">
          <svg
            viewBox="0 0 360 150"
            className="h-full w-full flex-1 opacity-90"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="contourViolet" x1="0" y1="0" x2="360" y2="150" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#35E8ED" stopOpacity="0.55" />
              </linearGradient>
            </defs>
            <path d="M-10 120 C60 80, 120 130, 185 88 C240 52, 300 95, 370 55" stroke="url(#contourViolet)" strokeWidth="1.2" />
            <path d="M-10 100 C65 60, 130 108, 192 66 C248 28, 305 70, 370 36" stroke="url(#contourViolet)" strokeWidth="1" strokeOpacity="0.7" />
            <path d="M-10 80 C70 42, 136 86, 200 46 C255 12, 310 50, 370 18" stroke="#35E8ED" strokeWidth="0.9" strokeOpacity="0.45" />
            <path d="M-10 138 C70 102, 128 146, 188 106 C242 72, 304 114, 370 76" stroke="#8B5CF6" strokeWidth="1" strokeOpacity="0.5" />
            <ellipse cx="195" cy="74" rx="48" ry="26" stroke="#35E8ED" strokeDasharray="3 4" strokeWidth="1" strokeOpacity="0.65" />
            <circle cx="195" cy="74" r="5" fill="#35E8ED" fillOpacity="0.85" />
            <circle cx="195" cy="74" r="14" stroke="#35E8ED" strokeOpacity="0.35" strokeWidth="1" />
            <circle cx="118" cy="96" r="3.5" fill="#8B5CF6" />
            <circle cx="272" cy="58" r="3.5" fill="#A78BFA" />
          </svg>

          {!compact ? (
            <div className="mt-2 grid grid-cols-3 gap-2">
              {[
                { icon: MapPin, label: 'Terrain Layer' },
                { icon: CloudRain, label: 'Weather Input' },
                { icon: Mountain, label: 'Risk Concept' },
              ].map((chip) => (
                <div
                  key={chip.label}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5 font-mono text-[9px] text-[#C4B5FD]"
                >
                  <chip.icon className="h-3 w-3 text-[#35E8ED]" />
                  <span className="truncate">{chip.label}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <span className="absolute bottom-2 right-3 font-mono text-[9px] uppercase tracking-wider text-[#7D7896]">
        Concept Illustration
      </span>
    </div>
  );
}
