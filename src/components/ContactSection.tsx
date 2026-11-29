import { useState, useEffect, FormEvent } from 'react';
import { Mail, Phone, MapPin, CheckCircle2, ArrowRight, AlertCircle } from 'lucide-react';
import { CONTACT_INFO, SEO_SERVICES } from '../data/seoData';

interface ContactSectionProps {
  defaultService?: string;
  heading?: string;
  id?: string;
}

export function ContactSection({
  defaultService = 'SEO Services in Pune',
  heading = 'Start a Conversation About Your Search Growth',
  id = 'contact-form',
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setService(defaultService);
  }, [defaultService]);

  const validateAndSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const cleanDigits = phone.replace(/[^\d]/g, '');
    if (cleanDigits.length < 10) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setWebsite('');
    setMessage('');
    setError(null);
  };

  return (
    <section id={id} className="bg-slate-950 text-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Details & Balewadi Address */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-wide text-blue-300">
                Get in Touch · Balewadi, Pune
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                {heading}
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Ready to grow your business online? Contact us today for expert SEO services in Pune that deliver measurable results.
              </p>
            </div>

            <div className="space-y-5 pt-4 border-t border-slate-800">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-start gap-4 group text-slate-200 hover:text-white transition-colors"
              >
                <Mail className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" strokeWidth={1.75} />
                <div>
                  <p className="text-xs text-slate-400">Email Directly</p>
                  <p className="text-base font-medium group-hover:underline">{CONTACT_INFO.email}</p>
                </div>
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-start gap-4 group text-slate-200 hover:text-white transition-colors"
              >
                <Phone className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" strokeWidth={1.75} />
                <div>
                  <p className="text-xs text-slate-400">Phone & Consultation Desk</p>
                  <p className="font-mono tabular-nums text-base font-medium group-hover:underline">
                    {CONTACT_INFO.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 text-slate-200">
                <MapPin className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" strokeWidth={1.75} />
                <div>
                  <p className="text-xs text-slate-400">Pune Consultancy Office</p>
                  <p className="text-sm leading-relaxed text-slate-300">{CONTACT_INFO.address}</p>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-400 font-mono tabular-nums pt-2">
              {CONTACT_INFO.hours}
            </p>
          </div>

          {/* Right Column: Validated Consultation Form */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-lg border border-slate-200 p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div className="py-10 text-center space-y-5">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div className="space-y-2 max-w-md mx-auto">
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Consultation Request Received
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Thank you, <span className="font-semibold text-slate-900">{name}</span>. Your inquiry regarding{' '}
                    <span className="font-semibold text-slate-900">{service}</span> has been logged for review. Our Pune team responds within 1 business day via{' '}
                    <span className="font-mono text-slate-800">{email}</span> or{' '}
                    <span className="font-mono tabular-nums text-slate-800">{phone}</span>.
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-5 py-2.5 text-sm font-medium text-white bg-blue-800 rounded-md hover:bg-blue-900 transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="px-5 py-2.5 text-sm font-medium text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50 transition-colors"
                  >
                    Call {CONTACT_INFO.phone}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={validateAndSubmit} noValidate className="space-y-5">
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    Request a Custom SEO Audit & Growth Plan
                  </h3>
                  <p className="text-sm text-slate-600">
                    Share your website and goals—no automated tool exports, only direct strategist feedback.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-center gap-2.5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${id}-name`} className="block text-xs font-medium text-slate-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id={`${id}-name`}
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rohan Patil"
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none focus:ring-1 focus:ring-blue-800"
                    />
                  </div>
                  <div>
                    <label htmlFor={`${id}-email`} className="block text-xs font-medium text-slate-700 mb-1.5">
                      Work or Personal Email *
                    </label>
                    <input
                      id={`${id}-email`}
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none focus:ring-1 focus:ring-blue-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${id}-phone`} className="block text-xs font-medium text-slate-700 mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id={`${id}-phone`}
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none focus:ring-1 focus:ring-blue-800"
                    />
                  </div>
                  <div>
                    <label htmlFor={`${id}-website`} className="block text-xs font-medium text-slate-700 mb-1.5">
                      Website or YouTube Channel URL
                    </label>
                    <input
                      id={`${id}-website`}
                      type="url"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://yourbusiness.in"
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none focus:ring-1 focus:ring-blue-800"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor={`${id}-service`} className="block text-xs font-medium text-slate-700 mb-1.5">
                    Service Focus
                  </label>
                  <select
                    id={`${id}-service`}
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-1 focus:ring-blue-800"
                  >
                    {SEO_SERVICES.map((item) => (
                      <option key={item.slug} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                    <option value="Full-Service Digital & SEO Retainer">
                      Full-Service Digital & SEO Retainer
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor={`${id}-message`} className="block text-xs font-medium text-slate-700 mb-1.5">
                    Project Goals & Current Challenges
                  </label>
                  <textarea
                    id={`${id}-message`}
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your target market in Pune/India, ranking goals, or recent traffic drops..."
                    className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none focus:ring-1 focus:ring-blue-800"
                  />
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-800 rounded-md hover:bg-blue-900 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                  >
                    <span>Start a Conversation</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <span className="text-xs text-slate-500">
                    100% confidential · Ethical white-hat review
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
