import {useState} from 'react';
import {ArrowRight, ExternalLink, MapPin} from 'lucide-react';
import {Language} from '../data/content';

interface ZoneDef {
  id: string;
  label: Record<Language, string>;
  summary: Record<Language, string>;
  areas: Array<{name: string; hiName: string; mapQuery: string}>;
  cx: number;
  cy: number;
}

const PATNA_ZONES: ZoneDef[] = [
  {
    id: 'central',
    label: {en: 'Central Patna', hi: 'सेंट्रल पटना'},
    summary: {
      en: 'Doorstep technician coverage around Boring Road, Exhibition Road, Fraser Road, and nearby residential colonies.',
      hi: 'बोरिंग रोड, एग्जीबिशन रोड, फ्रेजर रोड और आसपास की कॉलोनियों में घर पर सर्विस।',
    },
    cx: 210,
    cy: 132,
    areas: [
      {name: 'Boring Road', hiName: 'बोरिंग रोड', mapQuery: 'Boring Road, Patna, Bihar'},
      {name: 'Fraser Road', hiName: 'फ्रेजर रोड', mapQuery: 'Fraser Road, Patna, Bihar'},
      {name: 'Exhibition Road', hiName: 'एग्जीबिशन रोड', mapQuery: 'Exhibition Road, Patna, Bihar'},
      {name: 'Patliputra Colony', hiName: 'पाटलिपुत्र कॉलोनी', mapQuery: 'Patliputra Colony, Patna, Bihar'},
      {name: 'Ashok Rajpath', hiName: 'अशोक राजपथ', mapQuery: 'Ashok Rajpath, Patna, Bihar'},
    ],
  },
  {
    id: 'west',
    label: {en: 'West Patna & Danapur', hi: 'पश्चिम पटना एवं दानापुर'},
    summary: {
      en: 'Full home-visit coverage across Bailey Road, Gola Road, Saguna More, Danapur, and Khagaul.',
      hi: 'बेली रोड, गोला रोड, सगुना मोड़, दानापुर और खगौल क्षेत्र में होम विज़िट सेवा।',
    },
    cx: 108,
    cy: 144,
    areas: [
      {name: 'Bailey Road', hiName: 'बेली रोड', mapQuery: 'Bailey Road, Patna, Bihar'},
      {name: 'Danapur', hiName: 'दानापुर', mapQuery: 'Danapur, Patna, Bihar'},
      {name: 'Gola Road', hiName: 'गोला रोड', mapQuery: 'Gola Road, Patna, Bihar'},
      {name: 'Saguna More', hiName: 'सगुना मोड़', mapQuery: 'Saguna More, Patna, Bihar'},
      {name: 'Khagaul', hiName: 'खगौल', mapQuery: 'Khagaul, Patna, Bihar'},
    ],
  },
  {
    id: 'east',
    label: {en: 'East Patna & Kankarbagh', hi: 'पूर्व पटना एवं कंकड़बाग'},
    summary: {
      en: 'Residential visits throughout Kankarbagh, Rajendra Nagar, Hanuman Nagar, and nearby neighborhoods.',
      hi: 'कंकड़बाग, राजेंद्र नगर, हनुमान नगर और आसपास के क्षेत्रों में त्वरित होम सर्विस।',
    },
    cx: 298,
    cy: 158,
    areas: [
      {name: 'Kankarbagh', hiName: 'कंकड़बाग', mapQuery: 'Kankarbagh, Patna, Bihar'},
      {name: 'Rajendra Nagar', hiName: 'राजेंद्र नगर', mapQuery: 'Rajendra Nagar, Patna, Bihar'},
      {name: 'Hanuman Nagar', hiName: 'हनुमान नगर', mapQuery: 'Hanuman Nagar, Patna, Bihar'},
      {name: 'Sampatchak', hiName: 'संपतचक', mapQuery: 'Sampatchak, Patna, Bihar'},
    ],
  },
  {
    id: 'south',
    label: {en: 'South & Phulwari', hi: 'दक्षिण एवं फुलवारी शरीफ'},
    summary: {
      en: 'Scheduled appliance repair coverage serving Anisabad, Phulwari Sharif, and surrounding areas.',
      hi: 'अनीसाबाद, फुलवारी शरीफ और निकटवर्ती क्षेत्रों में होम अप्लायंस रिपेयर सेवा।',
    },
    cx: 186,
    cy: 205,
    areas: [
      {name: 'Anisabad', hiName: 'अनीसाबाद', mapQuery: 'Anisabad, Patna, Bihar'},
      {name: 'Phulwari Sharif', hiName: 'फुलवारी शरीफ', mapQuery: 'Phulwari Sharif, Patna, Bihar'},
    ],
  },
  {
    id: 'north',
    label: {en: 'North & Nearby Towns', hi: 'उत्तर एवं आसपास के क्षेत्र'},
    summary: {
      en: 'Service availability extending across Digha, Kurji, Bihta, and Hajipur upon WhatsApp confirmation.',
      hi: 'दीघा, कुर्जी, बिहटा और हाजीपुर क्षेत्र में व्हाट्सएप पुष्टि के साथ सर्विस उपलब्ध।',
    },
    cx: 210,
    cy: 74,
    areas: [
      {name: 'Digha', hiName: 'दीघा', mapQuery: 'Digha, Patna, Bihar'},
      {name: 'Kurji', hiName: 'कुर्जी', mapQuery: 'Kurji, Patna, Bihar'},
      {name: 'Bihta', hiName: 'बिहटा', mapQuery: 'Bihta, Bihar'},
      {name: 'Hajipur', hiName: 'हाजीपुर', mapQuery: 'Hajipur, Bihar'},
    ],
  },
];

