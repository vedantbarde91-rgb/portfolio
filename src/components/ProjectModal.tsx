import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  Layers,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import { portfolioConfig, type ProjectItem } from '../config/portfolio';
import { GitHubIcon } from './BrandIcons';
import { ProjectGallery } from './ProjectGallery';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  activeScreenshotIndex?: number;
  onScreenshotChange?: (index: number) => void;
  onClose: () => void;
}

export function ProjectModal({
  project,
  activeScreenshotIndex = 0,
  onScreenshotChange,
  onClose,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (project.screenshots && project.screenshots.length > 1 && onScreenshotChange) {
        if (e.key === 'ArrowRight') {
          onScreenshotChange((activeScreenshotIndex + 1) % project.screenshots.length);
        } else if (e.key === 'ArrowLeft') {
          onScreenshotChange(
            (activeScreenshotIndex - 1 + project.screenshots.length) % project.screenshots.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, activeScreenshotIndex, onScreenshotChange, onClose]);

  const hasGallery = Boolean(project?.screenshots && project.screenshots.length > 0);

  return (
    <AnimatePresence>
      {project ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#05040B]/80 backdrop-blur-md"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-3xl border border-[#8B5CF6]/35 bg-[#0E0A1E] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)] ${
              hasGallery ? 'max-w-4xl' : 'max-w-3xl'
            }`}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#080711]/85 text-[#F5F5FA] backdrop-blur-md transition-colors hover:border-[#35E8ED]/60 hover:text-[#35E8ED]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Scrollable Modal Body */}
            <div className="overflow-y-auto">
              {/* Header Gallery or Preview Banner */}
              {hasGallery && project.screenshots ? (
                <div className="border-b border-white/10">
                  <ProjectGallery
                    screenshots={project.screenshots}
                    activeIndex={activeScreenshotIndex}
                    onIndexChange={onScreenshotChange}
                    mode="modal"
                  />
                </div>
              ) : (
                <div className="relative h-56 overflow-hidden border-b border-white/10 sm:h-72">
                  <ProjectPreview project={project} />
                </div>
              )}

              {/* Content Body */}
              <div className="p-5 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-3 py-1 font-mono text-[11px] font-medium text-[#D8B4FE]">
                  {project.status}
                </span>
                {project.metaTag ? (
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-[#A3A0B5]">
                    {project.metaTag}
                  </span>
                ) : null}
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 text-2xl font-bold tracking-tight text-[#F5F5FA] sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 font-display text-sm font-medium text-[#35E8ED] sm:text-base">
                {project.subtitle}
              </p>

              {project.descriptionParagraphs && project.descriptionParagraphs.length > 0 ? (
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#C4C1D6] sm:text-[0.98rem]">
                  {project.descriptionParagraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-[#C4C1D6] sm:text-[0.98rem]">
                  {project.description}
                </p>
              )}

              {/* My Role */}
              {project.role ? (
                <div className="mt-6 rounded-2xl border border-[#8B5CF6]/28 bg-[#8B5CF6]/[0.08] p-4 sm:p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A78BFA]">
                    My Role
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#E4E2F0]">
                    {project.role}
                  </p>
                </div>
              ) : null}

              {/* Problem Being Solved */}
              {project.problemSolved ? (
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A78BFA]">
                    Problem Being Solved
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3A0B5]">
                    {project.problemSolved}
                  </p>
                </div>
              ) : null}

              {/* Confirmed / Implemented Highlights */}
              <div className="mt-6">
                <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#F5F5FA]">
                  <CheckCircle2 className="h-4 w-4 text-[#4ADE80]" />
                  {project.highlightsLabel}
                </h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-[#120D25]/65 px-3.5 py-2.5 text-sm text-[#D8D4EB]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4ADE80]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Proposed Features (for SIH / prototype transparency) */}
              {project.proposedFeatures && project.proposedFeatures.length > 0 ? (
                <div className="mt-6">
                  <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#F5F5FA]">
                    <Clock className="h-4 w-4 text-[#35E8ED]" />
                    Proposed / Target System Features
                  </h4>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {project.proposedFeatures.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border border-[#35E8ED]/18 bg-[#35E8ED]/[0.04] px-3.5 py-2.5 text-sm text-[#C4EAF0]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#35E8ED]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Honesty Disclaimer */}
              {project.disclaimer ? (
                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/[0.08] p-4 text-xs leading-relaxed text-[#C4B5FD] sm:text-sm">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" />
                  <span>{project.disclaimer}</span>
                </div>
              ) : null}

              {/* Tech Stack & Deployment */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A0B5]">
                    <Layers className="h-3.5 w-3.5 text-[#8B5CF6]" />
                    Technologies / Tags
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#8B5CF6]/28 bg-[#8B5CF6]/12 px-2.5 py-1 text-xs font-medium text-[#E4E2F0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.deployment ? (
                  <div>
                    <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A0B5]">
                      Deployment Platforms
                    </p>
                    <div className="space-y-1.5 text-sm text-[#E4E2F0]">
                      {project.deployment.frontend ? (
                        <p>
                          Frontend:{' '}
                          <span className="font-medium text-[#35E8ED]">
                            {project.deployment.frontend}
                          </span>
                        </p>
                      ) : null}
                      {project.deployment.backend ? (
                        <p>
                          Backend:{' '}
                          <span className="font-medium text-[#C4B5FD]">
                            {project.deployment.backend}
                          </span>
                        </p>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Action Links */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary px-5 py-2.5 text-sm"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/20 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-[#A3A0B5]">
                    Live Demo link awaiting confirmation
                  </span>
                )}

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary px-5 py-2.5 text-sm"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub Repository</span>
                  </a>
                ) : (
                  <a
                    href={portfolioConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary px-4 py-2.5 text-sm"
                  >
                    <GitHubIcon className="h-4 w-4 text-[#35E8ED]" />
                    <span>View GitHub Profile</span>
                  </a>
                )}
              </div>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
