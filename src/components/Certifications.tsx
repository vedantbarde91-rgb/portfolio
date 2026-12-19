import { Award, ExternalLink, Sparkles } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Certifications() {
  const { certifications, learningHighlights } = portfolioConfig;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="certifications-heading"
          eyebrow="Credentials"
          title="Certifications & Learning"
          description="Only verified certificates earned by Vedant are listed here. No placeholder or fabricated credentials are displayed."
          align="center"
        />

        {certifications.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.06} className="h-full">
                <article className="glass-card flex h-full flex-col overflow-hidden rounded-3xl p-6">
                  {cert.imageUrl ? (
                    <div className="mb-5 aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
                      <img
                        src={cert.imageUrl}
                        alt={`${cert.title} certificate`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                      <Award className="h-6 w-6" />
                    </div>
                  )}

                  <h3 className="text-lg font-semibold text-[#F5F5FA]">{cert.title}</h3>
                  <p className="mt-1 text-sm text-[#35E8ED]">{cert.issuer}</p>
                  <p className="mt-2 font-mono text-xs text-[#A3A0B5]">{cert.date}</p>

                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary mt-auto self-start px-4 py-2 text-xs"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#35E8ED]" />
                    </a>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="mx-auto max-w-3xl">
            <div className="glass-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 h-32 w-64 -translate-x-1/2 rounded-full bg-[#8B5CF6]/20 blur-3xl"
              />
              <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                <Award className="h-7 w-7" />
              </div>
              <h3 className="relative mt-5 text-xl font-semibold text-[#F5F5FA] sm:text-2xl">
                Verified Certificates Coming Soon
              </h3>
              <p className="relative mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#A3A0B5] sm:text-[0.95rem]">
                This section is intentionally kept free of invented certificates. Verified
                coursework and certification records will be published here as they are added and
                confirmed.
              </p>

              <div className="relative mt-6 flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#35E8ED]">
                  <Sparkles className="h-3.5 w-3.5" /> Active Learning:
                </span>
                {learningHighlights.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#E4E2F0]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
