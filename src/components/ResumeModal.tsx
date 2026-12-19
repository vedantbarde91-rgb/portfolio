import { AnimatePresence, motion } from 'framer-motion';
import { FileText, X } from 'lucide-react';
import { useEffect } from 'react';
import { portfolioConfig } from '../config/portfolio';
import { LinkedInIcon } from './BrandIcons';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#05040B]/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md rounded-3xl border border-[#8B5CF6]/35 bg-[#0E0A1E] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#C4C1D6] hover:border-[#35E8ED]/55 hover:text-[#35E8ED]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#35E8ED]/30 bg-[#35E8ED]/12 text-[#35E8ED]">
              <FileText className="h-6 w-6" />
            </div>

            <h3
              id="resume-modal-title"
              className="mt-5 text-xl font-bold tracking-tight text-[#F5F5FA]"
            >
              Resume PDF Pending Upload
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A3A0B5]">
              No placeholder or generated resume is served on this portfolio. Once{' '}
              <span className="font-mono text-xs text-[#D8B4FE]">
                {portfolioConfig.resume.downloadFileName}
              </span>{' '}
              is added and linked in configuration, this button downloads the official PDF
              directly.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={portfolioConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-5 py-2.5 text-sm"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>Connect on LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="btn-ghost cursor-pointer px-4 py-2.5 text-sm"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
