import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {ApplianceKey, Language, SiteContent} from '../data/content';

interface HeaderProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  content: SiteContent;
  isHome: boolean;
  onNavigateHome: (sectionId?: string) => void;
  onOpenServicePage: (key: ApplianceKey) => void;
}

export const BRAND_LOGO_URL =
  '/assets/aistudio/file_00000000cc28921186af659e6e942148_6e9501fc.png';

export function BrandMark({
  dark = false,
  size = 'header',
  alt = 'Aditya Service Centre logo',
}: {
  dark?: boolean;
  size?: 'header' | 'footer';
  alt?: string;
}) {
  const sizeClass =
    size === 'footer'
      ? 'w-16 h-16 sm:w-20 sm:h-20 p-1 rounded-xl bg-white shadow-sm'
      : 'w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 p-0.5 rounded-lg bg-white';

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 aspect-square ${sizeClass} ${
        dark ? 'ring-1 ring-white/20' : ''
      }`}
    >
      <img
        src={BRAND_LOGO_URL}
        width={1254}
        height={1254}
        alt={alt}
        loading={size === 'header' ? 'eager' : 'lazy'}
        decoding="async"
        className="w-full h-full object-contain"
      />
    </span>
  );
}

export function Header({
  lang,
  onLanguageChange,
  content,
  onNavigateHome,
  onOpenServicePage,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    {id: 'services', label: content.nav.services},
    {id: 'brands', label: lang === 'hi' ? 'ब्रांड्स' : 'Brands'},
    {id: 'service-area', label: content.nav.serviceArea},
    {id: 'book', label: content.nav.book},
    {id: 'contact', label: content.nav.contact},
  ];

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#CFE0F5]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Brand Logo & Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('top');
          }}
          className="inline-flex items-center gap-2 sm:gap-3 text-[14px] sm:text-[17px] font-bold tracking-tight text-[#0B2F59] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 rounded"
        >
          <BrandMark size="header" alt={`${content.brandName} logo`} />
          <span>{content.brandName}</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              className="relative py-1 hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#2563EB] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Mobile Menu Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center p-0.5 bg-[#f1f5fb] border border-[#CFE0F5] rounded-lg"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 ${
                lang === 'en'
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#0B2F59]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('hi')}
              aria-pressed={lang === 'hi'}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 ${
                lang === 'hi'
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#0B2F59]'
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg text-[#0B2F59] hover:bg-[#f1f5fb] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-[#CFE0F5] bg-white px-4 py-3 space-y-1 shadow-lg max-h-[80vh] overflow-y-auto"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              className="w-full text-left block px-3 py-2.5 text-[15px] font-medium text-[#0B2F59] hover:bg-[#f1f5fb] hover:text-[#2563EB] rounded-lg transition-colors cursor-pointer"
            >
              {item.label}
            </a>
          ))}

          <div className="pt-2 mt-2 border-t border-[#E2ECF8]">
            <p className="px-3 py-1.5 text-xs font-semibold text-slate-500">
              {lang === 'hi' ? 'विस्तृत सेवा पेज' : 'Service Pages'}
            </p>
            <div className="grid grid-cols-2 gap-1">
              {content.servicesSection.items.map((service) => (
                <button
                  key={service.key}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenServicePage(service.key);
                  }}
                  className="text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-[#f1f5fb] hover:text-[#2563EB] rounded-lg cursor-pointer"
                >
                  {service.title}
                </button>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
