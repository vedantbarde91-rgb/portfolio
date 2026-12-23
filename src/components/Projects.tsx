import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { portfolioConfig, type ProjectItem } from '../config/portfolio';
import { GitHubIcon } from './BrandIcons';
import { ProjectGallery } from './ProjectGallery';
import { ProjectModal } from './ProjectModal';
import { ProjectPreview } from './ProjectPreview';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

type FilterOption = 'All' | ProjectItem['category'];

const filters: FilterOption[] = ['All', 'Full-Stack', 'In Development', 'Hackathon Prototype'];

const toneBadge: Record<ProjectItem['statusTone'], string> = {
  green: 'border-[#4ADE80]/30 bg-[#4ADE80]/10 text-[#86EFAC]',
  violet: 'border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#D8B4FE]',
  cyan: 'border-[#35E8ED]/35 bg-[#35E8ED]/12 text-[#67E8F9]',
};

const toneDot: Record<ProjectItem['statusTone'], string> = {
  green: 'bg-[#4ADE80]',
  violet: 'bg-[#A78BFA]',
  cyan: 'bg-[#35E8ED]',
};

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [galleryIndices, setGalleryIndices] = useState<Record<string, number>>({});

  const visibleProjects =
    activeFilter === 'All'
      ? portfolioConfig.projects
      : portfolioConfig.projects.filter((project) => project.category === activeFilter);

  const getActiveShot = (projectId: string) => galleryIndices[projectId] ?? 0;
  const setActiveShot = (projectId: string, idx: number) => {
    setGalleryIndices((prev) => ({ ...prev, [projectId]: idx }));
  };

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            id="projects-heading"
            eyebrow="Selected Work"
            title="My Featured Projects"
            description="Practical academic, community, and hackathon projects presented transparently with confirmed scope separated from proposed features."
          />

          {/* Interactive Filter Tabs */}
          <Reveal className="mb-8 flex flex-wrap gap-2 md:mb-14">
            {filters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-[13px] ${
                    active ? 'text-[#F5F5FA]' : 'text-[#A3A0B5] hover:text-[#F5F5FA]'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-[#8B5CF6]/45 bg-gradient-to-r from-[#8B5CF6]/25 to-[#35E8ED]/18"
                    />
                  ) : (
                    <span className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.02]" />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </Reveal>
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {visibleProjects.map((project, index) => {
            const hasGallery = Boolean(project.screenshots && project.screenshots.length > 0);
            const isHeroSpan =
              (activeFilter === 'All' && project.featured) || hasGallery;

            return (
              <Reveal
                key={project.id}
                delay={index * 0.08}
                className={isHeroSpan ? 'lg:col-span-2' : ''}
              >
                <article
                  className={`glass-card group grid h-full overflow-hidden rounded-3xl text-left transition-transform duration-300 hover:-translate-y-1 ${
                    isHeroSpan ? 'lg:grid-cols-12' : 'flex flex-col'
                  }`}
                >
                  {/* Visual Preview or Interactive Screenshot Gallery */}
                  {hasGallery && project.screenshots ? (
                    <div className="border-b border-white/8 lg:col-span-7 lg:border-b-0 lg:border-r">
                      <ProjectGallery
                        screenshots={project.screenshots}
                        activeIndex={getActiveShot(project.id)}
                        onIndexChange={(idx) => setActiveShot(project.id, idx)}
                        onExpand={() => setSelectedProject(project)}
                        mode="card"
                      />
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Open full details for ${project.title}`}
                      className={`relative block w-full cursor-pointer overflow-hidden border-white/8 text-left focus-visible:outline-offset-[-3px] ${
                        isHeroSpan
                          ? 'aspect-[16/10] border-b lg:col-span-6 lg:aspect-auto lg:min-h-[340px] lg:border-b-0 lg:border-r'
                          : 'aspect-[16/10] border-b'
                      }`}
                    >
                      <ProjectPreview project={project} compact={!isHeroSpan} />
                    </button>
                  )}

                  {/* Card Body */}
                  <div
                    className={`flex flex-1 flex-col p-6 sm:p-7 ${
                      isHeroSpan
                        ? hasGallery
                          ? 'lg:col-span-5 lg:p-7 xl:p-8'
                          : 'lg:col-span-6 lg:p-8'
                        : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${toneBadge[project.statusTone]}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${toneDot[project.statusTone]}`} />
                        {project.status}
                      </span>

                      <span className="font-mono text-[11px] text-[#8F8AA6]">
                        {project.shortLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#F5F5FA]">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="cursor-pointer text-left transition-colors hover:text-[#35E8ED]"
                      >
                        {project.title}
                      </button>
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#35E8ED]">{project.subtitle}</p>

                    {project.descriptionParagraphs && project.descriptionParagraphs.length > 0 ? (
                      <div className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[#A3A0B5]">
                        {project.descriptionParagraphs.map((para) => (
                          <p key={para}>{para}</p>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-3.5 text-sm leading-relaxed text-[#A3A0B5] sm:text-[0.95rem]">
                        {project.description}
                      </p>
                    )}

                    {/* Key highlights snapshot */}
                    <div className="mt-4">
                      {hasGallery ? (
                        <p className="mb-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#C4B5FD]">
                          {project.highlightsLabel}
                        </p>
                      ) : null}
                      <ul className="space-y-1.5 text-xs text-[#D4D0E8] sm:text-[13px]">
                        {(hasGallery
                          ? project.highlights
                          : project.highlights.slice(0, isHeroSpan ? 5 : 3)
                        ).map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Optional Role callout */}
                    {project.role ? (
                      <div className="mt-4 rounded-xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/[0.08] px-3.5 py-2.5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A78BFA]">
                          My Role
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#E4E2F0] sm:text-[13px]">
                          {project.role}
                        </p>
                      </div>
                    ) : null}

                    {/* Tech tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#D8D4EB]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="btn-primary cursor-pointer px-4 py-2.5 text-xs sm:text-sm"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary px-3.5 py-2.5 text-xs sm:text-sm"
                        >
                          <ExternalLink className="h-3.5 w-3.5 text-[#35E8ED]" />
                          <span>Live Demo</span>
                        </a>
                      ) : null}

                      <a
                        href={project.repoUrl ?? portfolioConfig.socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost px-3.5 py-2.5 text-xs sm:text-sm"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>{project.repoUrl ? 'Repository' : 'GitHub Profile'}</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        activeScreenshotIndex={selectedProject ? getActiveShot(selectedProject.id) : 0}
        onScreenshotChange={(idx) => {
          if (selectedProject) setActiveShot(selectedProject.id, idx);
        }}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
