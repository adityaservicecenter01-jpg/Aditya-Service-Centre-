import {useState, type FormEvent} from 'react';
import {Check, Copy, MessageCircle, PhoneCall, Send} from 'lucide-react';
import {
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  Language,
  buildWhatsAppLink,
} from '../data/content';

interface EnquirySectionProps {
  lang: Language;
}

const QUERY_TOPICS: Array<{key: string; en: string; hi: string}> = [
  {key: 'availability', en: 'Brand / Model Availability', hi: 'ब्रांड / मॉडल जानकारी'},
  {key: 'area', en: 'Patna Area Coverage Check', hi: 'पटना क्षेत्र में सेवा उपलब्धता'},
  {key: 'callback', en: 'Request a Callback', hi: 'कॉल बैक का अनुरोध'},
  {key: 'general', en: 'General Question', hi: 'सामान्य पूछताछ'},
];

export function EnquirySection({lang}: EnquirySectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('availability');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [preparedText, setPreparedText] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      setError(
        lang === 'hi'
          ? 'कृपया अपना नाम दर्ज करें।'
          : 'Please enter your name.',
      );
      return;
    }
    const digits = phone.replace(/\D/g, '');
    const normalized =
      digits.length === 12 && digits.startsWith('91')
        ? digits.slice(2)
        : digits.length === 11 && digits.startsWith('0')
          ? digits.slice(1)
          : digits;
    if (!/^[6-9]\d{9}$/.test(normalized)) {
      setError(
        lang === 'hi'
          ? 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।'
          : 'Please enter a valid 10-digit Indian mobile number.',
      );
      return;
    }
    if (!message.trim() || message.trim().length < 4) {
      setError(
        lang === 'hi'
          ? 'कृपया अपना प्रश्न संक्षेप में लिखें।'
          : 'Please enter your question or enquiry.',
      );
      return;
    }

    setError('');
    const topicObj = QUERY_TOPICS.find((t) => t.key === topic);
    const topicLabel = topicObj ? (lang === 'hi' ? topicObj.hi : topicObj.en) : topic;

    const text =
      lang === 'hi'
        ? [
            'नमस्ते आदित्य सर्विस सेंटर, मुझे एक जानकारी चाहिए:',
            '',
            `विषय: ${topicLabel}`,
            `नाम: ${name.trim()}`,
            `मोबाइल नंबर: ${normalized}`,
            `संदेश: ${message.trim()}`,
          ].join('\n')
        : [
            'Hello Aditya Service Centre, I have a customer enquiry:',
            '',
            `Topic: ${topicLabel}`,
            `Name: ${name.trim()}`,
            `Mobile Number: ${normalized}`,
            `Message: ${message.trim()}`,
          ].join('\n');

    const url = buildWhatsAppLink(text);
    setPreparedText(text);
    setSubmittedUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="enquiry"
      className="py-16 sm:py-20 bg-[#EAF4FF] border-t border-[#CFE0F5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#2563EB] mb-2">
              {lang === 'hi' ? 'कस्टमर पूछताछ' : 'Customer Enquiry'}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0B2F59] leading-tight">
              {lang === 'hi'
                ? 'कोई सवाल है? सीधे हमसे पूछें'
                : 'Have a question before booking?'}
            </h2>
            <p className="mt-3.5 text-[15px] text-slate-600 leading-relaxed">
              {lang === 'hi'
                ? 'ब्रांड उपलब्धता, पटना में आपके क्षेत्र की सर्विस कवरेज या किसी भी अन्य जानकारी के लिए संदेश भेजें या सीधे कॉल करें।'
                : 'Ask about brand/model support, availability in your Patna locality, or request a quick callback in Hindi or English.'}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS_PHONE_TEL}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E8F1FF] text-[#2563EB] hover:bg-[#2563EB] hover:text-white text-sm font-semibold transition-colors tabular-nums"
              >
                <PhoneCall className="h-4 w-4" />
                <span>{BUSINESS_PHONE}</span>
              </a>
              <a
                href={buildWhatsAppLink(
                  lang === 'hi'
                    ? 'नमस्ते आदित्य सर्विस सेंटर, मुझे एक सामान्य पूछताछ करनी है।'
                    : 'Hello Aditya Service Centre, I have a quick question about appliance repair in Patna.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{lang === 'hi' ? 'व्हाट्सएप चैट' : 'Chat on WhatsApp'}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="card-elevated border rounded-2xl p-6 sm:p-8">
              {submittedUrl ? (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-[#0B2F59]">
                    {lang === 'hi'
                      ? 'आपकी पूछताछ तैयार है'
                      : 'Enquiry ready to send on WhatsApp'}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {lang === 'hi'
                      ? 'अगर व्हाट्सएप अपने आप नहीं खुला, तो नीचे दिए गए बटन से भेजें या संदेश कॉपी करें।'
                      : 'If WhatsApp did not open automatically, tap the button below to send your enquiry to 918114543446.'}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{lang === 'hi' ? 'व्हाट्सएप खोलें' : 'Open WhatsApp'}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#C2D5EE] bg-white hover:bg-[#EAF4FF] text-[#0B2F59] text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-700" />
                          <span>{lang === 'hi' ? 'कॉपी हो गया' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>{lang === 'hi' ? 'संदेश कॉपी करें' : 'Copy Message'}</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedUrl(null)}
                      className="inline-flex items-center px-4 py-2.5 text-sm font-semibold text-[#2563EB] hover:underline cursor-pointer"
                    >
                      {lang === 'hi' ? 'नई पूछताछ' : 'Send Another'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-sm font-semibold text-[#0B2F59] mb-1.5"
                      >
                        {lang === 'hi' ? 'आपका नाम' : 'Your Name'} *
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={lang === 'hi' ? 'नाम लिखें' : 'Enter your name'}
                        className="w-full rounded-xl border border-[#C6D8EF] bg-white px-3.5 py-2.5 text-[15px] text-[#0B2F59] focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-[#2563EB]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-sm font-semibold text-[#0B2F59] mb-1.5"
                      >
                        {lang === 'hi' ? 'मोबाइल नंबर' : 'Mobile Number'} *
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={lang === 'hi' ? '10 अंकों का नंबर' : '10-digit mobile number'}
                        className="w-full rounded-xl border border-[#C6D8EF] bg-white px-3.5 py-2.5 text-[15px] text-[#0B2F59] tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-[#2563EB]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-topic"
                      className="block text-sm font-semibold text-[#0B2F59] mb-1.5"
                    >
                      {lang === 'hi' ? 'पूछताछ का विषय' : 'Enquiry Topic'}
                    </label>
                    <select
                      id="enquiry-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-xl border border-[#C6D8EF] bg-white px-3.5 py-2.5 text-[15px] text-[#0B2F59] focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-[#2563EB]"
                    >
                      {QUERY_TOPICS.map((item) => (
                        <option key={item.key} value={item.key}>
                          {lang === 'hi' ? item.hi : item.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-sm font-semibold text-[#0B2F59] mb-1.5"
                    >
                      {lang === 'hi' ? 'आपका संदेश' : 'Your Message'} *
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        lang === 'hi'
                          ? 'उदाहरण: क्या दानापुर में Bosch फ्रंट लोड वॉशिंग मशीन की सर्विस मिलेगी?'
                          : 'Example: Do you service Bosch front-load washing machines in Danapur?'
                      }
                      className="w-full rounded-xl border border-[#C6D8EF] bg-white px-3.5 py-2.5 text-[15px] text-[#0B2F59] resize-y focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-[#2563EB]"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-red-700" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {lang === 'hi'
                        ? 'व्हाट्सएप पर पूछताछ भेजें'
                        : 'Send Enquiry on WhatsApp'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
