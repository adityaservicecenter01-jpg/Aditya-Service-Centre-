import {useEffect, useState} from 'react';
import {ArrowRight, MapPin, MessageCircle, PhoneCall} from 'lucide-react';
import {
  ApplianceKey,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  BUSINESS_WHATSAPP_NUMBER,
  CONTENT,
  HERO_IMAGE,
  Language,
  SEO_KEYWORDS,
  TOOLS_IMAGE,
  buildWhatsAppLink,
} from './data/content';
import {
  SERVICE_PAGE_DETAILS,
  SERVICE_PAGE_SLUGS,
  SLUG_TO_APPLIANCE,
} from './data/servicePages';
import {ResilientImage} from './components/ApplianceMedia';
import {Header} from './components/Header';
import {TechnicianSection} from './components/TechnicianSection';
import {BrandsSection} from './components/BrandsSection';
import {ServiceAreaMap} from './components/ServiceAreaMap';
import {BookingForm} from './components/BookingForm';
import {EnquirySection} from './components/EnquirySection';
import {ServiceDetailPage} from './components/ServiceDetailPage';
import {Footer} from './components/Footer';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';

type ParsedRoute =
  | {type: 'service'; key: ApplianceKey}
  | {type: 'section'; id: string}
  | {type: 'home'};

const KNOWN_SECTIONS = new Set([
  'top',
  'services',
  'technician',
  'brands',
  'why-us',
  'service-area',
  'book',
  'enquiry',
  'contact',
]);

