import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { MEDIA } from '../assets/media';
import { ResilientImage } from '../components/ResilientImage';
import { ContactSection } from '../components/ContactSection';
import {
  SEO_SERVICES,
  HOME_STATS,
  CORE_VALUES,
  TESTIMONIALS,
  GENERAL_FAQS,
  SEO_PROCESS_STEPS,
  REVENUE_DRIVERS,
} from '../data/seoData';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onRequestAudit: () => void;
}

export function HomePage({ onNavigate, onRequestAudit }: HomePageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div>
      {/* 1. Hero Section — Asymmetric 2-Column Split */}
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-medium tracking-wide text-slate-500">
                Balewadi, Pune <span aria-hidden="true">·</span> No. 1 SEO Consultancy in Pune
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-slate-950 leading-[1.1] text-balance">
                Boost Rankings, Drive Traffic, Grow Your Business with Expert SEO in Pune.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Come join the number 1 SEO Consultancy in Pune. At Sachin Londhe Consultant, we combine technical SEO, Local SEO, manual audits, YouTube optimization, content writing, and high-speed web development to generate measurable organic leads.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onRequestAudit}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-800 rounded-md hover:bg-blue-900 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                >
                  <span>Get Free SEO Audit</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-slate-700 hover:text-blue-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore All SEO Pages
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={MEDIA.heroConsultancy.src}
                  alt={MEDIA.heroConsultancy.alt}
                  fallbackLabel={MEDIA.heroConsultancy.label}
                  className="h-full w-full object-cover"
                  aspectClassName="h-full"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Quantitative Proof Strip */}
          <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {HOME_STATS.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-slate-950">
                  {stat.value}
                </p>
                <p className="text-sm text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. About & Core Values Section */}
      <section className="bg-[#FAFAFA] py-20 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[300px] overflow-hidden rounded-lg border border-slate-200 bg-white">
                <ResilientImage
                  src={MEDIA.sachinStudio.src}
                  alt={MEDIA.sachinStudio.alt}
                  fallbackLabel={MEDIA.sachinStudio.label}
                  className="h-full w-full object-cover"
                  aspectClassName="h-full"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="text-xs font-medium tracking-wide text-blue-800">
                Want to Know More about Us?
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
                Every Business in Pune Deserves to Be Found Online
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                At Sachin Londhe Consultant, a full-service SEO consultancy in Pune, we specialize in SEO, content writing, web development, and YouTube Channel Optimization. Our aim is to help businesses of all sizes build a strong online presence, connect with more customers, and sustain long-term growth.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Whether you are a startup, a local Pune business, or an established enterprise, our goal is to craft ethical strategies that don’t stop at traffic—they generate qualified leads and conversions.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:text-blue-900 transition-colors cursor-pointer"
                >
                  <span>Read More About Our Practice</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Our Values — 3 Editorial Columns */}
          <div className="mt-16 pt-14 border-t border-slate-200">
            <div className="mb-8 space-y-2">
              <p className="text-xs font-medium tracking-wide text-slate-500">Our Values</p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Ethical Practices, Clear Reporting, Measurable Growth
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.number}
                  className="bg-white rounded-lg border border-slate-200 p-6 sm:p-7 space-y-3"
                >
                  <p className="font-mono tabular-nums text-xs font-medium text-blue-800">
                    {val.number}.
                  </p>
                  <h4 className="font-display text-xl font-bold text-slate-900">{val.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Bento Grid of All 9 Dedicated SEO & Web Pages */}
      <section className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-blue-800">
                Specialized SEO & Web Solutions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
                Dedicated SEO Pages Tailored to Your Growth Channel
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Filter All 9 Services</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Bento Grid: Dynamic col-span-2 + col-span-1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SEO_SERVICES.map((service, index) => {
              const isFeatured = index === 0 || index === 6;
              return (
                <article
                  key={service.slug}
                  className={`group flex flex-col justify-between rounded-lg border border-slate-200 bg-[#FAFAFA] p-6 sm:p-8 transition-colors duration-150 hover:border-blue-800/50 hover:bg-white ${
                    isFeatured ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500">
                      <span className="font-mono tabular-nums text-blue-800 font-medium">
                        {String(index + 1).padStart(2, '0')}.
                      </span>{' '}
                      <span aria-hidden="true">·</span> {service.category}{' '}
                      <span aria-hidden="true">·</span> {service.slug}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                      {service.homeSummary}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-200/80 flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-500 truncate">{service.targetKeyword}</span>
                    <button
                      type="button"
                      onClick={() => onNavigate(service.slug)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 group-hover:text-blue-950 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-800"
                    >
                      <span>View Solutions</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SEO Process & Revenue Outcomes */}
      <section className="bg-[#FAFAFA] py-20 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-20">
          {/* 4-Step SEO Workflow */}
          <div>
            <div className="max-w-2xl space-y-3 mb-10">
              <p className="text-xs font-medium tracking-wide text-blue-800">
                Our Process for SEO Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
                A Structured Four-Phase Approach From Audit to Page One
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SEO_PROCESS_STEPS.map((step) => (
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

          {/* How SEO Drives Revenue Growth */}
          <div className="pt-14 border-t border-slate-200">
            <div className="max-w-2xl space-y-3 mb-10">
              <p className="text-xs font-medium tracking-wide text-slate-500">
                Commercial Impact
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 text-balance">
                How SEO Drives Revenue Growth for Your Business
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
              {REVENUE_DRIVERS.map((driver, idx) => (
                <div key={driver.title} className="space-y-2 pb-6 border-b border-slate-200">
                  <p className="font-mono tabular-nums text-xs text-slate-400">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-900">{driver.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{driver.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Client Testimonials (Claim-to-Proof Adjacency) */}
      <section id="testimonials" className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-medium tracking-wide text-blue-800">
              Client Proof & Outcomes
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
              Trusted by Pune Business Owners, Creators & E-Commerce Brands
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <blockquote
                key={item.name}
                className={`flex flex-col justify-between rounded-lg border border-slate-200 bg-[#FAFAFA] p-6 sm:p-7 space-y-6 ${
                  idx === 0 ? 'lg:col-span-2 bg-white' : ''
                }`}
              >
                <p className="text-base text-slate-800 leading-relaxed">
                  “{item.quote}”
                </p>
                <footer className="pt-4 border-t border-slate-200 text-sm">
                  <p className="font-display font-bold text-slate-950">{item.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {item.role} <span aria-hidden="true">·</span> {item.location}{' '}
                    <span aria-hidden="true">·</span> {item.service}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Interactive FAQ Accordion */}
      <section className="bg-[#FAFAFA] py-20 lg:py-24">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <div className="space-y-3 mb-10">
            <p className="text-xs font-medium tracking-wide text-blue-800">
              Have a Question? We Are Here to Answer.
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200 bg-white rounded-lg px-6">
            {GENERAL_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-800"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-slate-900">
                      <span className="font-mono tabular-nums text-blue-800 mr-2">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-blue-800' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pl-8 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Lead Capture & Pune Office */}
      <ContactSection />
    </div>
  );
}
