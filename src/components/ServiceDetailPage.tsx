import {useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';
import {
  ApplianceKey,
  BUSINESS_PHONE_TEL,
  Language,
  PATNA_LOCALITIES,
  SiteContent,
  buildWhatsAppLink,
} from '../data/content';
import {MAJOR_BRANDS} from '../data/brands';
import {SERVICE_PAGE_DETAILS} from '../data/servicePages';
import {ResilientImage} from './ApplianceMedia';
import {BookingForm} from './BookingForm';

interface ServiceDetailPageProps {
  applianceKey: ApplianceKey;
  lang: Language;
  content: SiteContent;
  prefilledArea: string;
  prefilledBrand: string;
  onNavigateHome: () => void;
  onOpenServicePage: (key: ApplianceKey) => void;
  onSelectBrand: (brandName: string) => void;
  onSelectArea: (area: string) => void;
  onApplianceChange?: (key: ApplianceKey | '') => void;
}

export function ServiceDetailPage({
  applianceKey,
  lang,
  content,
  prefilledArea,
  prefilledBrand,
  onNavigateHome,
  onOpenServicePage,
  onSelectBrand,
  onSelectArea,
  onApplianceChange,
}: ServiceDetailPageProps) {
  const detail = SERVICE_PAGE_DETAILS[applianceKey];
  const serviceSummary = content.servicesSection.items.find(
    (s) => s.key === applianceKey,
  )!;
  const matchingBrands = MAJOR_BRANDS.filter((b) =>
    b.appliances.includes(applianceKey),
  );
  const otherServices = content.servicesSection.items.filter(
    (s) => s.key !== applianceKey,
  );

  const [openFaq, setOpenFaq] = useState<number>(0);

  const whatsappUrl = buildWhatsAppLink(
    lang === 'hi'
      ? `नमस्ते आदित्य सर्विस सेंटर, मुझे पटना में ${serviceSummary.title} के लिए जानकारी चाहिए।`
      : `Hello Aditya Service Centre, I need ${serviceSummary.title} in Patna.`,
  );

  const scrollToPageBooking = () => {
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div className="flex-1 bg-[#EAF4FF]">
      {/* Breadcrumb & Hero */}
      <section className="bg-gradient-to-br from-[#D6E8FF] via-[#E5F2FF] to-[#EAF4FF] border-b border-[#CFE0F5] pt-6 pb-12 sm:pt-8 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-6"
          >
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1 hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === 'hi' ? 'होम' : 'Home'}</span>
            </button>
            <span aria-hidden="true">/</span>
            <span>{content.nav.services}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#0B2F59] font-semibold">
              {serviceSummary.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#2563EB] mb-2">
                {lang === 'hi'
                  ? `पटना, बिहार · ${serviceSummary.subtitle}`
                  : `Patna, Bihar · ${serviceSummary.subtitle}`}
              </p>
              <h1 className="text-[clamp(2rem,3.8vw,3rem)] font-extrabold tracking-tight text-[#0B2F59] leading-[1.14]">
                {detail.heroHeadline[lang]}
              </h1>
              <p className="mt-4 text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-xl">
                {detail.heroSubheadline[lang]}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <a
                  href={BUSINESS_PHONE_TEL}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <PhoneCall className="h-4.5 w-4.5" />
                  <span>{content.hero.callCta}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-[15px] font-semibold shadow-sm hover:shadow transition-all whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4.5 w-4.5" />
                  <span>{content.hero.whatsappCta}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[250px] sm:min-h-[320px] rounded-2xl overflow-hidden border border-[#CFE0F5] bg-[#DCEBFF]">
                <ResilientImage
                  src={serviceSummary.image || ''}
                  alt={serviceSummary.imageAlt || detail.heroHeadline[lang]}
                  fallbackLabel={serviceSummary.title}
                  priority
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Overview + Service Types + Checklist */}
      <section className="py-14 sm:py-20 bg-[#EAF4FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2F59]">
                {lang === 'hi'
                  ? `पटना में ${serviceSummary.title} की पूरी जानकारी`
                  : `About our ${serviceSummary.title} in Patna`}
              </h2>
              {detail.overviewParagraphs[lang].map((para, idx) => (
                <p
                  key={idx}
                  className="text-[15px] sm:text-base text-slate-600 leading-relaxed"
                >
                  {para}
                </p>
              ))}

              <div className="pt-4">
                <h3 className="text-base font-bold text-[#0B2F59] mb-3">
                  {lang === 'hi'
                    ? 'प्रमुख समस्याएं जिनकी मरम्मत होती है'
                    : 'Common faults handled'}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                  {serviceSummary.commonIssues.map((issue) => (
                    <li
                      key={issue}
                      className="flex items-start gap-2 bg-[#F3F8FF] border border-[#D5E4F7] rounded-xl px-3.5 py-2.5"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <span>{issue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="card-elevated border rounded-2xl p-6">
                <h3 className="text-base font-bold text-[#0B2F59] mb-4">
                  {lang === 'hi' ? 'सेवा के प्रकार' : 'Service categories'}
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {detail.serviceTypes[lang].map((item) => (
                    <li key={item} className="leading-snug">
                      <span className="text-[#2563EB] font-bold mr-2">·</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-elevated border rounded-2xl p-6">
                <h3 className="text-base font-bold text-[#0B2F59] mb-4">
                  {lang === 'hi' ? 'जांच प्रक्रिया' : 'Inspection checklist'}
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {detail.inspectionChecklist[lang].map((item) => (
                    <li key={item} className="leading-snug">
                      <span className="text-[#2563EB] font-bold mr-2">·</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Brands for this Appliance */}
      <section className="py-14 bg-[#EAF4FF] border-y border-[#CFE0F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2F59]">
              {lang === 'hi'
                ? `${serviceSummary.title} के लिए प्रमुख ब्रांड्स`
                : `Major brands serviced for ${serviceSummary.title}`}
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600">
              {lang === 'hi'
                ? 'किसी ब्रांड पर क्लिक करके बुकिंग फॉर्म में उसे चुनें।'
                : 'Select your brand below to pre-fill it in the WhatsApp booking form.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {matchingBrands.map((brand) => (
              <div
                key={brand.id}
                className="bg-white border border-[#CFE0F5] rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="text-lg font-extrabold text-[#0B2F59]">
                    {brand.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {brand.seoDescription[lang]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSelectBrand(brand.name);
                    scrollToPageBooking();
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer w-fit"
                >
                  <span>
                    {lang === 'hi'
                      ? `${brand.name} बुक करें`
                      : `Book ${brand.name} Service`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs + Local Areas */}
      <section className="py-14 sm:py-20 bg-[#EAF4FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* FAQ Accordion */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B2F59] mb-6">
              {lang === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न' : 'Frequently asked questions'}
            </h2>
            <div className="divide-y divide-[#CFE0F5] border-t border-b border-[#CFE0F5]">
              {detail.faqs[lang].map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-[15px] font-semibold text-[#0B2F59]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-500 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-[#2563EB]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Local Patna Coverage */}
          <div className="lg:col-span-5">
            <div className="card-elevated border rounded-2xl p-6">
              <h3 className="text-base font-bold text-[#0B2F59] mb-2">
                {lang === 'hi'
                  ? 'पटना में उपलब्ध क्षेत्र'
                  : 'Patna areas covered'}
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                {lang === 'hi'
                  ? 'अपना क्षेत्र चुनकर बुकिंग फॉर्म में पता भरें।'
                  : 'Tap any locality to pre-fill your address below.'}
              </p>
              <div className="flex flex-wrap gap-2">
                {PATNA_LOCALITIES.slice(0, 14).map((loc) => (
                  <button
                    key={loc.name}
                    type="button"
                    onClick={() => {
                      onSelectArea(lang === 'hi' ? loc.hiName : loc.name);
                      scrollToPageBooking();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-white border border-[#CFE0F5] hover:border-[#2563EB] hover:text-[#2563EB] text-xs font-medium text-[#0B2F59] transition-colors cursor-pointer"
                  >
                    {lang === 'hi' ? loc.hiName : loc.name}
                  </button>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-[#D5E4F7]">
                <p className="text-xs text-slate-500 leading-relaxed">
                  {detail.seoKeywordsList.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-filled Booking Form */}
      <BookingForm
        lang={lang}
        content={content}
        selectedAppliance={applianceKey}
        prefilledArea={prefilledArea}
        prefilledBrand={prefilledBrand}
        onApplianceChange={(key) => onApplianceChange?.(key)}
      />

      {/* Other Services Switcher */}
      <section className="py-14 bg-[#EAF4FF] border-t border-[#CFE0F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B2F59]">
              {lang === 'hi' ? 'अन्य रिपेयर सेवाएं' : 'Explore other repair services'}
            </h2>
            <button
              type="button"
              onClick={onNavigateHome}
              className="text-sm font-semibold text-[#2563EB] hover:underline cursor-pointer whitespace-nowrap"
            >
              {lang === 'hi' ? 'होम पेज देखें' : 'Back to Home'}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {otherServices.map((other) => (
              <button
                key={other.key}
                type="button"
                onClick={() => onOpenServicePage(other.key)}
                className="text-left p-4 rounded-xl border card-elevated hover:border-[#2563EB] transition-all cursor-pointer"
              >
                <p className="text-xs font-semibold text-[#2563EB] tabular-nums">
                  {other.index}.
                </p>
                <p className="mt-1 text-sm font-bold text-[#0B2F59]">
                  {other.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
