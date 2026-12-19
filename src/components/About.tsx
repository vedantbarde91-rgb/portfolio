import { Download } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import { PortraitFrame } from './PortraitFrame';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface AboutProps {
  onResumeUnavailable: () => void;
}

export function About({ onResumeUnavailable }: AboutProps) {
  const { about, resume } = portfolioConfig;

  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Portrait */}
          <Reveal className="lg:col-span-5" y={26}>
            <PortraitFrame variant="about" />
          </Reveal>

          {/* Right Narrative */}
          <div className="lg:col-span-7">
            <SectionHeader
              id="about-heading"
              eyebrow="Get to know me"
              title="About Me"
            />

            <Reveal delay={0.08} className="space-y-4 text-[0.98rem] leading-[1.78] text-[#A3A0B5] sm:text-base">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </Reveal>

            {/* Quick Facts Grid */}
            <Reveal
              delay={0.14}
              className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3"
            >
              {about.quickFacts.map((fact, idx) => (
                <div
                  key={fact.label}
                  className={`glass-card rounded-2xl px-4 py-3.5 ${
                    idx === about.quickFacts.length - 1 ? 'col-span-2 sm:col-span-2' : ''
                  }`}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A3A0B5]">
                    {fact.label}
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-[#F5F5FA] sm:text-[0.95rem]">
                    {fact.value}
                  </p>
                </div>
              ))}
            </Reveal>

            {/* Technology Tags */}
            <Reveal delay={0.2} className="mt-7">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A0B5]">
                Core Technologies &amp; Focus Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {about.techTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#8B5CF6]/28 bg-[#8B5CF6]/10 px-3.5 py-1.5 text-xs font-medium text-[#E4E2F0] transition-colors hover:border-[#35E8ED]/50 hover:bg-[#35E8ED]/10 hover:text-[#F5F5FA]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Optional Resume Action */}
            <Reveal delay={0.24} className="mt-8">
              {resume.url ? (
                <a
                  href={resume.url}
                  download={resume.downloadFileName}
                  className="btn-secondary px-5 py-2.5 text-sm"
                >
                  <Download className="h-4 w-4 text-[#35E8ED]" />
                  <span>Download Resume (PDF)</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onResumeUnavailable}
                  className="btn-secondary cursor-pointer px-5 py-2.5 text-sm"
                >
                  <Download className="h-4 w-4 text-[#35E8ED]" />
                  <span>Download Resume (PDF)</span>
                </button>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
