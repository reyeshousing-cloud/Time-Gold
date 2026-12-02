import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  CheckCircle2,
  AlertCircle,
  Send,
  ExternalLink,
} from 'lucide-react';
import { BRAND, SERVICES, getWhatsAppUrl } from '../data/siteData';
import { PageTransition, Reveal } from '../components/Reveal';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || SERVICES[0].title;

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: initialService,
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverResponse, setServerResponse] = useState(null);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    const paramService = searchParams.get('service');
    if (paramService) {
      setForm((prev) => ({ ...prev, service: paramService }));
    }
  }, [searchParams]);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      next.phone = 'Please enter a valid Nigerian or international phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.service) {
      next.service = 'Please select a service.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please describe your project scope (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setStatus('submitting');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus('error');
        setSubmitError(data.error || 'Unable to submit your enquiry right now.');
        return;
      }

      setServerResponse(data);
      setStatus('success');
    } catch {
      setStatus('error');
      setSubmitError(
        `Could not reach our advisory server. Please reach us directly on WhatsApp or call ${BRAND.phoneDisplay}.`
      );
    }
  };

  const resetForm = () => {
    setForm({
      name: '',
      phone: '',
      email: '',
      service: SERVICES[0].title,
      message: '',
    });
    setErrors({});
    setServerResponse(null);
    setStatus('idle');
  };

  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-[#F2EAE0] border-b border-[#D8C2A5]/45 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6B5B4D] mb-3">
              GET IN TOUCH
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#302820] leading-[1.08] max-w-3xl mb-5">
              Start a Conversation About Your Next Property
            </h1>
            <p className="text-base sm:text-lg text-[#5A4D41] max-w-2xl leading-relaxed">
              Reach our Lagos real estate and investment advisory desk to schedule a private
              inspection, verify a property title, or discuss investment options.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Business Contact Card + Map */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div className="bg-[#FFFFFF] rounded-2xl border border-[#E8DFD3] p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A58F79] mb-1">
                  OFFICE DETAILS
                </p>
                <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#302820]">
                  {BRAND.name}
                </h2>
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#F8F5F0] border border-[#E8DFD3] flex items-center justify-center shrink-0 text-[#302820]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A58F79] uppercase tracking-wider font-medium">
                      Telephone
                    </p>
                    <a
                      href={BRAND.phoneHref}
                      className="text-base font-semibold text-[#302820] hover:text-[#6B5B4D] tabular-nums"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#F8F5F0] border border-[#E8DFD3] flex items-center justify-center shrink-0 text-[#302820]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A58F79] uppercase tracking-wider font-medium">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${BRAND.emailPlaceholder}`}
                      className="text-base font-medium text-[#302820] hover:text-[#6B5B4D]"
                    >
                      {BRAND.emailPlaceholder}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#F8F5F0] border border-[#E8DFD3] flex items-center justify-center shrink-0 text-[#302820]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A58F79] uppercase tracking-wider font-medium">
                      Location
                    </p>
                    <p className="text-base font-medium text-[#302820]">{BRAND.location}</p>
                    <p className="text-xs text-[#6B5B4D] mt-0.5">
                      Serving Ikoyi, Victoria Island, Lekki, Ikeja GRA &amp; Mainland
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#F8F5F0] border border-[#E8DFD3] flex items-center justify-center shrink-0 text-[#302820]">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A58F79] uppercase tracking-wider font-medium">
                      Consultation Hours
                    </p>
                    <p className="text-sm font-medium text-[#302820]">{BRAND.officeHours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F2EAE0]">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-lg bg-[#302820] text-[#F8F5F0] text-sm font-semibold hover:bg-[#463B30] transition-colors flex items-center justify-center gap-2.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat With Us on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Google Maps Location Placeholder Card */}
            <div className="bg-[#FFFFFF] rounded-2xl border border-[#E8DFD3] overflow-hidden">
              <div className="p-6 border-b border-[#F2EAE0] flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A58F79]">
                    OFFICE LOCATION
                  </p>
                  <h3 className="font-serif-display text-xl font-semibold text-[#302820]">
                    Lagos, Nigeria Service Hub
                  </h3>
                </div>
                <a
                  href="https://maps.google.com/?q=Lagos,Nigeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#302820] hover:text-[#6B5B4D]"
                >
                  <span>Open Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="relative h-60 bg-[#F2EAE0] flex flex-col items-center justify-center p-6 text-center">
                {/* Architectural grid illustration for Lagos location placeholder */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-35"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern id="lagos-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                      <path
                        d="M 32 0 L 0 0 0 32"
                        fill="none"
                        stroke="#A58F79"
                        strokeWidth="0.7"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#lagos-grid)" />
                </svg>
                <div className="relative z-10 bg-white/95 border border-[#D8C2A5] rounded-xl px-6 py-4 shadow-sm max-w-xs">
                  <MapPin className="w-6 h-6 text-[#302820] mx-auto mb-2" />
                  <p className="font-serif-display text-lg font-semibold text-[#302820]">
                    Newage Office · Lagos
                  </p>
                  <p className="text-xs text-[#6B5B4D] mt-1">
                    Site visits by appointment across Victoria Island, Ikoyi, Lekki &amp; Ikeja.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Project Enquiry Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="bg-[#FFFFFF] rounded-2xl border border-[#E8DFD3] p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A58F79] mb-2">
                PROPERTY ENQUIRY FORM
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#302820] mb-3">
                Book a Private Viewing or Consultation
              </h2>
              <p className="text-sm text-[#6B5B4D] mb-8 leading-relaxed">
                Share your property preferences or investment criteria below. Our advisory desk
                reviews every enquiry and responds promptly by phone or WhatsApp.
              </p>

              {status === 'success' && serverResponse ? (
                <div className="rounded-xl bg-[#F8F5F0] border border-[#D8C2A5] p-8 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-6 h-6 text-[#302820] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-serif-display text-2xl font-semibold text-[#302820]">
                        Enquiry Received
                      </h3>
                      <p className="text-sm text-[#5A4D41] mt-1 leading-relaxed">
                        Thank you, <span className="font-semibold">{form.name}</span>.{' '}
                        {serverResponse.message}
                      </p>
                      <p className="text-xs text-[#6B5B4D] mt-2 tabular-nums">
                        Reference ID: <strong className="text-[#302820]">{serverResponse.referenceId}</strong> · Service: {form.service}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={getWhatsAppUrl(
                        `Hello Newage Home Property Investment, I just submitted an enquiry (Ref: ${serverResponse.referenceId}) for ${form.service}. My name is ${form.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#302820] text-[#F8F5F0] text-xs font-semibold hover:bg-[#463B30] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-5 py-3 rounded-lg border border-[#D8C2A5] text-[#302820] text-xs font-semibold hover:bg-white transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {status === 'error' && submitError && (
                    <div
                      role="alert"
                      className="p-4 rounded-xl bg-[#F2EAE0] border border-[#A58F79] flex items-start gap-3 text-sm text-[#302820]"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#302820] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={handleChange('name')}
                        placeholder="e.g. Folake Adeyemi"
                        className={`w-full px-4 py-3 rounded-lg bg-[#F8F5F0] border text-sm text-[#302820] placeholder-[#A58F79] focus:outline-none focus:ring-2 focus:ring-[#A58F79] ${
                          errors.name ? 'border-[#8B3A3A]' : 'border-[#E8DFD3]'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-[#8B3A3A] mt-1.5">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#302820] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange('phone')}
                        placeholder="e.g. 0803 000 0000"
                        className={`w-full px-4 py-3 rounded-lg bg-[#F8F5F0] border text-sm text-[#302820] placeholder-[#A58F79] focus:outline-none focus:ring-2 focus:ring-[#A58F79] ${
                          errors.phone ? 'border-[#8B3A3A]' : 'border-[#E8DFD3]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-xs text-[#8B3A3A] mt-1.5">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#302820] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        placeholder="you@example.com"
                        className={`w-full px-4 py-3 rounded-lg bg-[#F8F5F0] border text-sm text-[#302820] placeholder-[#A58F79] focus:outline-none focus:ring-2 focus:ring-[#A58F79] ${
                          errors.email ? 'border-[#8B3A3A]' : 'border-[#E8DFD3]'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-[#8B3A3A] mt-1.5">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#302820] mb-2"
                      >
                        Service Required *
                      </label>
                      <select
                        id="contact-service"
                        value={form.service}
                        onChange={handleChange('service')}
                        className="w-full px-4 py-3 rounded-lg bg-[#F8F5F0] border border-[#E8DFD3] text-sm text-[#302820] focus:outline-none focus:ring-2 focus:ring-[#A58F79]"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.slug} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#302820] mb-2"
                    >
                      Property Criteria &amp; Preferred Location *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange('message')}
                      placeholder="Tell us your preferred Lagos neighbourhood (Ikoyi, VI, Lekki, Ikeja), property type, budget range, or desired viewing date..."
                      className={`w-full px-4 py-3 rounded-lg bg-[#F8F5F0] border text-sm text-[#302820] placeholder-[#A58F79] focus:outline-none focus:ring-2 focus:ring-[#A58F79] ${
                        errors.message ? 'border-[#8B3A3A]' : 'border-[#E8DFD3]'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-[#8B3A3A] mt-1.5">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#302820] text-[#F8F5F0] text-sm font-semibold hover:bg-[#463B30] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {status === 'submitting' ? 'Submitting Enquiry...' : 'Send Enquiry'}
                      </span>
                    </button>
                    <p className="text-xs text-[#6B5B4D]">
                      Or call directly:{' '}
                      <a href={BRAND.phoneHref} className="font-semibold text-[#302820] underline">
                        {BRAND.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
