import {MessageCircle, PhoneCall, UserCheck} from 'lucide-react';
import {useState} from 'react';
import {
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  Language,
  buildWhatsAppLink,
} from '../data/content';

/**
 * Place your real uploaded photograph at /public/owner-photo.jpg
 * so it displays directly with your actual face and appearance unchanged.
 */
export const OWNER_PHOTO_URL = '/owner-photo.jpg';

interface TechnicianSectionProps {
  lang: Language;
}

export function TechnicianSection({lang}: TechnicianSectionProps) {
  const [photoUnavailable, setPhotoUnavailable] = useState(false);

  const whatsappUrl = buildWhatsAppLink(
    lang === 'hi'
      ? 'नमस्ते आदित्य सर्विस सेंटर, मुझे होम अप्लायंस रिपेयर के लिए आपसे बात करनी है।'
      : 'Hello Aditya Service Centre, I would like to speak with you regarding home appliance repair in Patna.',
  );

  const highlights =
    lang === 'hi'
      ? [
          {
            label: 'सीधी बातचीत',
            text: 'पटना में होम अप्लायंस रिपेयर के लिए सीधे मालिक व टेक्नीशियन से संपर्क।',
          },
          {
            label: 'स्पष्ट जांच',
            text: 'रिपेयर से पहले समस्या की सही जांच और साफ जानकारी।',
          },
          {
            label: 'सभी प्रमुख उपकरण',
            text: 'एसी, फ्रिज, वॉशिंग मशीन, एलईडी टीवी, गीजर और माइक्रोवेव रिपेयर।',
          },
        ]
      : [
          {
            label: 'Direct Contact',
            text: 'Speak directly with the owner and technician for home visits in Patna.',
          },
          {
            label: 'Clear Diagnosis',
            text: 'Fault inspection explained plainly before repair work begins.',
          },
          {
            label: 'Multi-Appliance Support',
            text: 'AC, refrigerator, washing machine, LED TV, geyser, and microwave service.',
          },
        ];

  return (
    <section
      id="technician"
      className="py-16 sm:py-24 bg-[#EAF4FF] border-b border-[#CFE0F5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card-elevated border rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Owner & Senior Technician Profile Frame */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="w-full max-w-[380px] aspect-[546/650] rounded-2xl overflow-hidden border-2 border-white shadow-[0_12px_32px_rgba(11,47,89,0.14)] bg-gradient-to-br from-[#DCEBFF] via-[#EAF4FF] to-[#F5F9FF] flex items-center justify-center">
                {!photoUnavailable ? (
                  <img
                    src={OWNER_PHOTO_URL}
                    width={546}
                    height={650}
                    loading="eager"
                    decoding="sync"
                    alt={
                      lang === 'hi'
                        ? 'मालिक – आदित्य सर्विस सेंटर, पटना के होम अप्लायंस रिपेयर टेक्नीशियन'
                        : 'Owner – Aditya Service Centre, home appliance repair technician in Patna'
                    }
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoUnavailable(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="p-8 text-center flex flex-col items-center justify-center">
                    <div className="w-20 h-20 rounded-2xl bg-white border border-[#CFE0F5] shadow-sm flex items-center justify-center mb-5">
                      <UserCheck
                        className="h-10 w-10 text-[#2563EB]"
                        strokeWidth={1.7}
                      />
                    </div>
                    <p className="text-lg font-extrabold text-[#0B2F59] leading-snug">
                      {lang === 'hi'
                        ? 'मालिक – आदित्य सर्विस सेंटर'
                        : 'Owner – Aditya Service Centre'}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#2563EB]">
                      {lang === 'hi'
                        ? 'वरिष्ठ होम अप्लायंस टेक्नीशियन'
                        : 'Senior Appliance Technician'}
                    </p>
                    <p className="mt-4 text-xs text-slate-600 leading-relaxed max-w-[230px]">
                      {lang === 'hi'
                        ? 'पटना, बिहार और आसपास के क्षेत्रों में घर पर रिपेयर सेवा।'
                        : 'Doorstep appliance repair service in Patna, Bihar and nearby areas.'}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Owner & Senior Technician Details */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#2563EB] mb-2">
                {lang === 'hi'
                  ? 'मालिक एवं वरिष्ठ टेक्नीशियन · पटना, बिहार'
                  : 'Owner & Senior Technician · Patna, Bihar'}
              </p>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B2F59] leading-tight">
                {lang === 'hi'
                  ? 'हमारे अनुभवी टेक्नीशियन से मिलिए'
                  : 'Meet Our Technician'}
              </h2>

              <p className="mt-3 text-lg font-bold text-[#0B2F59]">
                {lang === 'hi'
                  ? 'मालिक – आदित्य सर्विस सेंटर'
                  : 'Owner – Aditya Service Centre'}
              </p>

              <p className="mt-3 text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-2xl">
                {lang === 'hi'
                  ? 'पटना और आसपास के क्षेत्रों में सेवा देने वाले अनुभवी होम अप्लायंस रिपेयर विशेषज्ञ।'
                  : 'Experienced home appliance repair service professional serving Patna and nearby areas.'}
              </p>

              <dl className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-b border-[#CFE0F5] py-5">
                {highlights.map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs font-semibold text-[#2563EB]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm text-slate-600 leading-snug">
                      {item.text}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3">
                <a
                  href={BUSINESS_PHONE_TEL}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[15px] font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <PhoneCall className="h-4.5 w-4.5 shrink-0" />
                  <span>
                    {lang === 'hi'
                      ? `कॉल करें: ${BUSINESS_PHONE}`
                      : `Call Now: ${BUSINESS_PHONE}`}
                  </span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-[15px] font-semibold shadow-sm hover:shadow transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
                >
                  <MessageCircle className="h-4.5 w-4.5 shrink-0" />
                  <span>{lang === 'hi' ? 'व्हाट्सएप करें' : 'WhatsApp Us'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
