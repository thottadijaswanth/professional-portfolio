import { useState, type FormEvent } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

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
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Inquiry from ${name.trim() || 'Portfolio Visitor'}`
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\n—\n${name.trim()}${
        senderEmail.trim() ? ` (${senderEmail.trim()})` : ''
      }`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setLaunched(true);
    setTimeout(() => setLaunched(false), 3000);
  };

  return (
    <footer
      id="contact"
      className="bg-[var(--bg-footer)] pt-20 text-[var(--text-footer)] md:pt-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 border-b border-[var(--border-footer)] pb-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--text-footer-muted)] uppercase">
              07 / Contact
            </p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--text-footer)]">
              Let’s talk about software engineering.
            </h2>
            <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-[var(--text-footer-body)]">
              Open to internships, collaborations, and conversations around algorithms, full-stack systems, and product engineering.
            </p>

            <div className="mt-10 space-y-6">
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-footer-muted)] uppercase">
                  Email
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="break-all text-lg font-normal text-[var(--text-footer)] transition-colors hover:text-[#8BB0DF]"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 border border-white/20 px-2.5 py-1 font-mono text-[10px] text-[var(--text-footer-body)] uppercase transition-colors hover:border-white hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-[var(--border-footer)] pt-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-footer-muted)] uppercase">
                    Phone
                  </p>
                  <a
                    href={PROFILE.phoneHref}
                    className="mt-1 block text-sm text-[var(--text-footer-body)] hover:text-white"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-footer-muted)] uppercase">
                    Location
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-footer-body)]">
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-6 border-t border-[var(--border-footer)] pt-6 text-[13px] text-[var(--text-footer-body)]">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link hover:text-white"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link hover:text-white"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download="Thottadi_Jaswanth_Resume.pdf"
                  className="editorial-link hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  Resume PDF
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 border border-[var(--border-footer)] p-6 md:p-8"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-footer-body)] uppercase">
                  Write a note
                </p>
                <span className="font-mono text-[10px] text-[var(--text-footer-muted)]">
                  Opens mail client
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[10px] tracking-[0.1em] text-[var(--text-footer-muted)] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border border-white/15 bg-transparent px-3.5 py-2.5 text-sm text-[var(--text-footer)] placeholder:text-[#5F5F5A] focus:border-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[10px] tracking-[0.1em] text-[var(--text-footer-muted)] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-white/15 bg-transparent px-3.5 py-2.5 text-sm text-[var(--text-footer)] placeholder:text-[#5F5F5A] focus:border-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[10px] tracking-[0.1em] text-[var(--text-footer-muted)] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about a role, project, or collaboration..."
                  className="w-full resize-none border border-white/15 bg-transparent px-3.5 py-2.5 text-sm text-[var(--text-footer)] placeholder:text-[#5F5F5A] focus:border-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="bg-[#F1F1F1] px-6 py-2.5 text-xs font-medium text-[#111214] transition-colors hover:bg-[#D8D8D2]"
                >
                  Send message
                </button>
                {launched && (
                  <span className="font-mono text-[11px] text-[var(--text-footer-body)]">
                    Opening email client...
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 py-8 font-mono text-[11px] text-[var(--text-footer-muted)]">
          <span>© 2026 {PROFILE.name}</span>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
