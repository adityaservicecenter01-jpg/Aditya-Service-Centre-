import {MapPin, MessageCircle, PhoneCall} from 'lucide-react';
import {
  ApplianceKey,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  BUSINESS_WHATSAPP_NUMBER,
  SiteContent,
  buildWhatsAppLink,
} from '../data/content';
import {BrandMark} from './Header';

import {SERVICE_PAGE_SLUGS} from '../data/servicePages';

interface FooterProps {
  lang: 'en' | 'hi';
  content: SiteContent;
  onNavigateHome: (sectionId?: string) => void;
  onOpenServicePage: (key: ApplianceKey) => void;
}

export function Footer({
  lang,
  content,
  onNavigateHome,
  onOpenServicePage,
}: FooterProps) {
  const f = content.footer;
  const whatsappUrl = buildWhatsAppLink(content.hero.whatsappDefaultMsg);

  const quickLinks = [
    {id: 'services', label: content.nav.services},
    {id: 'technician', label: lang === 'hi' ? 'टेक्नीशियन' : 'Technician'},
    {id: 'brands', label: lang === 'hi' ? 'ब्रांड्स' : 'Brands'},
    {id: 'service-area', label: content.nav.serviceArea},
    {id: 'enquiry', label: lang === 'hi' ? 'पूछताछ' : 'Enquiry'},
    {id: 'book', label: content.nav.book},
  ];

  return (
    <footer className="bg-[#0B2F59] text-slate-200 border-t border-[#174278]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-32 sm:pt-16 sm:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('top');
              }}
              className="inline-flex items-center gap-3.5 text-lg font-bold tracking-tight text-white whitespace-nowrap cursor-pointer"
            >
              <BrandMark dark size="footer" alt={`${content.brandName} logo`} />
              <span>{content.brandName}</span>
            </a>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed max-w-sm">
              {f.tagline}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-blue-200">
              <MapPin className="h-4 w-4 shrink-0" />
              <span>{f.areaLine}</span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">
              {f.quickLinksHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome(link.id);
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Dedicated Service Pages */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">
              {f.servicesHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {content.servicesSection.items.map((service) => (
                <li key={service.key}>
                  <a
                    href={`#/services/${SERVICE_PAGE_SLUGS[service.key]}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenServicePage(service.key);
                    }}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">
              {f.contactHeading}
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={BUSINESS_PHONE_TEL}
                className="flex items-center gap-2.5 text-slate-200 hover:text-white transition-colors tabular-nums"
              >
                <PhoneCall className="h-4 w-4 text-blue-300 shrink-0" />
                <span>{BUSINESS_PHONE}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-200 hover:text-white transition-colors tabular-nums"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>{BUSINESS_WHATSAPP_NUMBER}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>{f.copyright}</p>
          <p>{content.contactSection.locationValue}</p>
        </div>
      </div>
    </footer>
  );
}
