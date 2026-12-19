import { ArrowUp, Mail } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Footer() {
  const { personal, socials, contact, navLinks } = portfolioConfig;
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#070610]/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Brand */}
          <div className="max-w-md">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B5CF6]/45 bg-gradient-to-br from-[#1B1236] to-[#0E091E] font-display text-sm font-bold text-[#F5F5FA]">
                {personal.initials}
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-[#F5F5FA]">
                {personal.displayName}
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#A3A0B5]">
              {personal.tagline}
            </p>
          </div>

          {/* Nav Links */}
          <ul className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm text-[#A3A0B5]">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="transition-colors hover:text-[#35E8ED]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Socials + Back to Top */}
          <div className="flex items-center gap-2.5">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-[#D8D4EB] transition-colors hover:border-[#35E8ED]/55 hover:text-[#35E8ED]"
            >
              <GitHubIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-[#D8D4EB] transition-colors hover:border-[#35E8ED]/55 hover:text-[#35E8ED]"
            >
              <LinkedInIcon className="h-[18px] w-[18px]" />
            </a>
            {contact.email ? (
              <a
                href={`mailto:${contact.email}`}
                aria-label="Email Vedant Barde"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-[#D8D4EB] transition-colors hover:border-[#35E8ED]/55 hover:text-[#35E8ED]"
              >
                <Mail className="h-[18px] w-[18px]" />
              </a>
            ) : (
              <a
                href="#contact"
                aria-label="Go to contact section"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-[#D8D4EB] transition-colors hover:border-[#35E8ED]/55 hover:text-[#35E8ED]"
              >
                <Mail className="h-[18px] w-[18px]" />
              </a>
            )}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 px-3.5 text-xs font-medium text-[#F5F5FA] transition-all hover:-translate-y-0.5 hover:border-[#35E8ED]/60 hover:bg-[#35E8ED]/12"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#35E8ED]" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/8 pt-6 text-center text-xs text-[#8E89A6] sm:flex-row sm:text-left">
          <p>Designed and developed with passion by {personal.displayName}.</p>
          <p>© {year} {personal.fullName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
