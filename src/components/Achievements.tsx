import { Code2, Presentation, Rocket, Users } from 'lucide-react';
import { portfolioConfig, type AchievementItem } from '../config/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const iconMap: Record<AchievementItem['iconKey'], typeof Rocket> = {
  rocket: Rocket,
  users: Users,
  presentation: Presentation,
  code: Code2,
};

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="achievements-heading"
          eyebrow="Highlights"
          title="Achievements & Activities"
          description="Verified academic participation, leadership responsibilities, and technical project milestones."
          align="center"
        />

        <div className="grid gap-5 md:grid-cols-2">
          {portfolioConfig.achievements.map((item, idx) => {
            const Icon = iconMap[item.iconKey];
            const isCyan = idx % 2 === 1;

            return (
              <Reveal key={item.id} delay={idx * 0.07} className="h-full">
                <article className="glass-card group flex h-full gap-5 rounded-3xl p-6 sm:p-7">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
                      isCyan
                        ? 'border-[#35E8ED]/35 bg-[#35E8ED]/12 text-[#35E8ED]'
                        : 'border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#C4B5FD]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div>
                    <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#A3A0B5]">
                      {item.category}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[#F5F5FA] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A3A0B5] sm:text-[0.95rem]">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
