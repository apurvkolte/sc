import { ArrowRight } from 'lucide-react';
import { MEDIA } from '../assets/media';
import { CORE_VALUES, CONTACT_INFO, TESTIMONIALS, HOME_STATS } from '../data/seoData';
import { ResilientImage } from '../components/ResilientImage';
import { ContactSection } from '../components/ContactSection';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  onRequestAudit: () => void;
}

export function AboutPage({ onNavigate, onRequestAudit }: AboutPageProps) {
  return (
    <div>
      <section className="bg-white border-b border-slate-200 py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-xs font-medium tracking-wide text-blue-800">
                About Us <span aria-hidden="true">·</span> {CONTACT_INFO.cityRegion}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 text-balance">
                Ethical, Results-Driven SEO Consultancy in Pune
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                At Sachin Londhe Consultant, we believe that every business deserves to be found online. Based in Balewadi, Pune, we specialize in delivering result-driven SEO services, website development, content writing, and YouTube optimization that help businesses grow their digital presence and achieve long-term success.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                We understand that in today’s digital age, visibility is everything. Whether you are a startup, a local Pune or PCMC business, or an established enterprise, our goal is to create strategies that not only bring traffic and rankings but also generate quality leads and conversions.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onRequestAudit}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-800 rounded-md hover:bg-blue-900 transition-colors cursor-pointer"
                >
                  <span>Schedule a Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="px-4 py-3 text-sm font-semibold text-slate-700 hover:text-blue-800 transition-colors cursor-pointer"
                >
                  Explore Our Services
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[300px] overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={MEDIA.sachinStudio.src}
                  alt={MEDIA.sachinStudio.alt}
                  fallbackLabel={MEDIA.sachinStudio.label}
                  className="h-full w-full object-cover"
                  aspectClassName="h-full"
                />
              </div>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-8">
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

      <section className="bg-[#FAFAFA] py-16 lg:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-xs font-medium tracking-wide text-blue-800">Our Values</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950">
              Principles That Guide Every Client Engagement
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_VALUES.map((value) => (
              <div
                key={value.number}
                className="bg-white rounded-lg border border-slate-200 p-6 sm:p-8 space-y-3"
              >
                <p className="font-mono tabular-nums text-xs font-semibold text-blue-800">
                  {value.number}.
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900">{value.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 mb-8">
            Client Stories From Pune & Across India
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.slice(0, 3).map((item) => (
              <blockquote
                key={item.name}
                className="rounded-lg border border-slate-200 bg-[#FAFAFA] p-6 space-y-4 flex flex-col justify-between"
              >
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed">“{item.quote}”</p>
                <footer className="pt-3 border-t border-slate-200">
                  <p className="font-display text-sm font-bold text-slate-950">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    {item.role} · {item.service}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
