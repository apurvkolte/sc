import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { CONTACT_INFO } from '../data/seoData';
import { ContactSection } from '../components/ContactSection';

export function ContactPage() {
  return (
    <div>
      <section className="bg-white border-b border-slate-200 py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-medium tracking-wide text-blue-800">
              Contact Sachin Londhe Consultant
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 text-balance">
              Let’s Grow Your Rankings, Traffic & Leads
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Ready to grow your business online? Reach out directly by phone, email, or visit our Balewadi office in Pune for an honest, ethical consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="rounded-lg border border-slate-200 bg-[#FAFAFA] p-6 space-y-2 hover:border-blue-800/50 transition-colors"
            >
              <Mail className="h-5 w-5 text-blue-800" strokeWidth={1.75} />
              <p className="text-xs text-slate-500 pt-1">Email</p>
              <p className="font-display text-sm font-semibold text-slate-900 break-all">
                {CONTACT_INFO.email}
              </p>
            </a>

            <a
              href={CONTACT_INFO.phoneHref}
              className="rounded-lg border border-slate-200 bg-[#FAFAFA] p-6 space-y-2 hover:border-blue-800/50 transition-colors"
            >
              <Phone className="h-5 w-5 text-blue-800" strokeWidth={1.75} />
              <p className="text-xs text-slate-500 pt-1">Phone</p>
              <p className="font-mono tabular-nums text-sm font-semibold text-slate-900">
                {CONTACT_INFO.phone}
              </p>
            </a>

            <div className="rounded-lg border border-slate-200 bg-[#FAFAFA] p-6 space-y-2">
              <MapPin className="h-5 w-5 text-blue-800" strokeWidth={1.75} />
              <p className="text-xs text-slate-500 pt-1">Pune Office</p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {CONTACT_INFO.address}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-[#FAFAFA] p-6 space-y-2">
              <Clock className="h-5 w-5 text-blue-800" strokeWidth={1.75} />
              <p className="text-xs text-slate-500 pt-1">Consultancy Hours</p>
              <p className="font-mono tabular-nums text-sm text-slate-800">
                {CONTACT_INFO.hours}
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactSection heading="Start Your SEO Consultation" />
    </div>
  );
}
