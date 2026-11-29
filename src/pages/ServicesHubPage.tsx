import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SEO_SERVICES } from '../data/seoData';
import { ContactSection } from '../components/ContactSection';

interface ServicesHubPageProps {
  onNavigate: (path: string) => void;
}

type CategoryFilter = 'All' | 'Organic & Local SEO' | 'Audits & Recovery' | 'Web & Content';

const FILTERS: CategoryFilter[] = [
  'All',
  'Organic & Local SEO',
  'Audits & Recovery',
  'Web & Content',
];

export function ServicesHubPage({ onNavigate }: ServicesHubPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const filteredServices =
    selectedCategory === 'All'
      ? SEO_SERVICES
      : SEO_SERVICES.filter((service) => service.category === selectedCategory);

  return (
    <div>
      <section className="bg-white border-b border-slate-200 py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-wide text-blue-800">
              Dedicated SEO & Web Pages <span aria-hidden="true">·</span> Pune & PCMC
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 text-balance">
              Full-Service SEO, Audits, Recovery & Web Engineering Pages
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Explore our nine dedicated service pages tailored for businesses across Pune, Pimpri-Chinchwad (PCMC), and India. Each page outlines our exact process, deliverables, and outcomes.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter SEO and web services"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-lg border border-slate-200"
          >
            {FILTERS.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAFA] py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service, idx) => (
              <article
                key={service.slug}
                className="group flex flex-col justify-between bg-white rounded-lg border border-slate-200 p-6 sm:p-7 hover:border-blue-800/50 transition-colors duration-150"
              >
                <div className="space-y-3">
                  <p className="text-xs text-slate-500">
                    <span className="font-mono tabular-nums text-blue-800 font-medium">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>{' '}
                    <span aria-hidden="true">·</span> {service.category}
                  </p>
                  <h2 className="font-display text-xl font-bold text-slate-950">
                    {service.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.heroSubheadline}
                  </p>
                  <p className="font-mono text-xs text-slate-500 pt-1">
                    Route: {service.slug}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(service.slug)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:text-blue-950 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Open Dedicated SEO Page</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactSection heading="Not Sure Which SEO Service Fits Your Stage?" />
    </div>
  );
}
