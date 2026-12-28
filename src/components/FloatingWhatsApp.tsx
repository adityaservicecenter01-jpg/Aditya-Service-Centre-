import {MessageCircle, PhoneCall} from 'lucide-react';
import {
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  buildWhatsAppLink,
} from '../data/content';

interface FloatingWhatsAppProps {
  label: string;
  callLabel: string;
  message: string;
}

export function FloatingWhatsApp({
  label,
  callLabel,
  message,
}: FloatingWhatsAppProps) {
  const whatsappUrl = buildWhatsAppLink(message);

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-2.5 pointer-events-none"
    >
      {/* Blue Call Now Button */}
      <a
        href={BUSINESS_PHONE_TEL}
        aria-label={`${callLabel} ${BUSINESS_PHONE}`}
        className="pointer-events-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white h-11 sm:h-12 px-4 sm:px-5 shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        <PhoneCall className="h-4.5 w-4.5 sm:h-5 sm:w-5 shrink-0" />
        <span className="text-sm font-semibold whitespace-nowrap">{callLabel}</span>
      </a>

      {/* Green WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} Aditya Service Centre`}
        className="pointer-events-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white h-11 sm:h-12 px-4 sm:px-5 shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        <MessageCircle className="h-4.5 w-4.5 sm:h-5 sm:w-5 shrink-0" />
        <span className="text-sm font-semibold whitespace-nowrap">{label}</span>
      </a>
    </div>
  );
}
