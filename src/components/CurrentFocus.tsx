import { Briefcase, Compass, Hammer, Layers, Terminal } from 'lucide-react';
import { portfolioConfig, type FocusItem } from '../config/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const iconMap: Record<FocusItem['iconKey'], typeof Layers> = {
  layers: Layers,
  hammer: Hammer,
  terminal: Terminal,
  compass: Compass,
  briefcase: Briefcase,
};

export function CurrentFocus() {
  return (
    <section id="focus" aria-labelledby="focus-heading" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="focus-heading"
          eyebrow="Direction"
          title="What I'm Currently Focused On"
          description="Practical priorities guiding my learning, project building, and internship preparation."
          align="center"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {portfolioConfig.currentFocus.map((item, idx) => {
            const Icon = iconMap[item.iconKey];
            const wideCard = idx < 2;

            return (
              <Reveal
                key={item.id}
                delay={idx * 0.06}
                className={wideCard ? 'lg:col-span-3' : 'lg:col-span-2'}
              >
                <article className="glass-card group flex h-full flex-col rounded-3xl p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-gradient-to-br from-[#8B5CF6]/20 to-[#35E8ED]/12 text-[#35E8ED] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#F5F5FA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3A0B5]">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
