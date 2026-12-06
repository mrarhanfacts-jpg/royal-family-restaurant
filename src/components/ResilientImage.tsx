import { useState } from 'react';
import { Utensils } from 'lucide-react';
import type { DishMotif } from '../data/restaurantData';

interface ResilientImageProps {
  src?: string;
  alt: string;
  title?: string;
  motif?: DishMotif;
  className?: string;
  imgClassName?: string;
}

function DishMotifArt({ motif }: { motif?: DishMotif }) {
  switch (motif) {
    case 'spring-roll':
      return (
        <svg viewBox="0 0 240 160" className="w-36 h-24 text-[#C99E46]" fill="none" aria-hidden="true">
          <rect x="38" y="64" width="110" height="28" rx="14" transform="rotate(-12 38 64)" stroke="currentColor" strokeWidth="2.2" fill="#2A1E15" />
          <rect x="80" y="78" width="115" height="28" rx="14" transform="rotate(8 80 78)" stroke="currentColor" strokeWidth="2.2" fill="#322419" />
          <circle cx="182" cy="52" r="18" stroke="currentColor" strokeWidth="1.8" strokeDasharray="3 3" />
          <path d="M35 128H205" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
        </svg>
      );
    case 'crispy-corn':
      return (
        <svg viewBox="0 0 240 160" className="w-36 h-24 text-[#C99E46]" fill="none" aria-hidden="true">
          <path d="M52 78C52 114 82 130 120 130C158 130 188 114 188 78H52Z" stroke="currentColor" strokeWidth="2.2" fill="#2A1E15" />
          <circle cx="92" cy="66" r="6" fill="currentColor" fillOpacity="0.85" />
          <circle cx="112" cy="60" r="6" fill="currentColor" fillOpacity="0.7" />
          <circle cx="132" cy="64" r="6" fill="currentColor" fillOpacity="0.9" />
          <circle cx="148" cy="69" r="5" fill="currentColor" fillOpacity="0.75" />
          <circle cx="104" cy="72" r="5" fill="currentColor" fillOpacity="0.65" />
          <circle cx="122" cy="73" r="5" fill="currentColor" fillOpacity="0.8" />
        </svg>
      );
    case 'chicken-curry':
      return (
        <svg viewBox="0 0 240 160" className="w-36 h-24 text-[#C99E46]" fill="none" aria-hidden="true">
          <path d="M54 74C54 114 82 132 120 132C158 132 186 114 186 74H54Z" stroke="currentColor" strokeWidth="2.2" fill="#2A1E15" />
          <path d="M44 74H196" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M95 52C95 44 102 40 98 32" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.7" />
          <path d="M120 48C120 40 127 36 123 28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.7" />
          <path d="M145 52C145 44 152 40 148 32" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.7" />
        </svg>
      );
    case 'naan':
    case 'roti':
      return (
        <svg viewBox="0 0 240 160" className="w-36 h-24 text-[#C99E46]" fill="none" aria-hidden="true">
          <path d="M56 105C48 76 78 44 126 42C168 40 192 66 184 96C176 122 86 128 56 105Z" stroke="currentColor" strokeWidth="2.2" fill="#2D2016" />
          <circle cx="104" cy="74" r="4" fill="currentColor" fillOpacity="0.55" />
          <circle cx="136" cy="68" r="5" fill="currentColor" fillOpacity="0.45" />
          <circle cx="152" cy="88" r="3.5" fill="currentColor" fillOpacity="0.6" />
          <circle cx="94" cy="94" r="3" fill="currentColor" fillOpacity="0.5" />
        </svg>
      );
    case 'rice':
      return (
        <svg viewBox="0 0 240 160" className="w-36 h-24 text-[#C99E46]" fill="none" aria-hidden="true">
          <path d="M58 84C58 116 84 130 120 130C156 130 182 116 182 84H58Z" stroke="currentColor" strokeWidth="2.2" fill="#2A1E15" />
          <path d="M68 84C78 58 102 48 120 48C138 48 162 58 172 84" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M114 48L120 38L126 48" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'ice-cream':
      return (
        <svg viewBox="0 0 240 160" className="w-36 h-24 text-[#C99E46]" fill="none" aria-hidden="true">
          <circle cx="106" cy="64" r="18" stroke="currentColor" strokeWidth="2" fill="#2E2218" />
          <circle cx="134" cy="64" r="18" stroke="currentColor" strokeWidth="2" fill="#35271C" />
          <path d="M74 78H166L144 110H96L74 78Z" stroke="currentColor" strokeWidth="2.2" fill="#241A12" />
          <path d="M120 110V132M98 132H142" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'lime-soda':
    case 'cold-coffee':
    case 'fresh-juice':
      return (
        <svg viewBox="0 0 240 160" className="w-36 h-24 text-[#C99E46]" fill="none" aria-hidden="true">
          <path d="M90 42H150L140 130H100L90 42Z" stroke="currentColor" strokeWidth="2.2" fill="#261B13" />
          <path d="M94 68H146" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.6" />
          <path d="M132 42L146 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="152" cy="42" r="12" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    default:
      return <Utensils className="w-9 h-9 text-[#C99E46]/80" aria-hidden="true" />;
  }
}

export function ResilientImage({
  src,
  alt,
  title,
  motif,
  className = '',
  imgClassName = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#231912] via-[#17110C] to-[#0E0A07] border-b border-[#C99E46]/15 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 45%, rgba(201,158,70,0.35), transparent 68%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center gap-2">
          <DishMotifArt motif={motif} />
          {title && (
            <span className="font-display text-lg tracking-wide text-[#E8DAC5]">
              {title}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#16100C] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-transform duration-500 ease-out ${imgClassName}`}
      />
    </div>
  );
}
