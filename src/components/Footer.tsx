import { CONTACT_INFO, SEO_SERVICES } from '../data/seoData';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const organicAndLocal = SEO_SERVICES.filter((s) => s.category === 'Organic & Local SEO');
  const auditsAndWeb = SEO_SERVICES.filter((s) => s.category !== 'Organic & Local SEO');

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="font-display text-xl font-bold tracking-tight text-slate-900 cursor-pointer"
            >
              Sachin Londhe Consultant
            </button>
            <p className="text-sm leading-relaxed text-slate-600 max-w-sm">
              Full-service SEO consultancy in Pune specializing in organic search, Local SEO, manual audits, YouTube optimization, penalty recovery, content writing, and web engineering.
            </p>
            <div className="text-xs text-slate-500 space-y-1 pt-1">
              <p>{CONTACT_INFO.address}</p>
              <p className="pt-1">
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-slate-700 hover:text-blue-800 underline-offset-2 hover:underline">
                  {CONTACT_INFO.email}
                </a>
                <span aria-hidden="true" className="mx-2">·</span>
                <a href={CONTACT_INFO.phoneHref} className="font-mono tabular-nums text-slate-700 hover:text-blue-800 underline-offset-2 hover:underline">
                  {CONTACT_INFO.phone}
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: SEO Pages */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-semibold text-slate-900">
              Search & Growth Pages
            </h4>
            <ul className="space-y-2.5 text-sm">
              {organicAndLocal.map((service) => (
                <li key={service.slug}>
                  <button
                    type="button"
                    onClick={() => onNavigate(service.slug)}
                    className="text-left text-slate-600 hover:text-blue-800 transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Audits, Recovery & Web Pages */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-semibold text-slate-900">
              Audits, Web & Content
            </h4>
            <ul className="space-y-2.5 text-sm">
              {auditsAndWeb.map((service) => (
                <li key={service.slug}>
                  <button
                    type="button"
                    onClick={() => onNavigate(service.slug)}
                    className="text-left text-slate-600 hover:text-blue-800 transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Practice */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display text-sm font-semibold text-slate-900">
              Consultancy
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="text-slate-600 hover:text-blue-800 transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="text-slate-600 hover:text-blue-800 transition-colors cursor-pointer"
                >
                  All SEO Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="text-slate-600 hover:text-blue-800 transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="text-slate-600 hover:text-blue-800 transition-colors cursor-pointer"
                >
                  Contact & Audit
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {CONTACT_INFO.fullBrandName}. All rights reserved.
          </p>
          <p>
            Balewadi, Pune · Serving Pune, PCMC & Global Search Clients
          </p>
        </div>
      </div>
    </footer>
  );
}
