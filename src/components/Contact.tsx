import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { type FormEvent, useRef, useState } from 'react';
import { portfolioConfig } from '../config/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot spam trap
}

type FormErrors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>;

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success'; message: string }
  | { kind: 'unconfigured'; message: string }
  | { kind: 'error'; message: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const { contact, socials, personal } = portfolioConfig;

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const mountedAtRef = useRef<number>(Date.now());

  const validate = (form: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please enter a short subject (at least 3 characters).';
    }
    if (form.message.trim().length < 15) {
      next.message = 'Please share a bit more detail (at least 15 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field !== 'website' && errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (submitState.kind === 'error' || submitState.kind === 'unconfigured') {
      setSubmitState({ kind: 'idle' });
    }
  };

  const handleCopyEmail = async () => {
    if (!contact.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API may be blocked in restricted contexts; fall back silently.
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Spam trap: silently ignore bot submissions filling the hidden honeypot field
    if (values.website.trim() !== '') {
      return;
    }

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Minimal time-to-submit guard against instant automated bots
    if (Date.now() - mountedAtRef.current < 1500) {
      setSubmitState({
        kind: 'error',
        message: 'Please wait a moment before submitting the form.',
      });
      return;
    }

    // Honest check: never fabricate submission success when no live endpoint is configured
    if (!contact.endpoint) {
      setSubmitState({
        kind: 'unconfigured',
        message:
          'This contact form is validated and ready, but no live delivery endpoint is connected yet. Please message me directly on LinkedIn instead of waiting for a reply here.',
      });
      return;
    }

    setSubmitState({ kind: 'submitting' });
    try {
      const response = await fetch(contact.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          _gotcha: values.website,
        }),
      });

      if (!response.ok) {
        let serverError = 'Unable to send your message right now. Please try again later or reach out on LinkedIn.';
        try {
          const data = (await response.json()) as { error?: string; message?: string };
          if (data?.error || data?.message) {
            serverError = data.error || data.message || serverError;
          }
        } catch {
          // Non-JSON response; keep generic honest message.
        }
        setSubmitState({ kind: 'error', message: serverError });
        return;
      }

      setValues({ name: '', email: '', subject: '', message: '', website: '' });
      mountedAtRef.current = Date.now();
      setSubmitState({
        kind: 'success',
        message: 'Thank you for reaching out! Your message has been submitted.',
      });
    } catch {
      setSubmitState({
        kind: 'error',
        message:
          'Network error while sending your message. Please verify your connection or message me directly on LinkedIn.',
      });
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="contact-heading"
          eyebrow="Get In Touch"
          title="Let's Build Something Together"
          description={contact.intro}
          align="center"
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Contact Info Cards */}
          <Reveal className="flex flex-col gap-4 lg:col-span-5">
            {/* Email Card */}
            <div className="glass-card flex items-center justify-between gap-4 rounded-2xl p-5">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#A3A0B5]">
                    Email
                  </p>
                  {contact.email ? (
                    <a
                      href={`mailto:${contact.email}`}
                      className="block truncate font-display text-sm font-medium text-[#F5F5FA] transition-colors hover:text-[#35E8ED] sm:text-base"
                    >
                      {contact.email}
                    </a>
                  ) : (
                    <p className="truncate text-sm font-medium text-[#A3A0B5]">
                      {contact.emailPlaceholder}
                    </p>
                  )}
                </div>
              </div>
              {contact.email ? (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#D8D4EB] transition-colors hover:border-[#35E8ED]/50 hover:text-[#35E8ED]"
                >
                  {copiedEmail ? <Check className="h-4 w-4 text-[#4ADE80]" /> : <Copy className="h-4 w-4" />}
                </button>
              ) : null}
            </div>

            {/* Optional Phone Card (renders only when confirmed) */}
            {contact.phone ? (
              <a
                href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                className="glass-card flex items-center gap-4 rounded-2xl p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#35E8ED]/35 bg-[#35E8ED]/12 text-[#35E8ED]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#A3A0B5]">
                    Phone
                  </p>
                  <p className="font-display text-sm font-medium text-[#F5F5FA] sm:text-base">
                    {contact.phone}
                  </p>
                </div>
              </a>
            ) : null}

            {/* GitHub Card */}
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#35E8ED]/35 bg-[#35E8ED]/12 text-[#35E8ED]">
                  <GitHubIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#A3A0B5]">
                    GitHub
                  </p>
                  <p className="truncate font-display text-sm font-medium text-[#F5F5FA] group-hover:text-[#35E8ED] sm:text-base">
                    github.com/vedantbarde91-rgb
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#8E89A6] transition-colors group-hover:text-[#35E8ED]" />
            </a>

            {/* LinkedIn Card */}
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                  <LinkedInIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#A3A0B5]">
                    LinkedIn
                  </p>
                  <p className="truncate font-display text-sm font-medium text-[#F5F5FA] group-hover:text-[#35E8ED] sm:text-base">
                    linkedin.com/in/vedant-barde-136424324
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#8E89A6] transition-colors group-hover:text-[#35E8ED]" />
            </a>

            {/* Location Card */}
            <div className="glass-card flex items-center gap-4 rounded-2xl p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#4ADE80]/30 bg-[#4ADE80]/10 text-[#4ADE80]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#A3A0B5]">
                  Location
                </p>
                <p className="font-display text-sm font-medium text-[#F5F5FA] sm:text-base">
                  {personal.location}
                </p>
              </div>
            </div>

            {/* Direct alternative note */}
            <div className="mt-1 rounded-2xl border border-[#8B5CF6]/20 bg-[#8B5CF6]/[0.06] p-4 text-xs leading-relaxed text-[#C4B5FD] sm:text-sm">
              Prefer a direct conversation? Connect with me on{' '}
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#35E8ED] underline decoration-[#35E8ED]/40 underline-offset-4 hover:decoration-[#35E8ED]"
              >
                LinkedIn
              </a>{' '}
              for internship discussions or project collaborations.
            </div>
          </Reveal>

          {/* Right Column — Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-3xl p-6 sm:p-8 md:p-9"
            >
              {/* Hidden honeypot spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(e) => handleChange('website', e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Your Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4C1D6]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    placeholder="Alex Sharma"
                    className={`w-full rounded-xl border bg-[#0A0716]/80 px-4 py-3 text-sm text-[#F5F5FA] placeholder-[#6B6684] transition-colors focus:border-[#35E8ED]/65 focus:outline-none ${
                      errors.name ? 'border-rose-400/70' : 'border-white/12 hover:border-[#8B5CF6]/45'
                    }`}
                  />
                  {errors.name ? (
                    <p id="error-name" role="alert" className="mt-1.5 text-xs text-rose-300">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4C1D6]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border bg-[#0A0716]/80 px-4 py-3 text-sm text-[#F5F5FA] placeholder-[#6B6684] transition-colors focus:border-[#35E8ED]/65 focus:outline-none ${
                      errors.email ? 'border-rose-400/70' : 'border-white/12 hover:border-[#8B5CF6]/45'
                    }`}
                  />
                  {errors.email ? (
                    <p id="error-email" role="alert" className="mt-1.5 text-xs text-rose-300">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Subject */}
              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4C1D6]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  placeholder="Software Development Internship Opportunity"
                  className={`w-full rounded-xl border bg-[#0A0716]/80 px-4 py-3 text-sm text-[#F5F5FA] placeholder-[#6B6684] transition-colors focus:border-[#35E8ED]/65 focus:outline-none ${
                    errors.subject ? 'border-rose-400/70' : 'border-white/12 hover:border-[#8B5CF6]/45'
                  }`}
                />
                {errors.subject ? (
                  <p id="error-subject" role="alert" className="mt-1.5 text-xs text-rose-300">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#C4C1D6]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Tell me about the opportunity, project, or collaboration idea…"
                  className={`w-full resize-y rounded-xl border bg-[#0A0716]/80 px-4 py-3 text-sm text-[#F5F5FA] placeholder-[#6B6684] transition-colors focus:border-[#35E8ED]/65 focus:outline-none ${
                    errors.message ? 'border-rose-400/70' : 'border-white/12 hover:border-[#8B5CF6]/45'
                  }`}
                />
                {errors.message ? (
                  <p id="error-message" role="alert" className="mt-1.5 text-xs text-rose-300">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {/* Honest Submission Feedback */}
              {submitState.kind === 'success' ? (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-2xl border border-[#4ADE80]/35 bg-[#4ADE80]/10 p-4 text-sm text-[#BBF7D0]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4ADE80]" />
                  <span>{submitState.message}</span>
                </div>
              ) : null}

              {submitState.kind === 'unconfigured' ? (
                <div
                  role="alert"
                  className="mt-5 flex flex-col gap-3 rounded-2xl border border-amber-400/35 bg-amber-400/10 p-4 text-sm text-amber-100"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                    <span>{submitState.message}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-8">
                    <a
                      href={socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/40 bg-amber-300/10 px-3 py-1.5 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-300/20"
                    >
                      <LinkedInIcon className="h-3.5 w-3.5" />
                      <span>Message on LinkedIn</span>
                    </a>
                    {contact.email ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#F5F5FA] hover:bg-white/10"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Send Direct Email</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}

              {submitState.kind === 'error' ? (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-2xl border border-rose-400/35 bg-rose-400/10 p-4 text-sm text-rose-100"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
                  <span>{submitState.message}</span>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitState.kind === 'submitting'}
                  className="btn-primary w-full cursor-pointer px-7 py-3.5 text-sm disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:text-[0.95rem]"
                >
                  {submitState.kind === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>

                {!contact.endpoint ? (
                  <span className="font-mono text-[11px] text-[#8F8AA6]">
                    Form endpoint not yet connected
                  </span>
                ) : null}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
