import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {ApplianceKey, Language} from '../data/content';
import {BrandItem, MAJOR_BRANDS} from '../data/brands';

interface BrandsSectionProps {
  lang: Language;
  onBookBrand: (brandName: string, appliance?: ApplianceKey) => void;
  onOpenServicePage: (key: ApplianceKey) => void;
}

const FILTER_OPTIONS: Array<{
  key: 'all' | ApplianceKey;
  en: string;
  hi: string;
}> = [
  {key: 'all', en: 'All Brands', hi: 'सभी ब्रांड'},
  {key: 'ac', en: 'AC', hi: 'एसी'},
  {key: 'refrigerator', en: 'Fridge', hi: 'फ्रिज'},
  {key: 'washing-machine', en: 'Washing Machine', hi: 'वॉशिंग मशीन'},
  {key: 'led-tv', en: 'LED TV', hi: 'एलईडी टीवी'},
  {key: 'geyser', en: 'Geyser', hi: 'गीजर'},
  {key: 'microwave', en: 'Microwave', hi: 'माइक्रोवेव'},
];

export function BrandsSection({
  lang,
  onBookBrand,
  onOpenServicePage,
}: BrandsSectionProps) {
  const [filter, setFilter] = useState<'all' | ApplianceKey>('all');
  const [selectedBrandId, setSelectedBrandId] = useState<string>('lg');

  const visibleBrands =
    filter === 'all'
      ? MAJOR_BRANDS
      : MAJOR_BRANDS.filter((b) => b.appliances.includes(filter));

  const activeBrand: BrandItem =
    visibleBrands.find((b) => b.id === selectedBrandId) || visibleBrands[0];

  return (
    <section id="brands" className="py-16 sm:py-24 bg-[#EAF4FF] border-y border-[#CFE0F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB] mb-2">
              {lang === 'hi' ? 'प्रमुख ब्रांड्स' : 'Brands We Service'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2F59] leading-tight">
              {lang === 'hi'
                ? 'पटना में सभी प्रमुख होम अप्लायंस ब्रांड्स की रिपेयर'
                : 'Repair support for 12 major appliance brands in Patna'}
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed">
              {lang === 'hi'
                ? 'किसी भी ब्रांड पर टैप करें और पटना में उपलब्ध सेवाओं की जानकारी देखकर सीधे बुकिंग करें।'
                : 'Select any brand to view its Patna repair coverage and pre-fill your WhatsApp booking request.'}
            </p>
          </div>

          {/* Interactive Appliance Filter Tabs */}
          <div
            role="tablist"
            aria-label={lang === 'hi' ? 'उपकरण के अनुसार ब्रांड छांटें' : 'Filter brands by appliance'}
            className="flex flex-wrap gap-1.5 bg-white border border-[#CFE0F5] p-1 rounded-xl w-fit"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(opt.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-600 hover:text-[#0B2F59] hover:bg-[#EAF4FF]'
                  }`}
                >
                  {lang === 'hi' ? opt.hi : opt.en}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Brand Wordmark Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 gap-3.5">
            {visibleBrands.map((brand) => {
              const isSelected = activeBrand.id === brand.id;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => setSelectedBrandId(brand.id)}
                  aria-pressed={isSelected}
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 ${
                    isSelected
                      ? 'bg-white border-[#2563EB] ring-1 ring-[#2563EB] shadow-xs'
                      : 'bg-white border-[#CFE0F5] hover:border-[#9eb9dc]'
                  }`}
                >
                  <span
                    className={`block text-lg font-extrabold tracking-tight ${
                      isSelected ? 'text-[#2563EB]' : 'text-[#0B2F59]'
                    }`}
                  >
                    {brand.name}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500 leading-snug line-clamp-2">
                    {brand.tagline[lang]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Brand SEO Detail Panel */}
          <div className="lg:col-span-5">
            <div className="card-elevated border rounded-2xl p-6 sm:p-7">
              <p className="text-xs font-semibold text-[#2563EB]">
                {activeBrand.name} · {lang === 'hi' ? 'पटना, बिहार' : 'Patna, Bihar'}
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0B2F59]">
                {activeBrand.seoTitle[lang]}
              </h3>
              <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">
                {activeBrand.seoDescription[lang]}
              </p>

              <div className="mt-5 pt-5 border-t border-[#E2ECF8]">
                <p className="text-xs font-semibold text-[#0B2F59] mb-2.5">
                  {lang === 'hi'
                    ? 'प्रमुख रिपेयर सेवाएं'
                    : 'Key services covered in Patna'}
                </p>
                <ul className="space-y-1.5 text-sm text-slate-600">
                  {activeBrand.featuredServices[lang].map((line) => (
                    <li key={line} className="leading-snug">
                      <span className="text-[#2563EB] mr-1.5" aria-hidden="true">
                        ·
                      </span>
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onBookBrand(
                      activeBrand.name,
                      filter !== 'all' ? filter : activeBrand.appliances[0],
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700"
                >
                  <span>
                    {lang === 'hi'
                      ? `${activeBrand.name} सर्विस बुक करें`
                      : `Book ${activeBrand.name} Repair`}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenServicePage(
                      filter !== 'all' ? filter : activeBrand.appliances[0],
                    )
                  }
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-[#C2D5EE] text-[#0B2F59] hover:bg-[#EAF4FF] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {lang === 'hi' ? 'विस्तृत जानकारी' : 'View Service Page'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Unboxed Disclaimer */}
        <p className="mt-6 text-xs text-slate-500">
          {lang === 'hi'
            ? 'सूचना: सभी ब्रांड नाम उनके संबंधित स्वामियों की पहचान के लिए केवल सर्विस जानकारी हेतु दर्शाए गए हैं। आदित्य सर्विस सेंटर एक स्वतंत्र होम अप्लायंस रिपेयर सेवा प्रदाता है।'
            : 'Note: All brand names are listed purely to describe appliances we service. Aditya Service Centre is an independent home appliance repair service provider in Patna.'}
        </p>
      </div>
    </section>
  );
}