interface ServiceAreaMapProps {
  lang: Language;
  onSelectLocality: (localityName: string) => void;
}

export function ServiceAreaMap({lang, onSelectLocality}: ServiceAreaMapProps) {
  const [activeZoneId, setActiveZoneId] = useState<string>('central');
  const activeZone =
    PATNA_ZONES.find((z) => z.id === activeZoneId) || PATNA_ZONES[0];

  const buildGoogleMapsLink = (query: string) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Interactive Patna Coverage Schematic Map */}
      <div className="lg:col-span-6 card-elevated border rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base font-bold text-[#0B2F59]">
              {lang === 'hi'
                ? 'पटना सर्विस ज़ोन मैप'
                : 'Patna Service Zone Map'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {lang === 'hi'
                ? 'क्षेत्र देखने के लिए किसी ज़ोन पर क्लिक करें (कोई फर्जी दुकान पता नहीं)'
                : 'Select a zone to view localities (doorstep home service across Patna)'}
            </p>
          </div>
          <a
            href={buildGoogleMapsLink('Patna, Bihar, India')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
          >
            <span>{lang === 'hi' ? 'Google Maps में देखें' : 'Open Patna in Maps'}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Crisp Vector Schematic of Patna Zones & Ganga River */}
        <div className="relative bg-white border border-[#CFE0F5] rounded-xl overflow-hidden">
          <svg
            viewBox="0 0 420 260"
            className="w-full h-auto block"
            role="img"
            aria-label={
              lang === 'hi'
                ? 'पटना, बिहार सर्विस ज़ोन का इंटरएक्टिव नक्शा'
                : 'Interactive schematic map of Patna, Bihar service zones'
            }
          >
            {/* Subtle background grid */}
            <defs>
              <pattern id="patna-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                <path
                  d="M 28 0 L 0 0 0 28"
                  fill="none"
                  stroke="#eef3f9"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="420" height="260" fill="url(#patna-grid)" />

            {/* River Ganga stylized band along north bank */}
            <path
              d="M 0 68 C 75 56, 150 96, 225 84 C 295 72, 355 88, 420 74 L 420 104 C 355 118, 295 102, 225 114 C 150 126, 75 88, 0 98 Z"
              fill="#dbeafe"
              opacity="0.85"
            />
            <text
              x="315"
              y="91"
              fill="#1D4ED8"
              fontSize="10"
              fontWeight="600"
              opacity="0.8"
            >
              {lang === 'hi' ? 'गंगा नदी' : 'River Ganga'}
            </text>

            {/* Primary city arterial lines (schematic only) */}
            <path
              d="M 35 148 Q 160 132, 375 162"
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <path
              d="M 192 225 L 210 112"
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="2"
              strokeDasharray="5 4"
            />

            {/* Soft coverage zone halo around Patna */}
            <ellipse
              cx="206"
              cy="154"
              rx="145"
              ry="72"
              fill="#eff6ff"
              stroke="#93c5fd"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.55"
            />

            {/* Interactive Zone Nodes */}
            {PATNA_ZONES.map((zone) => {
              const isSelected = zone.id === activeZoneId;
              return (
                <g
                  key={zone.id}
                  onClick={() => setActiveZoneId(zone.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={zone.label[lang]}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveZoneId(zone.id);
                    }
                  }}
                >
                  {isSelected && (
                    <circle
                      cx={zone.cx}
                      cy={zone.cy}
                      r="22"
                      fill="#2563EB"
                      opacity="0.14"
                    />
                  )}
                  <circle
                    cx={zone.cx}
                    cy={zone.cy}
                    r={isSelected ? '11' : '8'}
                    fill={isSelected ? '#2563EB' : '#ffffff'}
                    stroke="#2563EB"
                    strokeWidth="2.2"
                  />
                  <circle
                    cx={zone.cx}
                    cy={zone.cy}
                    r="3"
                    fill={isSelected ? '#ffffff' : '#2563EB'}
                  />
                  <text
                    x={zone.cx}
                    y={zone.cy + (zone.id === 'north' ? -15 : 23)}
                    textAnchor="middle"
                    fill={isSelected ? '#0B2F59' : '#334155'}
                    fontSize="10.5"
                    fontWeight={isSelected ? '700' : '600'}
                  >
                    {zone.label[lang]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Zone Quick Buttons */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {PATNA_ZONES.map((zone) => {
            const active = zone.id === activeZoneId;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => setActiveZoneId(zone.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-white border border-[#CFE0F5] text-slate-700 hover:border-[#2563EB]'
                }`}
              >
                {zone.label[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Zone Localities & Actions */}
      <div className="lg:col-span-6 card-elevated border rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
            <MapPin className="h-3.5 w-3.5" />
            <span>{activeZone.label[lang]}</span>
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0B2F59]">
            {lang === 'hi'
              ? `${activeZone.label.hi} में होम सर्विस क्षेत्र`
              : `Doorstep coverage in ${activeZone.label.en}`}
          </h3>
          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
            {activeZone.summary[lang]}
          </p>

          <ul className="mt-6 divide-y divide-[#E2ECF8] border-t border-b border-[#E2ECF8]">
            {activeZone.areas.map((area) => {
              const displayName = lang === 'hi' ? area.hiName : area.name;
              return (
                <li
                  key={area.name}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <span className="text-[15px] font-semibold text-[#0B2F59]">
                    {displayName}
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    <a
                      href={buildGoogleMapsLink(area.mapQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#2563EB] transition-colors whitespace-nowrap"
                    >
                      <span>{lang === 'hi' ? 'मैप' : 'Maps'}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectLocality(displayName)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>{lang === 'hi' ? 'यहाँ बुक करें' : 'Book Here'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="mt-5 text-xs text-slate-500 leading-relaxed">
          {lang === 'hi'
            ? 'यह डोरस्टेप होम सर्विस है — हम कोई फर्जी दुकान पता नहीं दिखाते। हमारे टेक्नीशियन सीधे आपके पटना पते पर पहुंचते हैं।'
            : 'Doorstep home service — no walk-in shop address is listed. Technicians visit your residence directly across Patna, Bihar.'}
        </p>
      </div>
    </div>
  );
}
