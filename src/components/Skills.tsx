import { Cloud, Code2, Database, Layout, Server, Wrench } from 'lucide-react';
import { portfolioConfig, type SkillCategory, type SkillLevel } from '../config/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const iconMap: Record<SkillCategory['iconKey'], typeof Code2> = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  wrench: Wrench,
  cloud: Cloud,
};

const levelBadgeStyles: Record<SkillLevel, string> = {
  Beginner: 'border-white/15 bg-white/6 text-[#C4C1D6]',
  'Working Knowledge': 'border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#D8B4FE]',
  Intermediate: 'border-[#35E8ED]/35 bg-[#35E8ED]/12 text-[#67E8F9]',
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="skills-heading"
          eyebrow="Capabilities"
          title="My Technical Skills"
          description="Languages, frameworks, databases, and tools I use to build and deploy web applications. Proficiency badges are intentionally shown only where explicitly confirmed—never inflated with arbitrary percentages."
          align="center"
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioConfig.skills.map((category, index) => {
            const Icon = iconMap[category.iconKey];
            const isCyan = category.accent === 'cyan';

            return (
              <Reveal key={category.id} delay={index * 0.06} className="h-full">
                <article className="glass-card group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-7">
                  {/* Subtle corner radial hover aura */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
                      isCyan ? 'bg-[#35E8ED]/22' : 'bg-[#8B5CF6]/28'
                    }`}
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
                        isCyan
                          ? 'border-[#35E8ED]/30 bg-[#35E8ED]/10 text-[#35E8ED]'
                          : 'border-[#8B5CF6]/35 bg-[#8B5CF6]/14 text-[#C4B5FD]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#7D7896]">
                      {category.shortLabel}
                    </span>
                  </div>

                  <h3 className="relative mt-5 text-xl font-semibold tracking-tight text-[#F5F5FA]">
                    {category.title}
                  </h3>

                  <ul className="relative mt-5 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <li
                        key={item.name}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0A0716]/75 px-3 py-2 text-sm text-[#E4E2F0] transition-colors duration-200 group-hover:border-[#8B5CF6]/25 hover:border-[#35E8ED]/45 hover:text-white"
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isCyan ? 'bg-[#35E8ED]' : 'bg-[#8B5CF6]'
                          }`}
                        />
                        <span>{item.name}</span>
                        {item.level ? (
                          <span
                            className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] ${levelBadgeStyles[item.level]}`}
                          >
                            {item.level}
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
