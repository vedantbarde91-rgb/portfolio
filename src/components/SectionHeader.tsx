import { Reveal } from './Reveal';

interface SectionHeaderProps {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const centered = align === 'center';
  return (
    <Reveal className={`mb-12 md:mb-14 ${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      <div
        className={`mb-3 inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#C4B5FD] ${
          centered ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#35E8ED]" />
        {eyebrow}
      </div>
      <h2
        id={id}
        className="text-3xl font-bold tracking-tight text-[#F5F5FA] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#A3A0B5] sm:text-[1.0625rem]">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
