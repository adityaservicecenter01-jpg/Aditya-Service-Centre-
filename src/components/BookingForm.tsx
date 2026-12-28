import {useEffect, useState, type FormEvent} from 'react';
import {Check, CheckCircle2, Copy, MessageCircle, PhoneCall, Send} from 'lucide-react';
import {
  ApplianceKey,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  Language,
  SiteContent,
  buildWhatsAppLink,
} from '../data/content';
import {MAJOR_BRANDS} from '../data/brands';

interface BookingFormProps {
  lang: Language;
  content: SiteContent;
  selectedAppliance: ApplianceKey | '';
  prefilledArea: string;
  prefilledBrand?: string;
  onApplianceChange: (key: ApplianceKey | '') => void;
}

interface FormState {
  name: string;
  phone: string;
  address: string;
  appliance: ApplianceKey | '';
  brand: string;
  problem: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  address?: string;
  appliance?: string;
  problem?: string;
}

interface SubmittedSummary {
  name: string;
  phone: string;
  address: string;
  applianceLabel: string;
  brandLabel: string;
  problem: string;
  whatsappUrl: string;
  rawMessage: string;
}

export function BookingForm({
  lang,
  content,
  selectedAppliance,
  prefilledArea,
  prefilledBrand = '',
  onApplianceChange,
}: BookingFormProps) {
  const b = content.bookingSection;
  const services = content.servicesSection.items;

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    address: '',
    appliance: selectedAppliance,
    brand: prefilledBrand,
    problem: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedSummary | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedAppliance) {
      setForm((prev) => ({...prev, appliance: selectedAppliance}));
      setErrors((prev) => ({...prev, appliance: undefined}));
      setSubmitted(null);
    }
  }, [selectedAppliance]);

  useEffect(() => {
    if (prefilledBrand) {
      setForm((prev) => ({...prev, brand: prefilledBrand}));
      setSubmitted(null);
    }
  }, [prefilledBrand]);

  useEffect(() => {
    if (prefilledArea) {
      setForm((prev) => {
        const cleaned = prev.address.trim();
        if (!cleaned) {
          return {...prev, address: `${prefilledArea}, Patna`};
        }
        if (cleaned.toLowerCase().includes(prefilledArea.toLowerCase())) {
          return prev;
        }
        return {...prev, address: `${prefilledArea}, Patna`};
      });
      setErrors((prev) => ({...prev, address: undefined}));
      setSubmitted(null);
    }
  }, [prefilledArea]);

  const normalizePhone = (raw: string): string => {
    const digitsOnly = raw.replace(/\D/g, '');
    if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
      return digitsOnly.slice(2);
    }
    if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
      return digitsOnly.slice(1);
    }
    return digitsOnly;
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = b.errors.nameRequired;
    }
    const cleanPhone = normalizePhone(form.phone);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.phone = b.errors.phoneInvalid;
    }
    if (!form.address.trim() || form.address.trim().length < 4) {
      nextErrors.address = b.errors.addressRequired;
    }
    if (!form.appliance) {
      nextErrors.appliance = b.errors.applianceRequired;
    }
    if (!form.problem.trim() || form.problem.trim().length < 5) {
      nextErrors.problem = b.errors.problemRequired;
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const applianceObj = services.find((item) => item.key === form.appliance);
    const applianceLabel = applianceObj ? applianceObj.title : String(form.appliance);
    const brandLabel = form.brand.trim()
      ? form.brand.trim()
      : lang === 'hi'
        ? 'निर्दिष्ट नहीं'
        : 'Not specified';
    const cleanPhone = normalizePhone(form.phone);

    const message =
      lang === 'hi'
        ? [
            'नमस्ते आदित्य सर्विस सेंटर, मुझे होम अप्लायंस रिपेयर की बुकिंग करनी है:',
            '',
            `नाम: ${form.name.trim()}`,
            `मोबाइल नंबर: ${cleanPhone}`,
            `पता: ${form.address.trim()}`,
            `उपकरण: ${applianceLabel}`,
            `ब्रांड: ${brandLabel}`,
            `समस्या: ${form.problem.trim()}`,
          ].join('\n')
        : [
            'Hello Aditya Service Centre, I would like to book a home appliance repair service:',
            '',
            `Customer Name: ${form.name.trim()}`,
            `Mobile Number: ${cleanPhone}`,
            `Address: ${form.address.trim()}`,
            `Appliance Type: ${applianceLabel}`,
            `Brand: ${brandLabel}`,
            `Problem Description: ${form.problem.trim()}`,
          ].join('\n');

    const whatsappUrl = buildWhatsAppLink(message);

    setSubmitted({
      name: form.name.trim(),
      phone: cleanPhone,
      address: form.address.trim(),
      applianceLabel,
      brandLabel,
      problem: form.problem.trim(),
      whatsappUrl,
      rawMessage: message,
    });

    // Launch WhatsApp cleanly via anchor element to avoid popup-blocker issues in iframes
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.rawMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="book"
      className="py-16 sm:py-24 bg-[#EAF4FF] border-y border-[#CFE0F5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Steps & Direct Call */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#2563EB] mb-2">{b.kicker}</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2F59] leading-tight">
              {b.title}
            </h2>
            <p className="mt-4 text-[15px] sm:text-base text-slate-600 leading-relaxed max-w-prose">
              {b.subtitle}
            </p>

            <ol className="mt-8 space-y-6">
              {b.steps.map((step) => (
                <li key={step.number} className="flex gap-4">
                  <span className="shrink-0 w-8 h-8 rounded-full bg-white border border-[#C2D5EE] text-[#2563EB] text-sm font-bold flex items-center justify-center tabular-nums">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#0B2F59]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 pt-8 border-t border-[#CFE0F5]">
              <p className="text-sm font-semibold text-[#0B2F59]">
                {b.directCallLabel}
              </p>
              <p className="text-sm text-slate-600 mt-1">{b.directCallSub}</p>
              <a
                href={BUSINESS_PHONE_TEL}
                className="mt-4 inline-flex items-center gap-2.5 text-lg font-bold text-[#2563EB] hover:text-[#1D4ED8] transition-colors tabular-nums"
              >
                <PhoneCall className="h-5 w-5" />
                <span>{BUSINESS_PHONE}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Booking Form */}
          <div className="lg:col-span-7">
            <div className="card-elevated border rounded-2xl p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="h-7 w-7 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-xl font-bold text-[#0B2F59]">
                        {b.confirmation.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                        {b.confirmation.description}
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-[#e6edf5] border border-[#CFE0F5] rounded-xl bg-[#f8fafd] px-5 py-1 text-sm">
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-slate-500 font-medium">
                        {b.confirmation.summaryLabels.name}
                      </dt>
                      <dd className="text-[#0B2F59] font-semibold sm:text-right">
                        {submitted.name}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-slate-500 font-medium">
                        {b.confirmation.summaryLabels.phone}
                      </dt>
                      <dd className="text-[#0B2F59] font-semibold tabular-nums sm:text-right">
                        {submitted.phone}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-slate-500 font-medium">
                        {b.confirmation.summaryLabels.address}
                      </dt>
                      <dd className="text-[#0B2F59] font-semibold sm:text-right max-w-xs">
                        {submitted.address}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-slate-500 font-medium">
                        {b.confirmation.summaryLabels.appliance}
                      </dt>
                      <dd className="text-[#0B2F59] font-semibold sm:text-right">
                        {submitted.applianceLabel}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-slate-500 font-medium">
                        {lang === 'hi' ? 'ब्रांड' : 'Brand'}
                      </dt>
                      <dd className="text-[#0B2F59] font-semibold sm:text-right">
                        {submitted.brandLabel}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-slate-500 font-medium">
                        {b.confirmation.summaryLabels.problem}
                      </dt>
                      <dd className="text-[#0B2F59] font-semibold sm:text-right max-w-xs">
                        {submitted.problem}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={submitted.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{b.confirmation.openWhatsAppButton}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#C2D5EE] text-[#0B2F59] hover:bg-[#EAF4FF] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-700" />
                          <span>{lang === 'hi' ? 'कॉपी हो गया' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>{lang === 'hi' ? 'संदेश कॉपी करें' : 'Copy Details'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-[#2563EB] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {b.confirmation.newBookingButton}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="text-xl font-bold text-[#0B2F59]">
                      {b.formTitle}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{b.formSubtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-semibold text-[#0B2F59] mb-1.5"
                      >
                        {b.fields.name} <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({...prev, name: e.target.value}));
                          if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
                        }}
                        placeholder={b.fields.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-[15px] text-[#0B2F59] placeholder:text-slate-400 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-[#2563EB] transition ${
                          errors.name ? 'border-red-500' : 'border-[#C6D8EF]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-semibold text-[#0B2F59] mb-1.5"
                      >
                        {b.fields.phone} <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({...prev, phone: e.target.value}));
                          if (errors.phone) setErrors((prev) => ({...prev, phone: undefined}));
                        }}
                        placeholder={b.fields.phonePlaceholder}
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-[15px] text-[#0B2F59] placeholder:text-slate-400 bg-white tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-[#2563EB] transition ${
                          errors.phone ? 'border-red-500' : 'border-[#C6D8EF]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-appliance"
                        className="block text-sm font-semibold text-[#0B2F59] mb-1.5"
                      >
                        {b.fields.appliance} <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="booking-appliance"
                        value={form.appliance}
                        onChange={(e) => {
                          const val = e.target.value as ApplianceKey | '';
                          setForm((prev) => ({...prev, appliance: val}));
                          onApplianceChange(val);
                          if (errors.appliance) {
                            setErrors((prev) => ({...prev, appliance: undefined}));
                          }
                        }}
                        aria-invalid={Boolean(errors.appliance)}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-[15px] text-[#0B2F59] bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-[#2563EB] transition ${
                          errors.appliance ? 'border-red-500' : 'border-[#C6D8EF]'
                        }`}
                      >
                        <option value="">{b.fields.appliancePlaceholder}</option>
                        {services.map((service) => (
                          <option key={service.key} value={service.key}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                      {errors.appliance && (
                        <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                          {errors.appliance}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-brand"
                        className="block text-sm font-semibold text-[#0B2F59] mb-1.5"
                      >
                        {lang === 'hi' ? 'ब्रांड (वैकल्पिक)' : 'Brand (Optional)'}
                      </label>
                      <select
                        id="booking-brand"
                        value={form.brand}
                        onChange={(e) =>
                          setForm((prev) => ({...prev, brand: e.target.value}))
                        }
                        className="w-full rounded-xl border border-[#C6D8EF] px-3.5 py-2.5 text-[15px] text-[#0B2F59] bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-[#2563EB] transition"
                      >
                        <option value="">
                          {lang === 'hi' ? 'ब्रांड चुनें' : 'Select brand'}
                        </option>
                        {MAJOR_BRANDS.map((brand) => (
                          <option key={brand.id} value={brand.name}>
                            {brand.name}
                          </option>
                        ))}
                        <option value="Other">
                          {lang === 'hi' ? 'अन्य ब्रांड' : 'Other Brand'}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-address"
                      className="block text-sm font-semibold text-[#0B2F59] mb-1.5"
                    >
                      {b.fields.address} <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="booking-address"
                      type="text"
                      autoComplete="street-address"
                      value={form.address}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, address: e.target.value}));
                        if (errors.address) setErrors((prev) => ({...prev, address: undefined}));
                      }}
                      placeholder={b.fields.addressPlaceholder}
                      aria-invalid={Boolean(errors.address)}
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-[15px] text-[#0B2F59] placeholder:text-slate-400 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-[#2563EB] transition ${
                        errors.address ? 'border-red-500' : 'border-[#C6D8EF]'
                      }`}
                    />
                    {errors.address && (
                      <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-problem"
                      className="block text-sm font-semibold text-[#0B2F59] mb-1.5"
                    >
                      {b.fields.problem} <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="booking-problem"
                      rows={3}
                      value={form.problem}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, problem: e.target.value}));
                        if (errors.problem) setErrors((prev) => ({...prev, problem: undefined}));
                      }}
                      placeholder={b.fields.problemPlaceholder}
                      aria-invalid={Boolean(errors.problem)}
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-[15px] text-[#0B2F59] placeholder:text-slate-400 bg-white resize-y focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-[#2563EB] transition ${
                        errors.problem ? 'border-red-500' : 'border-[#C6D8EF]'
                      }`}
                    />
                    {errors.problem && (
                      <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                        {errors.problem}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-[15px] font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                  >
                    <Send className="h-4 w-4" />
                    <span>{b.submitButton}</span>
                  </button>

                  <p className="text-xs text-slate-500 text-center">
                    {b.privacyNote}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
