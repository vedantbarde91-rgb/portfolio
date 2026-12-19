import { Award, CalendarDays, GraduationCap, MapPin } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="education-heading"
          eyebrow="Academics"
          title="Academic Background"
          description="Building strong computer science fundamentals alongside hands-on web development experience."
          align="center"
        />

        <div className="space-y-6">
          {portfolioConfig.education.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 0.08}>
              <article className="glass-card group relative overflow-hidden rounded-3xl p-7 sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-gradient-to-br from-[#8B5CF6]/25 to-[#35E8ED]/18 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-gradient-to-br from-[#8B5CF6]/25 to-[#35E8ED]/18 text-[#F5F5FA] shadow-[0_0_24px_-6px_rgba(139,92,246,0.75)]">
                      <GraduationCap className="h-7 w-7 text-[#35E8ED]" />
                    </div>

                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4ADE80]/30 bg-[#4ADE80]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#86EFAC]">
                        Currently in {edu.status}
                      </span>

                      <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#F5F5FA] sm:text-[1.75rem]">
                        {edu.degree}
                      </h3>
                      <p className="mt-1.5 text-base text-[#D4D0E8]">{edu.institution}</p>

                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#A3A0B5]">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 text-[#35E8ED]" />
                          {edu.location}
                        </span>
                        {edu.period ? (
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays className="h-4 w-4 text-[#A78BFA]" />
                            {edu.period}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  {/* CGPA Highlight Pill */}
                  <div className="flex shrink-0 flex-row items-center gap-3 self-start rounded-2xl border border-[#8B5CF6]/30 bg-[#0A0716]/80 px-5 py-4 md:flex-col md:items-center md:text-center">
                    <Award className="h-5 w-5 text-[#A78BFA]" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3A0B5]">
                        CGPA
                      </p>
                      <p className="gradient-text font-display text-3xl font-bold leading-none">
                        {edu.cgpa}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