function parseHash(rawHash: string): ParsedRoute {
  const cleaned = (rawHash || '')
    .replace(/^#/, '')
    .split('?')[0]
    .replace(/\/+$/, '');

  if (!cleaned || cleaned === '/') {
    return {type: 'home'};
  }

  // Match #/services/<slug> or #services/<slug>
  const serviceMatch = cleaned.match(/^\/?services\/([a-z0-9-]+)$/i);
  if (serviceMatch) {
    const slug = serviceMatch[1].toLowerCase();
    const key = SLUG_TO_APPLIANCE[slug];
    if (key) {
      return {type: 'service', key};
    }
    return {type: 'home'};
  }

  // Match direct slug like #ac-repair-patna
  const bareSlug = cleaned.replace(/^\/+/, '').toLowerCase();
  if (SLUG_TO_APPLIANCE[bareSlug]) {
    return {type: 'service', key: SLUG_TO_APPLIANCE[bareSlug]};
  }

  // Match section anchors like #book, #/book, #services, #contact, etc.
  if (KNOWN_SECTIONS.has(bareSlug)) {
    return {type: 'section', id: bareSlug};
  }

  // Safe fallback to home for any unrecognized hash
  return {type: 'home'};
}

function safeUpdateHash(hashValue: string) {
  try {
    const normalized = hashValue.startsWith('#') ? hashValue : `#${hashValue}`;
    if (window.location.hash !== normalized) {
      window.history.replaceState(null, '', normalized);
    }
  } catch {
    // Ignore history restrictions in sandboxed environments
  }
}

function smoothScrollToId(targetId: string) {
  if (targetId === 'top') {
    window.scrollTo({top: 0, behavior: 'smooth'});
    return;
  }
  const attemptScroll = (retriesLeft: number) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    } else if (retriesLeft > 0) {
      requestAnimationFrame(() => attemptScroll(retriesLeft - 1));
    }
  };
  requestAnimationFrame(() => attemptScroll(8));
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeServicePage, setActiveServicePage] = useState<ApplianceKey | null>(
    () => {
      if (typeof window === 'undefined') return null;
      const route = parseHash(window.location.hash);
      return route.type === 'service' ? route.key : null;
    },
  );
  const [selectedAppliance, setSelectedAppliance] = useState<ApplianceKey | ''>('');
  const [prefilledArea, setPrefilledArea] = useState<string>('');
  const [prefilledBrand, setPrefilledBrand] = useState<string>('');

  const content = CONTENT[lang];

  // Handle initial anchor on direct load (e.g. opening #book directly) & browser back/forward
  useEffect(() => {
    const initialRoute = parseHash(window.location.hash);
    if (initialRoute.type === 'section') {
      smoothScrollToId(initialRoute.id);
    }

    const onHashChange = () => {
      const route = parseHash(window.location.hash);
      if (route.type === 'service') {
        setActiveServicePage(route.key);
        setSelectedAppliance(route.key);
        window.scrollTo({top: 0, behavior: 'smooth'});
      } else if (route.type === 'section') {
        if (route.id === 'book' && document.getElementById('book')) {
          smoothScrollToId('book');
        } else {
          setActiveServicePage(null);
          smoothScrollToId(route.id);
        }
      } else {
        setActiveServicePage(null);
        window.scrollTo({top: 0, behavior: 'smooth'});
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Dynamically update <html lang>, <title>, meta description, og tags, and canonical URL
  useEffect(() => {
    document.documentElement.lang = lang;

    const pageDetail = activeServicePage
      ? SERVICE_PAGE_DETAILS[activeServicePage]
      : null;

    const title = pageDetail
      ? pageDetail.metaTitle[lang]
      : content.metaTitle;
    const description = pageDetail
      ? pageDetail.metaDescription[lang]
      : lang === 'hi'
        ? 'पटना, बिहार में एसी, फ्रिज, वॉशिंग मशीन, एलईडी टीवी, गीजर और माइक्रोवेव रिपेयर। LG, Samsung, Whirlpool, IFB, Bosch, Voltas, Daikin व सभी प्रमुख ब्रांड्स। कॉल: 8114543446।'
        : 'Home appliance repair in Patna, Bihar for LG, Samsung, Whirlpool, IFB, Bosch, Haier, Godrej, Panasonic, Voltas, Daikin, Lloyd & Blue Star. Call 8114543446.';

    document.title = title;

    const setMeta = (selector: string, attrName: string, attrVal: string, val: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.content = val;
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);

    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    const currentUrl = pageDetail
      ? `${baseUrl}#/services/${pageDetail.slug}`
      : baseUrl;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;
    setMeta('meta[property="og:url"]', 'property', 'og:url', currentUrl);
  }, [lang, activeServicePage, content.metaTitle]);

  const navigateToServicePage = (key: ApplianceKey) => {
    const slug = SERVICE_PAGE_SLUGS[key];
    setActiveServicePage(key);
    setSelectedAppliance(key);
    safeUpdateHash(`/services/${slug}`);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const navigateHome = (sectionId?: string) => {
    const targetId = sectionId || 'top';

    // If user clicks Book Service while already on a service detail page, scroll straight to its #book section
    if (activeServicePage !== null && targetId === 'book' && document.getElementById('book')) {
      smoothScrollToId('book');
      return;
    }

    const wasOnSubpage = activeServicePage !== null;
    if (wasOnSubpage) {
      setActiveServicePage(null);
    }

    if (targetId === 'top') {
      safeUpdateHash('#top');
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }

    safeUpdateHash(`#${targetId}`);
    smoothScrollToId(targetId);
  };

  const scrollToBooking = (
    appliance?: ApplianceKey,
    area?: string,
    brand?: string,
  ) => {
    if (appliance) setSelectedAppliance(appliance);
    if (area) setPrefilledArea(area);
    if (brand) setPrefilledBrand(brand);

    if (document.getElementById('book')) {
      safeUpdateHash('#book');
      smoothScrollToId('book');
    } else {
      navigateHome('book');
    }
  };

  const featuredServices = content.servicesSection.items.slice(0, 4);
  const specialistServices = content.servicesSection.items.slice(4);
  const whatsappUrl = buildWhatsAppLink(content.hero.whatsappDefaultMsg);

  return (
    <div id="top" className="min-h-screen bg-[#EAF4FF] text-[#0B2F59] flex flex-col">
      <Header
        lang={lang}
        onLanguageChange={setLang}
        content={content}
        isHome={activeServicePage === null}
        onNavigateHome={navigateHome}
        onOpenServicePage={navigateToServicePage}
      />

      {activeServicePage ? (
        <main className="flex-1 flex flex-col">
          <ServiceDetailPage
            applianceKey={activeServicePage}
            lang={lang}
            content={content}
            prefilledArea={prefilledArea}
            prefilledBrand={prefilledBrand}
            onNavigateHome={() => navigateHome('top')}
            onOpenServicePage={navigateToServicePage}
            onSelectBrand={(brandName) => setPrefilledBrand(brandName)}
            onSelectArea={(area) => setPrefilledArea(area)}
            onApplianceChange={setSelectedAppliance}
          />
        </main>
      ) : (
        <main className="flex-1">
          {/* 1. HERO SECTION */}
          <section className="relative bg-gradient-to-br from-[#D6E8FF] via-[#E5F2FF] to-[#EAF4FF] border-b border-[#CFE0F5]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-18">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                {/* Left Copy Column */}
                <div className="lg:col-span-6 flex flex-col justify-center animate-fade-up">
                  <p className="text-sm font-semibold text-[#2563EB] mb-3">
                    {content.hero.kicker}
                  </p>

                  <h1 className="text-[clamp(2.15rem,4.2vw,3.5rem)] font-extrabold tracking-tight text-[#0B2F59] leading-[1.12]">
                    {content.hero.headline}
                  </h1>

                  <p className="mt-5 text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-xl">
                    {content.hero.subheadline}
                  </p>

                  <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
                    <a
                      href={BUSINESS_PHONE_TEL}
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      <PhoneCall className="h-4.5 w-4.5 shrink-0" />
                      <span>{content.hero.callCta}</span>
                    </a>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-[15px] font-semibold shadow-sm hover:shadow transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
                    >
                      <MessageCircle className="h-4.5 w-4.5 shrink-0" />
                      <span>{content.hero.whatsappCta}</span>
                    </a>
                  </div>

                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => scrollToBooking()}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors group cursor-pointer"
                    >
                      <span>{content.hero.bookLink}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>

                {/* Right Image Column */}
                <div className="lg:col-span-6 animate-fade-up animate-delay-100">
                  <div className="relative h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[410px] rounded-2xl overflow-hidden border-2 border-white bg-[#DCEBFF] shadow-[0_12px_36px_rgba(11,47,89,0.12)]">
                    <ResilientImage
                      src={HERO_IMAGE}
                      alt={content.hero.imageAlt}
                      fallbackLabel={content.brandName}
                      priority
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* 4-column unboxed service highlights strip */}
              <div className="mt-12 pt-8 border-t border-[#CFE0F5] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5 animate-fade-up animate-delay-200">
                {content.hero.highlights.map((item) => (
                  <div key={item.label}>
                    <p className="text-xs font-medium text-slate-500">{item.label}</p>
                    <p className="mt-1 text-[15px] font-semibold text-[#0B2F59]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 2. MEET OUR EXPERT TECHNICIAN */}
          <TechnicianSection lang={lang} />

          {/* 3. OUR SERVICES (Links to 6 separate detailed service pages) */}
          <section id="services" className="py-16 sm:py-24 bg-[#EAF4FF]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#2563EB] mb-2">
                  {content.servicesSection.kicker}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2F59] leading-tight">
                  {content.servicesSection.title}
                </h2>
                <p className="mt-3.5 text-[15px] sm:text-base text-slate-600 leading-relaxed">
                  {content.servicesSection.subtitle}
                </p>
              </div>

              {/* Featured 2x2 Photographic Service Grid */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                {featuredServices.map((service) => (
                  <article
                    key={service.key}
                    id={`service-${service.key}`}
                    className="flex flex-col card-elevated border rounded-2xl overflow-hidden hover:border-[#93B9E6] transition-all"
                  >
                    <div
                      onClick={() => navigateToServicePage(service.key)}
                      className="aspect-[16/10] w-full overflow-hidden bg-[#DCEBFF] border-b border-[#D5E4F7] cursor-pointer"
                    >
                      <ResilientImage
                        src={service.image || ''}
                        alt={service.imageAlt || service.title}
                        fallbackLabel={service.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-6 sm:p-7 flex flex-col flex-1">
                      <p className="text-xs font-medium text-slate-500">
                        <span className="tabular-nums font-semibold text-[#2563EB]">
                          {service.index}.
                        </span>{' '}
                        {service.subtitle}
                      </p>

                      <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0B2F59]">
                        <button
                          type="button"
                          onClick={() => navigateToServicePage(service.key)}
                          className="text-left hover:text-[#2563EB] transition-colors cursor-pointer"
                        >
                          {service.title}
                        </button>
                      </h3>

                      <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">
                        {service.description}
                      </p>

                      <div className="mt-5 pt-5 border-t border-[#E2ECF8]">
                        <p className="text-xs font-semibold text-[#0B2F59] mb-2.5">
                          {content.servicesSection.issuesHeading}
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-slate-600">
                          {service.commonIssues.map((issue) => (
                            <li key={issue} className="leading-snug">
                              <span className="text-[#2563EB] mr-1.5" aria-hidden="true">
                                ·
                              </span>
                              {issue}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#E2ECF8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 flex-1">
                        <button
                          type="button"
                          onClick={() => navigateToServicePage(service.key)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2F59] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer w-fit"
                        >
                          <span>
                            {lang === 'hi' ? 'पूरी जानकारी देखें' : 'View Service Details'}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => scrollToBooking(service.key)}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#E8F1FF] hover:bg-[#2563EB] text-[#2563EB] hover:text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700"
                        >
                          <span>{service.ctaLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Specialist Duo: Geyser Repair & Microwave Oven Repair */}
              <div className="mt-14 pt-12 border-t border-[#D5E4F7]">
                <div className="max-w-xl mb-8">
                  <h3 className="text-2xl font-bold tracking-tight text-[#0B2F59]">
                    {content.servicesSection.specialistTitle}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-slate-600">
                    {content.servicesSection.specialistSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {specialistServices.map((service) => (
                    <article
                      key={service.key}
                      id={`service-${service.key}`}
                      className="flex flex-col card-elevated border rounded-2xl overflow-hidden hover:border-[#93B9E6] transition-all"
                    >
                      <div
                        onClick={() => navigateToServicePage(service.key)}
                        className="aspect-[16/10] w-full overflow-hidden bg-[#DCEBFF] border-b border-[#D5E4F7] cursor-pointer"
                      >
                        <ResilientImage
                          src={service.image || ''}
                          alt={service.imageAlt || service.title}
                          fallbackLabel={service.title}
                          className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </div>

                      <div className="p-6 sm:p-7 flex flex-col flex-1">
                        <p className="text-xs font-medium text-slate-500">
                          <span className="tabular-nums font-semibold text-[#2563EB]">
                            {service.index}.
                          </span>{' '}
                          {service.subtitle}
                        </p>

                        <h4 className="mt-2 text-2xl font-bold tracking-tight text-[#0B2F59]">
                          <button
                            type="button"
                            onClick={() => navigateToServicePage(service.key)}
                            className="text-left hover:text-[#2563EB] transition-colors cursor-pointer"
                          >
                            {service.title}
                          </button>
                        </h4>

                        <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">
                          {service.description}
                        </p>

                        <div className="mt-5 pt-5 border-t border-[#E2ECF8]">
                          <p className="text-xs font-semibold text-[#0B2F59] mb-2.5">
                            {content.servicesSection.issuesHeading}
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-slate-600">
                            {service.commonIssues.map((issue) => (
                              <li key={issue} className="leading-snug">
                                <span className="text-[#2563EB] mr-1.5" aria-hidden="true">
                                  ·
                                </span>
                                {issue}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-5 pt-4 border-t border-[#E2ECF8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 flex-1">
                          <button
                            type="button"
                            onClick={() => navigateToServicePage(service.key)}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2F59] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer w-fit"
                          >
                            <span>
                              {lang === 'hi' ? 'पूरी जानकारी देखें' : 'View Service Details'}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => scrollToBooking(service.key)}
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#E8F1FF] hover:bg-[#2563EB] text-[#2563EB] hover:text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700"
                          >
                            <span>{service.ctaLabel}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 4. ALL 12 MAJOR APPLIANCE BRANDS */}
          <BrandsSection
            lang={lang}
            onBookBrand={(brandName, appliance) =>
              scrollToBooking(appliance, undefined, brandName)
            }
            onOpenServicePage={navigateToServicePage}
          />

          {/* 5. WHY CHOOSE US */}
          <section id="why-us" className="py-16 sm:py-24 bg-[#EAF4FF] border-b border-[#CFE0F5]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
                <div className="lg:col-span-5">
                  <div className="h-full min-h-[260px] lg:min-h-full rounded-2xl overflow-hidden border-2 border-white shadow-[0_8px_28px_rgba(11,47,89,0.09)] bg-white">
                    <ResilientImage
                      src={TOOLS_IMAGE}
                      alt={content.whyChooseSection.imageAlt}
                      fallbackLabel={content.whyChooseSection.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-center">
                  <p className="text-sm font-semibold text-[#2563EB] mb-2">
                    {content.whyChooseSection.kicker}
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2F59] leading-tight">
                    {content.whyChooseSection.title}
                  </h2>
                  <p className="mt-3.5 text-[15px] sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                    {content.whyChooseSection.subtitle}
                  </p>

                  <dl className="mt-8 divide-y divide-[#C8DAEF] border-t border-b border-[#C8DAEF]">
                    {content.whyChooseSection.items.map((item) => (
                      <div
                        key={item.index}
                        className="py-4.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                      >
                        <dt className="sm:col-span-5 flex items-baseline gap-3">
                          <span className="text-xs font-semibold text-[#2563EB] tabular-nums">
                            {item.index}.
                          </span>
                          <span className="text-base font-bold text-[#0B2F59]">
                            {item.title}
                          </span>
                        </dt>
                        <dd className="sm:col-span-7 text-sm text-slate-600 leading-relaxed">
                          {item.description}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </section>

          {/* 6. SERVICE AREA & INTERACTIVE PATNA ZONE MAP */}
          <section id="service-area" className="py-16 sm:py-24 bg-[#EAF4FF]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-10">
                <p className="text-sm font-semibold text-[#2563EB] mb-2">
                  {content.serviceAreaSection.kicker}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2F59] leading-tight">
                  {content.serviceAreaSection.title}
                </h2>
                <p className="mt-3.5 text-[15px] sm:text-base text-slate-600 leading-relaxed">
                  {content.serviceAreaSection.description}
                </p>
              </div>

              <ServiceAreaMap
                lang={lang}
                onSelectLocality={(localityName) =>
                  scrollToBooking(undefined, localityName)
                }
              />

              {/* Clean unboxed local SEO search directory */}
              <div className="mt-14 pt-10 border-t border-[#D5E4F7]">
                <h3 className="text-sm font-semibold text-[#0B2F59] mb-4">
                  {content.serviceAreaSection.popularSearchesHeading}
                </h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-600">
                  {SEO_KEYWORDS.map((kw, index) => (
                    <span key={kw.label} className="inline-flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => navigateToServicePage(kw.appliance)}
                        className="hover:text-[#2563EB] hover:underline underline-offset-4 transition-colors cursor-pointer text-left"
                      >
                        {kw.label}
                      </button>
                      {index < SEO_KEYWORDS.length - 1 && (
                        <span className="text-slate-300" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 7. BOOK A SERVICE (WhatsApp Form) */}
          <BookingForm
            lang={lang}
            content={content}
            selectedAppliance={selectedAppliance}
            prefilledArea={prefilledArea}
            prefilledBrand={prefilledBrand}
            onApplianceChange={setSelectedAppliance}
          />

          {/* 8. CUSTOMER ENQUIRY SECTION */}
          <EnquirySection lang={lang} />

          {/* 9. CONTACT US */}
          <section id="contact" className="py-16 sm:py-24 bg-[#EAF4FF] border-t border-[#CFE0F5]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#2563EB] mb-2">
                  {content.contactSection.kicker}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2F59]">
                  {content.contactSection.title}
                </h2>
                <p className="mt-3 text-[15px] sm:text-base text-slate-600">
                  {content.contactSection.subtitle}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                <a
                  href={BUSINESS_PHONE_TEL}
                  className="group flex flex-col justify-between p-6 sm:p-7 rounded-2xl border card-elevated hover:border-[#2563EB] transition-all"
                >
                  <div>
                    <PhoneCall className="h-6 w-6 text-[#2563EB]" strokeWidth={1.8} />
                    <p className="mt-4 text-xs font-medium text-slate-500">
                      {content.contactSection.phoneLabel}
                    </p>
                    <p className="mt-1 text-2xl font-bold text-[#0B2F59] tabular-nums tracking-tight">
                      {BUSINESS_PHONE}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] group-hover:translate-x-0.5 transition-transform">
                    {content.contactSection.phoneAction}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between p-6 sm:p-7 rounded-2xl border card-elevated hover:border-[#16A34A] transition-all"
                >
                  <div>
                    <MessageCircle
                      className="h-6 w-6 text-[#16A34A]"
                      strokeWidth={1.8}
                    />
                    <p className="mt-4 text-xs font-medium text-slate-500">
                      {content.contactSection.whatsappLabel}
                    </p>
                    <p className="mt-1 text-2xl font-bold text-[#0B2F59] tabular-nums tracking-tight">
                      {BUSINESS_WHATSAPP_NUMBER}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#16A34A] group-hover:translate-x-0.5 transition-transform">
                    {content.contactSection.whatsappAction}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </a>

                <div className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl border card-elevated">
                  <div>
                    <MapPin className="h-6 w-6 text-[#0B2F59]" strokeWidth={1.8} />
                    <p className="mt-4 text-xs font-medium text-slate-500">
                      {content.contactSection.locationLabel}
                    </p>
                    <p className="mt-1 text-2xl font-bold text-[#0B2F59] tracking-tight">
                      {content.contactSection.locationValue}
                    </p>
                  </div>
                  <p className="mt-5 text-sm text-slate-600">
                    {content.contactSection.locationSub}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      <Footer
        lang={lang}
        content={content}
        onNavigateHome={navigateHome}
        onOpenServicePage={navigateToServicePage}
      />

      <FloatingWhatsApp
        label={content.floatingWhatsApp}
        callLabel={lang === 'hi' ? 'कॉल करें' : 'Call Now'}
        message={content.hero.whatsappDefaultMsg}
      />
    </div>
  );
}
