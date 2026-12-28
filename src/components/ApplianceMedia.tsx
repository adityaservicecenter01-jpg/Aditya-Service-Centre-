import {useState} from 'react';
import {Wrench} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#eff5fc] via-[#e4edf8] to-[#dbe7f5] text-[#1e3a5f] ${className}`}
      >
        <Wrench className="h-9 w-9 text-blue-700/70 mb-2.5" strokeWidth={1.6} />
        <span className="text-sm font-semibold tracking-tight px-4 text-center">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

/** Architectural line-art schematic for Geyser Repair card */
export function GeyserSchematic({title}: {title: string}) {
  return (
    <div
      className="relative flex items-center justify-center bg-[#f1f6fc] border border-[#CFE0F5] rounded-xl h-44 sm:h-48 overflow-hidden"
      aria-label={title}
    >
      <svg
        viewBox="0 0 260 150"
        className="w-full h-full max-w-[240px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Subtle technical grid lines */}
        <path d="M20 128 H240" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
        <path d="M130 16 V132" stroke="#CFE0F5" strokeWidth="1" strokeDasharray="2 4" />

        {/* Storage tank body */}
        <rect
          x="84"
          y="22"
          width="92"
          height="92"
          rx="20"
          fill="#ffffff"
          stroke="#2563EB"
          strokeWidth="2"
        />
        {/* Inner insulation ring */}
        <rect
          x="94"
          y="32"
          width="72"
          height="64"
          rx="12"
          fill="#eff6ff"
          stroke="#93c5fd"
          strokeWidth="1.25"
        />
        {/* Heating coil element */}
        <path
          d="M114 78 V52 C114 45 124 45 124 52 V70 C124 77 136 77 136 70 V52 C136 45 146 45 146 52 V78"
          stroke="#0284c7"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Temperature dial */}
        <circle cx="130" cy="102" r="6" fill="#dbeafe" stroke="#2563EB" strokeWidth="1.5" />
        <line x1="130" y1="102" x2="133" y2="99" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" />

        {/* Cold inlet pipe (blue) */}
        <path d="M150 114 V134" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M150 130 L146 125 M150 130 L154 125" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" />

        {/* Hot outlet pipe (sky accent) */}
        <path d="M110 114 V134" stroke="#0B2F59" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M110 121 L106 126 M110 121 L114 126" stroke="#0B2F59" strokeWidth="1.5" strokeLinecap="round" />

        {/* Thermostat indicator waves */}
        <path d="M54 56 Q62 49 70 56" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M54 68 Q62 61 70 68" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M190 56 Q198 49 206 56" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M190 68 Q198 61 206 68" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/** Architectural line-art schematic for Microwave Oven Repair card */
export function MicrowaveSchematic({title}: {title: string}) {
  return (
    <div
      className="relative flex items-center justify-center bg-[#f1f6fc] border border-[#CFE0F5] rounded-xl h-44 sm:h-48 overflow-hidden"
      aria-label={title}
    >
      <svg
        viewBox="0 0 260 150"
        className="w-full h-full max-w-[240px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Countertop baseline */}
        <path d="M24 122 H236" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />

        {/* Outer microwave chassis */}
        <rect
          x="36"
          y="34"
          width="188"
          height="82"
          rx="10"
          fill="#ffffff"
          stroke="#2563EB"
          strokeWidth="2"
        />
        {/* Feet */}
        <rect x="52" y="116" width="16" height="5" rx="2" fill="#0B2F59" />
        <rect x="192" y="116" width="16" height="5" rx="2" fill="#0B2F59" />

        {/* Viewing door frame */}
        <rect
          x="48"
          y="46"
          width="124"
          height="58"
          rx="6"
          fill="#eff6ff"
          stroke="#2563EB"
          strokeWidth="1.5"
        />
        {/* Microwave mesh reflection lines */}
        <path d="M62 60 H158 M62 74 H158 M62 88 H158" stroke="#bfdbfe" strokeWidth="1" />
        {/* Thermal waves inside cavity */}
        <path
          d="M90 86 Q95 76 90 66 Q85 56 90 52"
          stroke="#0284c7"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M110 86 Q115 76 110 66 Q105 56 110 52"
          stroke="#0284c7"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M130 86 Q135 76 130 66 Q125 56 130 52"
          stroke="#0284c7"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Turntable tray */}
        <line x1="76" y1="95" x2="144" y2="95" stroke="#0B2F59" strokeWidth="2.5" strokeLinecap="round" />

        {/* Door handle */}
        <rect x="161" y="54" width="4" height="42" rx="2" fill="#0B2F59" />

        {/* Control panel */}
        <rect
          x="182"
          y="46"
          width="30"
          height="58"
          rx="4"
          fill="#f8fafc"
          stroke="#cbd5e1"
          strokeWidth="1.25"
        />
        {/* Digital display */}
        <rect x="187" y="52" width="20" height="10" rx="2" fill="#2563EB" />
        {/* Touch keys */}
        <circle cx="192" cy="70" r="2" fill="#94a3b8" />
        <circle cx="202" cy="70" r="2" fill="#94a3b8" />
        <circle cx="192" cy="78" r="2" fill="#94a3b8" />
        <circle cx="202" cy="78" r="2" fill="#94a3b8" />
        {/* Rotary knob */}
        <circle cx="197" cy="92" r="6" fill="#dbeafe" stroke="#2563EB" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
