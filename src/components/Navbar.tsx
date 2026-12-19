import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { portfolioConfig } from '../config/portfolio';

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', ...portfolioConfig.navLinks.map((n) => n.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav shadow-[0_12px_36px_-18px_rgba(0,0,0,0.85)]'
          : 'border-b border-transparent bg-[#080711]/35 backdrop-blur-md'
      }`}
    >
      {/* Top scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#35E8ED]"
      />

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Minimal brand monogram */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-offset-4"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B5CF6]/45 bg-gradient-to-br from-[#1B1236] to-[#0E091E] font-display text-sm font-bold tracking-tight text-[#F5F5FA] shadow-[0_0_20px_-8px_rgba(139,92,246,0.9)] transition-all duration-300 group-hover:border-[#35E8ED]/60 group-hover:shadow-[0_0_22px_-6px_rgba(53,232,237,0.75)]">
            {portfolioConfig.personal.initials}
          </span>
          <span className="font-display text-[1.02rem] font-semibold tracking-tight text-[#F5F5FA] transition-colors group-hover:text-white">
            {portfolioConfig.personal.displayName}
          </span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {portfolioConfig.navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative inline-flex items-center rounded-full px-2.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors xl:px-3 ${
                    isActive ? 'text-[#F5F5FA]' : 'text-[#A3A0B5] hover:text-[#F5F5FA]'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full border border-[#8B5CF6]/35 bg-gradient-to-r from-[#8B5CF6]/20 to-[#35E8ED]/12"
                    />
                  ) : null}
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#100B20]/80 text-[#F5F5FA] transition-colors hover:border-[#35E8ED]/55 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-[72px] z-40 bg-[#05040B]/70 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              key="nav-drawer"
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-3 top-[80px] z-50 rounded-2xl border border-[#8B5CF6]/28 bg-[#0E0A1D]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {portfolioConfig.navLinks.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={handleLinkClick}
                        className={`flex items-center justify-center rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                          isActive
                            ? 'border border-[#8B5CF6]/45 bg-gradient-to-r from-[#8B5CF6]/25 to-[#35E8ED]/15 text-[#F5F5FA]'
                            : 'border border-transparent text-[#A3A0B5] hover:border-[#8B5CF6]/25 hover:bg-white/5 hover:text-[#F5F5FA]'
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
