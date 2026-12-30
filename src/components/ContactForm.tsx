import React, { useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { getTranslations, type Lang } from '@/i18n/translations';

interface ContactFormProps {
  lang: Lang;
}

export default function ContactForm({ lang }: ContactFormProps) {
  const t = getTranslations(lang);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'mailto' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorText('');

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!cleanName || !emailRegex.test(cleanEmail) || cleanMessage.length < 5) {
      setErrorText(t.contact.validationError);
      return;
    }

    // If Formspree endpoint is configured, submit directly via API
    if (PROFILE.formspreeEndpoint) {
      setStatus('submitting');
      try {
        const res = await fetch(PROFILE.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: cleanName,
            email: cleanEmail,
            message: cleanMessage,
          }),
        });

        if (!res.ok) throw new Error('Request failed');
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
      } catch {
        setStatus('error');
        setErrorText(t.contact.errorMsg);
      }
      return;
    }

    // Graceful zero-backend fallback: pre-filled mailto
    const subject = encodeURIComponent(`[Portfolio] Contacto de ${cleanName}`);
    const body = encodeURIComponent(
      `${cleanMessage}\n\n---\n${cleanName} (${cleanEmail})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus('mailto');
  };

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      {/* Direct contact panel */}
      <div className="lg:col-span-2 flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6">
        <div className="space-y-4">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
            <Mail className="h-5 w-5" />
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t.contact.subtitle}
          </p>

          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3.5">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Email
            </span>
            <div className="mt-1 flex items-center justify-between gap-2">
              <span className="truncate font-mono text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">
                {PROFILE.email}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-emerald-500/60 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">
                      {t.contact.copied}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{t.contact.copyEmail}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap gap-2">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 font-mono text-xs text-zinc-700 dark:text-zinc-300 hover:border-emerald-500/60 transition-colors"
          >
            github.com/dromcor ↗
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 font-mono text-xs text-zinc-700 dark:text-zinc-300 hover:border-emerald-500/60 transition-colors"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      {/* Interactive Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="lg:col-span-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 space-y-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300"
            >
              {t.contact.nameLabel}
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.contact.namePlaceholder}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300"
            >
              {t.contact.emailLabel}
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.contact.emailPlaceholder}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300"
          >
            {t.contact.messageLabel}
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.contact.messagePlaceholder}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none resize-y"
          />
        </div>

        {errorText && (
          <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
            {errorText}
          </p>
        )}

        {status === 'success' && (
          <p role="status" className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            {t.contact.successMsg}
          </p>
        )}

        {status === 'mailto' && (
          <p role="status" className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            {t.contact.mailtoFallbackMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-zinc-900 dark:bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-emerald-400 disabled:opacity-60 transition-colors cursor-pointer"
        >
          <Send className="h-4 w-4" />
          <span>{status === 'submitting' ? t.contact.sending : t.contact.submit}</span>
        </button>
      </form>
    </div>
  );
}
