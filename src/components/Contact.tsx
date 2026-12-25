import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { Magnetic } from './MagneticButton';

const ease = [0.22, 1, 0.36, 1] as const;

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [launched, setLaunched] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\n—\n${name.trim()}${
        senderEmail.trim() ? ` (${senderEmail.trim()})` : ''
      }`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setLaunched(true);
    setTimeout(() => setLaunched(false), 3500);
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-[#0B1224] via-[#13193B] to-[#1D1242] pt-20 text-white md:pt-28"
    >
      {/* Ambient glows */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-[#FF6B4A]/20 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#2563EB]/25 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease }}
          className="border-b border-white/10 pb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#FF8C73] uppercase">
            07 · Get In Touch
          </span>
          <h2 className="mt-5 max-w-4xl text-[clamp(2.5rem,6.5vw,5.6rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-white">
            Let’s build something{' '}
            <span className="animate-gradient-text bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#FF6B4A] bg-clip-text font-serif font-normal italic text-transparent">
              extraordinary.
            </span>
          </h2>
          <p className="mt-5 max-w-xl text-base text-slate-300">
            Available for software engineering internships, exciting collaborations, and conversations around algorithms, full-stack systems, and product craft.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 border-b border-white/10 py-14 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-8 lg:col-span-6">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                Direct Email
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="break-all font-serif text-2xl italic text-white transition-colors hover:text-[#38BDF8] md:text-4xl"
                >
                  {PROFILE.email}
                </a>
                <Magnetic strength={0.2}>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    data-cursor="COPY"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#14B8A6] hover:bg-[#14B8A6]/20"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#14B8A6]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#38BDF8] uppercase">
                  <Phone className="h-3.5 w-3.5" />
                  Telephone
                </p>
                <a
                  href={PROFILE.phoneHref}
                  className="mt-2 block text-sm font-medium text-white hover:text-[#38BDF8]"
                >
                  {PROFILE.phone}
                </a>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#FF8C73] uppercase">
                  <MapPin className="h-3.5 w-3.5" />
                  Location
                </p>
                <p className="mt-2 text-sm font-medium text-white">{PROFILE.location}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-[#38BDF8] hover:bg-[#2563EB]"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-[#A78BFA] hover:bg-[#7C3AED]"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                download="Thottadi_Jaswanth_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B4A] to-[#F59E0B] px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-[#FF6B4A]/25 transition-all hover:brightness-110"
              >
                <Download className="h-3.5 w-3.5" />
                Resume PDF
              </a>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-xl md:p-8"
            >
              <div className="mb-6 flex items-center justify-between">
                <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#38BDF8] uppercase">
                  <Mail className="h-4 w-4" />
                  Send a Message
                </p>
                <span className="font-mono text-[10px] text-slate-400">
                  Opens email client
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[10px] tracking-[0.12em] text-slate-300 uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Sharma"
                    className="w-full rounded-xl border border-white/15 bg-[#080E1C]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[10px] tracking-[0.12em] text-slate-300 uppercase"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/15 bg-[#080E1C]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[10px] tracking-[0.12em] text-slate-300 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the opportunity, project, or idea..."
                  className="w-full resize-none rounded-xl border border-white/15 bg-[#080E1C]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  data-cursor="SEND"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#FF6B4A] px-7 py-3 text-xs font-semibold text-white shadow-lg transition-all hover:brightness-110"
                >
                  <Send className="h-3.5 w-3.5" />
                  Compose Email
                </button>
                {launched && (
                  <span className="font-mono text-xs text-[#14B8A6]">
                    Launching your mail client...
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Footer Colophon */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-8 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <span className="font-semibold text-white">© 2026 {PROFILE.name}</span>
            <span>Built with React · TypeScript · Tailwind · Framer Motion · GSAP</span>
          </div>
          <a
            href="#hero"
            className="group inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-slate-200 uppercase transition-colors hover:text-[#38BDF8]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
