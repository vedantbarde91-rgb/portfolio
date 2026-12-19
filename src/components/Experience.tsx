import { motion, useScroll, useSpring } from 'framer-motion';
import { CalendarDays } from 'lucide-react';
import { useRef } from 'react';
import { portfolioConfig, type ExperienceItem } from '../config/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const dotColors: Record<ExperienceItem['accent'], string> = {
  green: 'bg-[#4ADE80] shadow-[0_0_16px_rgba(74,222,128,0.85)]',
  violet: 'bg-[#8B5CF6] shadow-[0_0_16px_rgba(139,92,246,0.9)]',
  cyan: 'bg-[#35E8ED] shadow-[0_0_16px_rgba(53,232,237,0.85)]',
};

export function Experience() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="experience-heading"
          eyebrow="Hands-On Journey"
          title="My Experience"
          description="Academic leadership, collaborative project delivery, and hackathon participation—presented transparently without fabricated employment history."
          align="center"
        />

        <div ref={timelineRef} className="relative mt-6 pl-8 sm:pl-12">
          {/* Static track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-white/10 sm:left-[15px]"
          />
          {/* Scroll-linked animated track */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute bottom-2 left-[11px] top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#4ADE80] via-[#8B5CF6] to-[#35E8ED] sm:left-[15px]"
          />

          <div className="space-y-8">
            {portfolioConfig.experience.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.08} className="relative">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[27px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#080711] sm:-left-[40px] sm:h-4 sm:w-4 ${dotColors[item.accent]}`}
                />

                <article className="glass-card rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/12 px-3 py-1 font-mono text-[11px] font-medium text-[#D8B4FE]">
                      {item.kind}
                    </span>

                    {item.period ? (
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A3A0B5]">
                        <CalendarDays className="h-3.5 w-3.5 text-[#35E8ED]" />
                        {item.period}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-[#F5F5FA] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-display text-sm font-medium text-[#35E8ED] sm:text-[0.95rem]">
                    {item.role}
                  </p>

                  <p className="mt-3.5 text-sm leading-relaxed text-[#A3A0B5] sm:text-[0.96rem]">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#E4E2F0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
