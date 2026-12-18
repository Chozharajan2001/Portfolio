import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Copy,
  Check,
  ArrowUp,
} from 'lucide-react';
import { CONTACT_INFO, FloorId } from '../../data/portfolioData';
import { SpatialCard } from '../ui/SpatialCard';
import { KineticHeading } from '../ui/KineticHeading';

interface SignalFloorProps {
  onSelectFloor: (floorId: FloorId) => void;
}

export const SignalFloor: React.FC<SignalFloorProps> = ({ onSelectFloor }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    tone: 'success' | 'info' | 'error';
    text: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore if clipboard permission blocked
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Ignore if clipboard permission blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);

    const web3Key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (web3Key && web3Key !== 'your_access_key_here') {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            name: formData.name,
            email: formData.email,
            subject: formData.subject || 'Portfolio Inquiry',
            message: formData.message,
            from_name: 'Chozharajan Portfolio',
          }),
        });
        const data = await res.json();
        if (data.success) {
          setFormData({ name: '', email: '', subject: '', message: '' });
          setStatusMessage({
            tone: 'success',
            text: 'Signal transmitted! Thank you — I will respond within 24 hours.',
          });
          setIsSubmitting(false);
          return;
        }
        throw new Error(data.message || 'Submission error');
      } catch {
        setStatusMessage({
          tone: 'error',
          text: `Direct delivery failed. Opening email client to ${CONTACT_INFO.email}.`,
        });
      }
    }

    const mailtoSubject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setStatusMessage({
      tone: 'info',
      text: `Opening your email client to send directly to ${CONTACT_INFO.email}.`,
    });
    setIsSubmitting(false);
  };

  return (
    <section
      id="floor-signal"
      data-floor="signal"
      className="relative lg:min-h-screen flex flex-col justify-between pt-20 pb-28 lg:pb-12 px-4 sm:px-8 scroll-mt-16"
    >
      <div className="w-full max-w-6xl mx-auto space-y-8 my-auto">
        {/* Top Row: Left Headline + Right Open Stage for 3D Signal Beacon */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-2"
          >
            <div className="font-mono text-xs tracking-widest text-amber-300 uppercase">
              05 // SIGNAL BEACON
            </div>
            <KineticHeading
              text="Let's Build Something Resilient"
              accentWord="Resilient"
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-50"
            />
            <p className="text-slate-300 text-sm sm:text-base max-w-xl">
              {CONTACT_INFO.availability} — open to remote full-stack and AI-application engineering roles.
            </p>
          </motion.div>

          {/* Unobstructed desktop stage space for 3D Signal Beacon */}
          <div className="hidden lg:block lg:col-span-5 h-32 pointer-events-none" aria-hidden="true" />
        </div>

        {/* Balanced 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Form Card */}
          <SpatialCard className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-slate-50">Send Transmission</h3>
                <span className="font-mono text-[11px] text-emerald-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-signal-dot" />
                  RESPONSE &lt; 24H
                </span>
              </div>

              {statusMessage && (
                <div
                  className={`rounded-xl px-4 py-3 text-xs sm:text-sm border ${
                    statusMessage.tone === 'success'
                      ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-100'
                      : statusMessage.tone === 'error'
                        ? 'bg-rose-500/15 border-rose-400/40 text-rose-100'
                        : 'bg-cyan-500/15 border-cyan-400/40 text-cyan-100'
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="font-mono text-[11px] text-slate-300 uppercase">Name</span>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-slate-100 placeholder-slate-400 focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="font-mono text-[11px] text-slate-300 uppercase">Email</span>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-slate-100 placeholder-slate-400 focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="font-mono text-[11px] text-slate-300 uppercase">Subject</span>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData((p) => ({ ...p, subject: e.target.value }))}
                  placeholder="Project or Full Stack Role Inquiry"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-slate-100 placeholder-slate-400 focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="font-mono text-[11px] text-slate-300 uppercase">Message</span>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Tell me about the system, team, or timeline..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-slate-100 placeholder-slate-400 focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                />
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-300 via-sky-200 to-violet-300 hover:brightness-110 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-cyan-glow disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Transmitting...' : 'Send Message'}</span>
              </button>
            </form>
          </SpatialCard>

          {/* Right Direct Channels & Languages */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <SpatialCard className="p-6 space-y-3.5">
              <div className="font-mono text-[11px] text-cyan-300 uppercase tracking-wider">
                Direct Channels
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.04] border border-white/15 p-3">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <Mail className="w-4 h-4 text-cyan-300 shrink-0" />
                  <span className="text-xs sm:text-sm text-slate-100 group-hover:text-cyan-300 truncate">
                    {CONTACT_INFO.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-200 shrink-0"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.04] border border-white/15 p-3">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <Phone className="w-4 h-4 text-amber-300 shrink-0" />
                  <span className="text-xs sm:text-sm text-slate-100 group-hover:text-amber-300 truncate">
                    {CONTACT_INFO.phone}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy phone number"
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-200 shrink-0"
                >
                  {copiedPhone ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-white/[0.04] border border-white/15 p-3">
                <MapPin className="w-4 h-4 text-emerald-300 shrink-0" />
                <span className="text-xs sm:text-sm text-slate-100">{CONTACT_INFO.location}</span>
              </div>
            </SpatialCard>

            <SpatialCard className="p-6 space-y-4">
              <div className="font-mono text-[11px] text-violet-300 uppercase tracking-wider">
                Profiles &amp; Languages
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={CONTACT_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.05] hover:bg-cyan-400/15 border border-white/15 hover:border-cyan-400/45 text-xs font-medium text-slate-100 transition-all"
                >
                  <Github className="w-4 h-4 text-cyan-300" />
                  <span>GitHub</span>
                </a>
                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.05] hover:bg-violet-400/15 border border-white/15 hover:border-violet-400/45 text-xs font-medium text-slate-100 transition-all"
                >
                  <Linkedin className="w-4 h-4 text-violet-300" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {CONTACT_INFO.languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/15 font-mono text-[11px] text-slate-100"
                  >
                    {lang.name} · <span className="text-cyan-200">{lang.level}</span>
                  </span>
                ))}
              </div>
            </SpatialCard>
          </div>
        </div>
      </div>

      {/* High-Contrast Footer */}
      <footer className="w-full max-w-6xl mx-auto mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300 font-mono">
        <div>© 2026 CHOZHARAJAN M · OBSIDIAN OBSERVATORY</div>
        <button
          type="button"
          onClick={() => onSelectFloor('arrival')}
          className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-violet-300 transition-colors"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>RETURN TO FLOOR 01</span>
        </button>
      </footer>
    </section>
  );
};
