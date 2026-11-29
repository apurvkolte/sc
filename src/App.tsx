import { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesHubPage } from './pages/ServicesHubPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { SEO_SERVICES, CONTACT_INFO } from './data/seoData';

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('#')[0].split('?')[0].replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const matchedService = SEO_SERVICES.find((s) => s.slug === currentPath);

  // Update SEO document title, meta description, and JSON-LD schema dynamically per route
  useEffect(() => {
    let title = 'Sachin Londhe Consultant | No. 1 SEO Consultancy in Pune';
    let description =
      'Full-service SEO consultancy in Balewadi, Pune specializing in Technical SEO, Local SEO, SEO Audits, YouTube SEO, E-commerce SEO, Penalty Recovery, Content Writing, and Website Development.';

    if (matchedService) {
      title = matchedService.metaTitle;
      description = matchedService.metaDescription;
    } else if (currentPath === '/services') {
      title = 'SEO & Web Development Services in Pune | Sachin Londhe Consultant';
      description =
        'Explore dedicated SEO pages for Technical SEO, Local SEO, SEO Audits, YouTube SEO, E-commerce SEO, Penalty Recovery, WordPress & React Web Development, and Content Writing in Pune & PCMC.';
    } else if (currentPath === '/about') {
      title = 'About Us | Sachin Londhe Consultant — SEO Consultancy in Pune';
      description =
        'Learn about Sachin Londhe Consultant in Balewadi, Pune: transparency, results-driven SEO strategies, and client-centric growth.';
    } else if (currentPath === '/contact') {
      title = 'Contact Sachin Londhe Consultant | Book Free SEO Consultation in Pune';
      description =
        'Contact Sachin Londhe Consultant at Balewadi, Pune (+91 8856002747, sachinlondhe2747@gmail.com) for SEO services, audits, and website development.';
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);

    // Update or create structured JSON-LD script
    const scriptId = 'sachin-londhe-jsonld';
    let ldScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = scriptId;
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }

    const schemaData = matchedService
      ? {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: matchedService.title,
          description: matchedService.metaDescription,
          provider: {
            '@type': 'ProfessionalService',
            name: CONTACT_INFO.fullBrandName,
            telephone: CONTACT_INFO.phone,
            email: CONTACT_INFO.email,
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Laxmi Nivas, behind Rabindranath Tagore School Of Excellence, Ram Nagar, Balewadi',
              addressLocality: 'Pune',
              addressRegion: 'Maharashtra',
              postalCode: '411045',
              addressCountry: 'IN',
            },
          },
          areaServed: ['Pune', 'Pimpri-Chinchwad', 'Maharashtra', 'India'],
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'ProfessionalService',
          name: CONTACT_INFO.fullBrandName,
          description,
          telephone: CONTACT_INFO.phone,
          email: CONTACT_INFO.email,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Laxmi Nivas, behind Rabindranath Tagore School Of Excellence, Ram Nagar, Balewadi',
            addressLocality: 'Pune',
            addressRegion: 'Maharashtra',
            postalCode: '411045',
            addressCountry: 'IN',
          },
          areaServed: ['Pune', 'Pimpri-Chinchwad', 'Maharashtra', 'India'],
        };

    ldScript.textContent = JSON.stringify(schemaData);
  }, [currentPath, matchedService]);

  const navigate = useCallback((targetPath: string) => {
    if (targetPath === '/#testimonials') {
      if (normalizePath(window.location.pathname) !== '/') {
        window.history.pushState({}, '', '/');
        setCurrentPath('/');
        setTimeout(() => {
          document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    const normalized = normalizePath(targetPath);
    if (normalized !== currentPath) {
      window.history.pushState({}, '', normalized);
      setCurrentPath(normalized);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPath]);

  const handleRequestAudit = useCallback(() => {
    const formElement = document.getElementById('contact-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/contact');
    }
  }, [navigate]);

  const renderPage = () => {
    if (matchedService) {
      return (
        <ServiceDetailPage
          service={matchedService}
          onNavigate={navigate}
          onRequestAudit={handleRequestAudit}
        />
      );
    }

    switch (currentPath) {
      case '/services':
        return <ServicesHubPage onNavigate={navigate} />;
      case '/about':
        return <AboutPage onNavigate={navigate} onRequestAudit={handleRequestAudit} />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} onRequestAudit={handleRequestAudit} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-slate-900">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onRequestAudit={handleRequestAudit}
      />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
