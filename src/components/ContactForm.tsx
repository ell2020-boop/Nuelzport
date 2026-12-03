import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Loader2, CheckCircle2, AlertCircle, Phone } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/portfolioData';
import { EDITORIAL_EASE, SpotlightSurface } from './MotionPrimitives';

const FORMSUBMIT_FORM_ID = '746ccf9241c7382ba2cf40814ca7f47e';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${FORMSUBMIT_FORM_ID}`;

const CONTACT_SERVICE_OPTIONS = [
  'Business Websites',
  'Real Estate Websites',
  'Health Websites',
  'Wellness Websites',
  'Hospitality Websites',
  'High-Converting One-Page Sites',
  'Mobile Optimization',
  'Direct Lead Setup',
] as const;

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export function ContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>(CONTACT_SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [honey, setHoney] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorDetail, setErrorDetail] = useState('');

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!trimmedPhone) {
      nextErrors.phone = 'Please enter a phone or WhatsApp number.';
    } else if (trimmedPhone.replace(/[^\d]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Honeypot spam protection: silently skip if filled
    if (honey.trim().length > 0) {
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      return;
    }

    setErrors({});
    setStatus('submitting');
    setErrorDetail('');

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          service,
          message: message.trim(),
          _subject: 'New quote request from the website',
          _template: 'table',
          _captcha: 'false',
          _honey: honey,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      const isSuccess =
        response.ok &&
        data !== null &&
        (data.success === true || data.success === 'true');

      if (!isSuccess) {
        throw new Error(data?.message || 'Unable to send your request right now.');
      }

      setStatus('success');
      setName('');
      setPhone('');
      setEmail('');
      setService(CONTACT_SERVICE_OPTIONS[0]);
      setMessage('');
    } catch (err) {
      setStatus('error');
      setErrorDetail(
        err instanceof Error && err.message
          ? err.message
          : 'Something went wrong while sending your message.',
      );
    }
  };

  return (
    <SpotlightSurface className="rounded-2xl border border-[#1E2E4E] bg-[#0B1324]/92 backdrop-blur-md shadow-xl shadow-black/45">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="relative z-20 p-6 sm:p-8 space-y-5"
      >
        <div className="space-y-1">
          <h3 className="text-xl font-semibold tracking-tight text-[#F4F4F5]">
            Request Your Free Preview
          </h3>
          <p className="text-xs sm:text-sm text-[#A1A1AA]">
            Share a few details below to request your free live preview.
          </p>
        </div>

        {/* Honeypot field for spam bots */}
        <input
          type="text"
          name="_honey"
          value={honey}
          onChange={(e) => setHoney(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Name (required) */}
          <div className="space-y-1.5">
            <label htmlFor="contact-name" className="block text-xs font-medium text-[#D4D4D8]">
              Name <span className="text-[#60A5FA]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              placeholder="Your full name"
              className={`w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#71717A] bg-[#0F1930] border rounded-lg transition-colors focus:outline-none ${
                errors.name
                  ? 'border-[#FB7185] focus:border-[#FB7185]'
                  : 'border-[#27272A] focus:border-[#3B82F6]'
              }`}
            />
            {errors.name && (
              <p id="contact-name-error" role="alert" className="text-xs text-[#FB7185]">
                {errors.name}
              </p>
            )}
          </div>

          {/* Phone (required) */}
          <div className="space-y-1.5">
            <label htmlFor="contact-phone" className="block text-xs font-medium text-[#D4D4D8]">
              Phone / WhatsApp <span className="text-[#60A5FA]">*</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
              placeholder="+1 (555) 234-5678"
              className={`w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#71717A] bg-[#0F1930] border rounded-lg transition-colors focus:outline-none ${
                errors.phone
                  ? 'border-[#FB7185] focus:border-[#FB7185]'
                  : 'border-[#27272A] focus:border-[#3B82F6]'
              }`}
            />
            {errors.phone && (
              <p id="contact-phone-error" role="alert" className="text-xs text-[#FB7185]">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Email (optional) */}
          <div className="space-y-1.5">
            <label htmlFor="contact-email" className="block text-xs font-medium text-[#D4D4D8]">
              Email <span className="text-[#71717A]">(optional)</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              placeholder="you@business.com"
              className={`w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#71717A] bg-[#0F1930] border rounded-lg transition-colors focus:outline-none ${
                errors.email
                  ? 'border-[#FB7185] focus:border-[#FB7185]'
                  : 'border-[#27272A] focus:border-[#3B82F6]'
              }`}
            />
            {errors.email && (
              <p id="contact-email-error" role="alert" className="text-xs text-[#FB7185]">
                {errors.email}
              </p>
            )}
          </div>

          {/* Service dropdown */}
          <div className="space-y-1.5">
            <label htmlFor="contact-service" className="block text-xs font-medium text-[#D4D4D8]">
              Service Needed
            </label>
            <select
              id="contact-service"
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] bg-[#0F1930] border border-[#27272A] focus:border-[#3B82F6] rounded-lg transition-colors focus:outline-none cursor-pointer"
            >
              {CONTACT_SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-[#0B1324] text-[#F4F4F5]">
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Message (optional) */}
        <div className="space-y-1.5">
          <label htmlFor="contact-message" className="block text-xs font-medium text-[#D4D4D8]">
            Project Details <span className="text-[#71717A]">(optional)</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your business, goals, or any existing site or links..."
            className="w-full px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#71717A] bg-[#0F1930] border border-[#27272A] focus:border-[#3B82F6] rounded-lg transition-colors focus:outline-none resize-y min-h-[104px]"
          />
        </div>

        {/* Animated Success / Error Feedback */}
        <AnimatePresence mode="wait">
          {status === 'success' && (
            <motion.div
              key="form-success"
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              role="status"
              className="flex items-start gap-3 p-4 rounded-xl border border-[#22C55E]/40 bg-[#14532D]/25 text-[#BBF7D0]"
            >
              <CheckCircle2 className="w-5 h-5 text-[#4ADE80] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm font-medium">Thanks! We&apos;ll get back to you shortly.</p>
            </motion.div>
          )}

          {status === 'error' && (
            <motion.div
              key="form-error"
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              role="alert"
              className="flex items-start gap-3 p-4 rounded-xl border border-[#FB7185]/40 bg-[#881337]/25 text-[#FECDD3]"
            >
              <AlertCircle className="w-5 h-5 text-[#FB7185] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1 text-sm">
                <p className="font-medium">
                  We couldn&apos;t send your message right now
                  {errorDetail ? ` (${errorDetail})` : '.'}
                </p>
                <p className="text-xs text-[#FDA4AF]">
                  You can call or text directly at{' '}
                  <a
                    href={`tel:${DESIGNER_PROFILE.whatsappDisplay.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1 underline font-medium text-white hover:text-[#93C5FD]"
                  >
                    <Phone className="w-3 h-3" aria-hidden="true" />
                    <span>{DESIGNER_PROFILE.whatsappDisplay}</span>
                  </a>{' '}
                  or reach out on{' '}
                  <a
                    href={DESIGNER_PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-medium text-white hover:text-[#4ADE80]"
                  >
                    WhatsApp
                  </a>
                  .
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="submit"
          disabled={status === 'submitting'}
          whileHover={status === 'submitting' ? undefined : { y: -2, scale: 1.01 }}
          whileTap={status === 'submitting' ? undefined : { scale: 0.96 }}
          transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
          className="cta-glow-ring cta-shimmer w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-65 disabled:cursor-not-allowed rounded-lg transition-colors duration-150 cursor-pointer"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Sending request...</span>
            </>
          ) : (
            <>
              <motion.span
                animate={{ x: [0, 2.5, 0], y: [0, -1.5, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.2, ease: EDITORIAL_EASE }}
                className="inline-flex"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </motion.span>
              <span>Request My Free Preview</span>
            </>
          )}
        </motion.button>
      </form>
    </SpotlightSurface>
  );
}
