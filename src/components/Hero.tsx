import { motion } from 'framer-motion';
import { ArrowRight, Code2, Download, Mail, MapPin } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PortraitFrame } from './PortraitFrame';

interface HeroProps {
  onResumeUnavailable: () => void;
}

export function Hero({ onResumeUnavailable }: HeroProps) {
  const { personal, socials, resume } = portfolioConfig;

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center pt-28 pb-20 sm:pt-32 lg:pb-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <div className="relative z-10 lg:col-span-7">
          {/* Availability Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#4ADE80]/30 bg-[#4ADE80]/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#4ADE80] shadow-[0_0_10px_#4ADE80]" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#86EFAC] sm:text-xs">
              {personal.availabilityBadge}
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#F5F5FA] sm:text-5xl md:text-6xl xl:text-[4.25rem]"
          >
            Hi, I&apos;m{' '}
            <span className="gradient-text block sm:inline">{personal.displayName}</span>
          </motion.h1>

          {/* Headline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-lg font-medium leading-snug text-[#D4CFF0] sm:text-xl md:text-[1.35rem]"
          >
            {personal.heroHeadline}
          </motion.p>

          {/* Intro Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-2xl text-[0.98rem] leading-[1.72] text-[#A3A0B5] sm:text-base"
          >
            {personal.heroIntro}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a href="#projects" className="btn-primary px-6 py-3.5 text-sm sm:text-[0.95rem]">
              <span>View My Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            {resume.url ? (
              <a
                href={resume.url}
                download={resume.downloadFileName}
                className="btn-secondary px-5 py-3.5 text-sm sm:text-[0.95rem]"
              >
                <Download className="h-4 w-4 text-[#35E8ED]" />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onResumeUnavailable}
                className="btn-secondary cursor-pointer px-5 py-3.5 text-sm sm:text-[0.95rem]"
              >
                <Download className="h-4 w-4 text-[#35E8ED]" />
                <span>Download Resume</span>
              </button>
            )}

            <a href="#contact" className="btn-ghost px-5 py-3.5 text-sm sm:text-[0.95rem]">
              <Mail className="h-4 w-4 text-[#A78BFA]" />
              <span>Let&apos;s Connect</span>
            </a>
          </motion.div>

          {/* Socials & Location */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/8 pt-6"
          >
            <div className="flex items-center gap-2.5">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vedant Barde on GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/25 bg-[#100B20]/75 text-[#E4E2F0] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#35E8ED]/55 hover:text-[#35E8ED] hover:shadow-[0_0_20px_-6px_rgba(53,232,237,0.6)]"
              >
                <GitHubIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vedant Barde on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/25 bg-[#100B20]/75 text-[#E4E2F0] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#35E8ED]/55 hover:text-[#35E8ED] hover:shadow-[0_0_20px_-6px_rgba(53,232,237,0.6)]"
              >
                <LinkedInIcon className="h-[18px] w-[18px]" />
              </a>
            </div>

            <div className="hidden h-5 w-px bg-white/12 sm:block" aria-hidden="true" />

            <p className="inline-flex items-center gap-2 text-sm text-[#A3A0B5]">
              <MapPin className="h-4 w-4 shrink-0 text-[#35E8ED]" />
              <span>{personal.location}</span>
            </p>
          </motion.div>
        </div>

        {/* Right Column — Portrait Showcase & Floating Cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[420px] lg:col-span-5"
        >
          <PortraitFrame variant="hero" />

          {/* Floating Status Card 1 */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-card absolute -top-4 left-0 z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:-left-6 sm:top-8 sm:px-4 sm:py-3"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#4ADE80]" />
            </span>
            <div className="leading-tight">
              <p className="font-display text-xs font-semibold text-[#F5F5FA] sm:text-[13px]">
                Open to Internship
              </p>
              <p className="font-mono text-[10px] text-[#A3A0B5]">7th Semester • Paid</p>
            </div>
          </motion.div>

          {/* Floating Status Card 2 */}
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="glass-card absolute -bottom-5 right-0 z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:-right-4 sm:bottom-6 sm:px-4 sm:py-3"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6]/30 to-[#35E8ED]/25 text-[#35E8ED]">
              <Code2 className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <p className="font-display text-xs font-semibold text-[#F5F5FA] sm:text-[13px]">
                Building Real-World Projects
              </p>
              <p className="font-mono text-[10px] text-[#A3A0B5]">React • Node • PostgreSQL</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
