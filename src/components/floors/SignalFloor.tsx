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
      // Fallback ignored if clipboard permission unavailable
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission unavailable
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

    // Graceful production fallback (never expose developer .env error messages to visitors)
    const mailtoSubject = encodeURIComponent(formData.subject || `Portfolio Inquiry from ${formData.name}`);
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
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-24 lg:pb-12 px-4 sm:px-8"
    >
      <div className="w-full max-w-6xl mx-auto space-y-10 my-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="space-y-2"
        >
          <div className="font-mono text-xs tracking-widest text-amber-400 uppercase">
            05 // SIGNAL BEACON
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-50">
            Let&apos;s Build Something Resilient
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl">
            Open to full-time engineering roles, RegTech architecture consulting, and AI product builds.
          </p>
        </motion.div>

        {/* Balanced 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Form Card */}
          <SpatialCard className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-slate-100">Send Transmission</h3>
                <span className="font-mono text-[11px] text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-signal-dot" />
                  RESPONSE &lt; 24H
                </span>
              </div>

              {statusMessage && (
                <div
                  className={`rounded-xl px-4 py-3 text-xs sm:text-sm border ${
                    statusMessage.tone === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                      : statusMessage.tone === 'error'
                        ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                        : 'bg-sky-500/10 border-sky-500/30 text-sky-200'
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="font-mono text-[11px] text-slate-400 uppercase">Name</span>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-400/60 focus:outline-none transition-colors"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="font-mono text-[11px] text-slate-400 uppercase">Email</span>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-400/60 focus:outline-none transition-colors"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="font-mono text-[11px] text-slate-400 uppercase">Subject</span>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData((p) => ({ ...p, subject: e.target.value }))}
                  placeholder="Full Stack Role / Architecture Consulting"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-400/60 focus:outline-none transition-colors"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="font-mono text-[11px] text-slate-400 uppercase">Message</span>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Tell me about the system, team, or timeline..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-400/60 focus:outline-none transition-colors resize-none"
                />
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-slate-100 hover:bg-white text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-ice-glow disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Transmitting...' : 'Send Message'}</span>
              </button>
            </form>
          </SpatialCard>

          {/* Right Direct Channels & Languages (matched height) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <SpatialCard className="p-6 space-y-4">
              <div className="font-mono text-[11px] text-slate-400 uppercase tracking-wider">
                Direct Channels
              </div>

              {/* Email + 1-click copy */}
              <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="text-xs sm:text-sm text-slate-200 group-hover:text-sky-300 truncate">
                    {CONTACT_INFO.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 shrink-0"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Phone + 1-click copy */}
              <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-xs sm:text-sm text-slate-200 group-hover:text-amber-300 truncate">
                    {CONTACT_INFO.phone}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy phone number"
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 shrink-0"
                >
                  {copiedPhone ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Location (non-dead badge) */}
              <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs sm:text-sm text-slate-200">{CONTACT_INFO.location}</span>
              </div>
            </SpatialCard>

            <SpatialCard className="p-6 space-y-4">
              <div className="font-mono text-[11px] text-slate-400 uppercase tracking-wider">
                Profiles &amp; Languages
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={CONTACT_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-100 transition-colors"
                >
                  <Github className="w-4 h-4 text-sky-400" />
                  <span>GitHub</span>
                </a>
                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-100 transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-sky-400" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {CONTACT_INFO.languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/10 font-mono text-[11px] text-slate-300"
                  >
                    {lang.name} · <span className="text-slate-400">{lang.level}</span>
                  </span>
                ))}
              </div>
            </SpatialCard>
          </div>
        </div>
      </div>

      {/* Persistent Footer */}
      <footer className="w-full max-w-6xl mx-auto mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
        <div>© 2026 CHOZHARAJAN M · OBSIDIAN OBSERVATORY</div>
        <button
          type="button"
          onClick={() => onSelectFloor('arrival')}
          className="inline-flex items-center gap-1.5 text-slate-400 hover:text-sky-300 transition-colors"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>RETURN TO FLOOR 01</span>
        </button>
      </footer>
    </section>
  );
};
