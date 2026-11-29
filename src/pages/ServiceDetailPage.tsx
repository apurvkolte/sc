import { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown, Check } from 'lucide-react';
import { SEO_SERVICES, SeoServicePageData, TESTIMONIALS } from '../data/seoData';
import { ResilientImage } from '../components/ResilientImage';
import { ContactSection } from '../components/ContactSection';

interface ServiceDetailPageProps {
  service: SeoServicePageData;
  onNavigate: (path: string) => void;
  onRequestAudit: () => void;
}

export function ServiceDetailPage({
  service,
  onNavigate,
  onRequestAudit,
}: ServiceDetailPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    setOpenFaq(0);
  }, [service.slug]);

  const matchingTestimonial =
    TESTIMONIALS.find((t) =>
      service.shortTitle.toLowerCase().includes('penalty')
        ? t.service.toLowerCase().includes('penalty')
        : service.shortTitle.toLowerCase().includes('youtube')
        ? t.service.toLowerCase().includes('youtube')
        : service.shortTitle.toLowerCase().includes('local')
        ? t.service.toLowerCase().includes('local')
        : service.shortTitle.toLowerCase().includes('ecommerce') ||
          service.shortTitle.toLowerCase().includes('web')
        ? t.service.toLowerCase().includes('e-commerce')
        : t.service.toLowerCase().includes('full-service')
    ) || TESTIMONIALS[3];

  return (
    <div>
      {/* Quick SEO Page Switcher Sub-Bar */}
      <div className="bg-[#FAFAFA] border-b border-slate-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0 mr-1">
            SEO Pages:
          </span>
          {SEO_SERVICES.map((item) => {
            const active = item.slug === service.slug;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => onNavigate(item.slug)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-blue-800 text-white'
                    : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-950'
                }`}
              >
                {item.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hero Split */}
      <section className="bg-white border-b border-slate-200 py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-6 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:text-blue-800 cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="hover:text-blue-800 cursor-pointer"
            >
              Services
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-slate-800 font-medium">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-xs font-medium tracking-wide text-blue-800">
                {service.locationLabel}
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 leading-[1.12] text-balance">
                {service.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {service.heroSubheadline}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onRequestAudit}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-800 rounded-md hover:bg-blue-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="px-4 py-3 text-sm font-semibold text-slate-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Compare All Services
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[260px] sm:min-h-[320px] overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={service.image.src}
                  alt={service.image.alt}
                  fallbackLabel={service.image.label}
                  className="h-full w-full object-cover"
                  aspectClassName="h-full"
                />
              </div>
            </div>
          </div>

          {/* SEO Metadata & Highlight Stat Strip */}
          <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-xs text-slate-500 mb-1">Target Focus Keyword</p>
              <p className="font-display text-sm font-semibold text-slate-900">
                {service.targetKeyword}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">SEO Meta Title</p>
              <p className="text-sm text-slate-700">{service.metaTitle}</p>
            </div>
            {service.highlightStat && (
              <div>
                <p className="font-mono tabular-nums text-2xl font-bold text-blue-800">
                  {service.highlightStat.value}{' '}
                  <span className="font-display text-sm font-semibold text-slate-900 ml-1">
                    {service.highlightStat.label}
                  </span>
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{service.highlightStat.context}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Overview & Process Steps */}
      <section className="bg-[#FAFAFA] py-16 lg:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-medium tracking-wide text-blue-800">Practice Overview</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
                {service.introTitle}
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4">
              {service.introParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-base text-slate-600 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="pt-12 border-t border-slate-200">
            <div className="max-w-2xl space-y-2 mb-10">
              <p className="text-xs font-medium tracking-wide text-slate-500">Execution Roadmap</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                {service.processTitle}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.processSteps.map((step) => (
                <div
                  key={step.number}
                  className="bg-white rounded-lg border border-slate-200 p-6 space-y-3"
                >
                  <p className="font-mono tabular-nums text-xs font-semibold text-blue-800">
                    {step.number}.
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-950">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Pillars */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-xs font-medium tracking-wide text-blue-800">Core Deliverables</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
              {service.pillarsTitle}
            </h2>
            <p className="text-base text-slate-600">{service.pillarsSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-lg border border-slate-200 bg-[#FAFAFA] p-6 space-y-2.5"
              >
                <h3 className="font-display text-lg font-bold text-slate-900">{pillar.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>

          {/* Why Choose Us / Outcomes + Adjacent Testimonial */}
          <div className="mt-16 pt-14 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h3 className="font-display text-2xl font-bold tracking-tight text-slate-950">
                {service.benefitsTitle}
              </h3>
              <ul className="space-y-4">
                {service.benefits.map((benefit) => (
                  <li key={benefit.title} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-blue-800 shrink-0 mt-0.5" strokeWidth={2} />
                    <div>
                      <p className="font-display text-base font-semibold text-slate-900">
                        {benefit.title}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <blockquote className="rounded-lg border border-slate-200 bg-[#FAFAFA] p-6 sm:p-8 space-y-5">
                <p className="text-xs font-medium tracking-wide text-blue-800">
                  Client Outcome
                </p>
                <p className="text-base text-slate-800 leading-relaxed">
                  “{matchingTestimonial.quote}”
                </p>
                <footer className="pt-4 border-t border-slate-200">
                  <p className="font-display text-sm font-bold text-slate-950">
                    {matchingTestimonial.name}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {matchingTestimonial.role} <span aria-hidden="true">·</span>{' '}
                    {matchingTestimonial.service}
                  </p>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Service-Specific FAQs */}
      <section className="bg-[#FAFAFA] py-16 lg:py-20">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-8">
            <p className="text-xs font-medium tracking-wide text-blue-800">Service FAQs</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Questions About {service.title}
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 bg-white rounded-lg px-6">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base font-semibold text-slate-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-blue-800' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactSection
        defaultService={service.title}
        heading={`Ready to Grow With ${service.title}?`}
      />
    </div>
  );
}
