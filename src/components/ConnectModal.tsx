import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, Send, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface ConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConnectModal: React.FC<ConnectModalProps> = ({ isOpen, onClose }) => {
  const { playTap, playChime } = usePortfolio();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const emailAddress = 'madiha.design.ds@gmail.com';

  const handleCopyEmail = async () => {
    playTap();
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    playChime(3);
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="connect-modal-title"
      className="modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#0A2216]/60 backdrop-blur-sm px-4 py-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="modal-card-enter relative w-full max-w-[480px] rounded-[24px] bg-meadow-cream text-forest-green border-2 border-forest-green/20 shadow-2xl p-7 flex flex-col gap-5">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close connect dialog"
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-forest-green/75 hover:text-forest-green hover:bg-forest-green/10 hover:rotate-90 active:scale-90 transition-all duration-200 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col gap-1 pr-8">
          <h2 id="connect-modal-title" className="font-headline text-[34px] leading-tight text-forest-green">
            Let’s Connect
          </h2>
          <p className="font-body text-sm text-forest-green/80">
            Open to UI/UX design collaborations, data storytelling projects, and internships.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-forest-green/10 px-4 py-3 text-sm font-body transition-colors duration-200 hover:bg-forest-green/15">
          <div className="flex items-center gap-2 text-forest-green">
            <Mail className="w-4 h-4 shrink-0" />
            <span className="font-medium select-all">{emailAddress}</span>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-green text-meadow-cream text-xs font-label hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        {submitted ? (
          <div className="card-pop-enter rounded-2xl bg-forest-green text-meadow-cream p-6 text-center flex flex-col items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-meadow-cream text-forest-green flex items-center justify-center shadow-md">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="font-headline text-2xl">Note Sent!</h3>
            <p className="font-body text-sm text-meadow-cream/90">
              Thanks for reaching out, {name}. Madiha will get back to you at {email} soon.
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={`mailto:${emailAddress}?subject=${encodeURIComponent(`Portfolio Note from ${name}`)}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-meadow-cream/40 text-meadow-cream font-label text-label-lg hover:bg-meadow-cream/10 hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <span>Open Mail App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-6 py-2.5 rounded-full bg-meadow-cream text-forest-green font-label text-label-lg hover:scale-105 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            <div className="flex flex-col gap-1">
              <label htmlFor="connect-name" className="font-body text-xs font-semibold text-forest-green/85">
                Your Name
              </label>
              <input
                ref={nameInputRef}
                id="connect-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Sharma"
                className="w-full rounded-xl border border-forest-green/25 bg-white/80 px-4 py-2.5 font-body text-sm text-forest-green placeholder:text-forest-green/45 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-green"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="connect-email" className="font-body text-xs font-semibold text-forest-green/85">
                Email Address
              </label>
              <input
                id="connect-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-forest-green/25 bg-white/80 px-4 py-2.5 font-body text-sm text-forest-green placeholder:text-forest-green/45 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-green"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="connect-msg" className="font-body text-xs font-semibold text-forest-green/85">
                Message
              </label>
              <textarea
                id="connect-msg"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Let's build something thoughtful together..."
                className="w-full rounded-xl border border-forest-green/25 bg-white/80 px-4 py-2.5 font-body text-sm text-forest-green placeholder:text-forest-green/45 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-green resize-none"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="inline-flex items-center gap-1.5 font-body text-xs text-forest-green/75">
                <MapPin className="w-3.5 h-3.5" />
                Mumbai, India
              </span>
              <button
                type="submit"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest-green text-meadow-cream font-label text-label-lg hover:scale-[1.04] hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.97] transition-all duration-200 cursor-pointer"
              >
                <span>Send Note</span>
                <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
