import type { ArtVariant } from '../data/showroom';

interface ArchitecturalCardArtProps {
  variant: ArtVariant;
  label?: string;
  className?: string;
}

/**
 * Refined architectural linework & material swatch compositions used for
 * secondary category and product cards beyond the photographic hero slots.
 */
export function ArchitecturalCardArt({
  variant,
  label,
  className = '',
}: ArchitecturalCardArtProps) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#071D49] via-[#0B265B] to-[#041230] flex items-center justify-center ${className}`}
      role="img"
      aria-label={label || `${variant} architectural illustration`}
    >
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #D6A62E 1px, transparent 1px), linear-gradient(to bottom, #D6A62E 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center p-6 text-center">
        {variant === 'showers' && (
          <svg width="112" height="112" viewBox="0 0 112 112" fill="none" aria-hidden="true">
            <path d="M26 92V24C26 17.3726 31.3726 12 38 12H58C64.6274 12 70 17.3726 70 24V28" stroke="#E6C15A" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="52" y="28" width="36" height="5" rx="2.5" fill="#D6A62E" />
            <line x1="58" y1="39" x2="56" y2="55" stroke="white" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 5" />
            <line x1="66" y1="39" x2="66" y2="62" stroke="white" strokeOpacity="0.65" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 5" />
            <line x1="74" y1="39" x2="74" y2="59" stroke="white" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 5" />
            <line x1="82" y1="39" x2="84" y2="54" stroke="white" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 5" />
            <rect x="18" y="64" width="16" height="6" rx="2" stroke="white" strokeOpacity="0.8" strokeWidth="1.75" />
            <line x1="16" y1="92" x2="96" y2="92" stroke="#D6A62E" strokeOpacity="0.45" strokeWidth="1.25" />
          </svg>
        )}

        {variant === 'hoods' && (
          <svg width="118" height="112" viewBox="0 0 118 112" fill="none" aria-hidden="true">
            <rect x="44" y="14" width="30" height="28" stroke="white" strokeOpacity="0.7" strokeWidth="1.75" />
            <path d="M44 42L18 68H100L74 42H44Z" stroke="#E6C15A" strokeWidth="2.25" strokeLinejoin="round" />
            <line x1="28" y1="62" x2="90" y2="62" stroke="white" strokeOpacity="0.35" strokeWidth="1.25" />
            <circle cx="42" cy="79" r="3" fill="#D6A62E" />
            <circle cx="59" cy="79" r="3" fill="#D6A62E" />
            <circle cx="76" cy="79" r="3" fill="#D6A62E" />
            <rect x="20" y="90" width="78" height="8" rx="1.5" stroke="white" strokeOpacity="0.65" strokeWidth="1.5" />
          </svg>
        )}

        {variant === 'plumbing' && (
          <svg width="116" height="112" viewBox="0 0 116 112" fill="none" aria-hidden="true">
            <rect x="20" y="24" width="44" height="62" rx="6" stroke="#E6C15A" strokeWidth="2.25" />
            <line x1="20" y1="40" x2="64" y2="40" stroke="white" strokeOpacity="0.4" strokeWidth="1.25" />
            <line x1="20" y1="56" x2="64" y2="56" stroke="white" strokeOpacity="0.4" strokeWidth="1.25" />
            <line x1="20" y1="72" x2="64" y2="72" stroke="white" strokeOpacity="0.4" strokeWidth="1.25" />
            <path d="M64 46H84C88.4183 46 92 49.5817 92 54V82" stroke="white" strokeOpacity="0.8" strokeWidth="2.25" strokeLinecap="round" />
            <rect x="85" y="82" width="14" height="7" rx="2" fill="#D6A62E" />
            <circle cx="42" cy="19" r="4" stroke="#E6C15A" strokeWidth="1.75" />
          </svg>
        )}

        {variant === 'cabinets' && (
          <svg width="112" height="112" viewBox="0 0 112 112" fill="none" aria-hidden="true">
            <rect x="20" y="18" width="72" height="74" rx="2" stroke="#E6C15A" strokeWidth="2.25" />
            <line x1="56" y1="18" x2="56" y2="92" stroke="white" strokeOpacity="0.65" strokeWidth="1.75" />
            <line x1="49" y1="48" x2="49" y2="62" stroke="#E6C15A" strokeWidth="2" strokeLinecap="round" />
            <line x1="63" y1="48" x2="63" y2="62" stroke="#E6C15A" strokeWidth="2" strokeLinecap="round" />
            <line x1="20" y1="34" x2="92" y2="34" stroke="white" strokeOpacity="0.22" strokeWidth="1" />
            <line x1="20" y1="76" x2="92" y2="76" stroke="white" strokeOpacity="0.22" strokeWidth="1" />
          </svg>
        )}

        {variant === 'china' && (
          <svg width="114" height="112" viewBox="0 0 114 112" fill="none" aria-hidden="true">
            <circle cx="57" cy="54" r="34" stroke="#E6C15A" strokeWidth="1.75" />
            <ellipse cx="57" cy="54" rx="16" ry="34" stroke="white" strokeOpacity="0.5" strokeWidth="1.25" />
            <line x1="23" y1="54" x2="91" y2="54" stroke="white" strokeOpacity="0.5" strokeWidth="1.25" />
            <path d="M29 37H85" stroke="white" strokeOpacity="0.3" strokeWidth="1.25" />
            <path d="M29 71H85" stroke="white" strokeOpacity="0.3" strokeWidth="1.25" />
            <circle cx="57" cy="54" r="4" fill="#D6A62E" />
          </svg>
        )}

        {(variant === 'tiles' ||
          variant === 'sanitary' ||
          variant === 'faucets' ||
          variant === 'sinks' ||
          variant === 'vanities') && (
          <svg width="112" height="112" viewBox="0 0 112 112" fill="none" aria-hidden="true">
            <rect x="20" y="20" width="32" height="32" stroke="#E6C15A" strokeWidth="1.75" />
            <rect x="60" y="20" width="32" height="32" stroke="white" strokeOpacity="0.45" strokeWidth="1.5" />
            <rect x="20" y="60" width="32" height="32" stroke="white" strokeOpacity="0.45" strokeWidth="1.5" />
            <rect x="60" y="60" width="32" height="32" fill="#D6A62E" fillOpacity="0.16" stroke="#E6C15A" strokeWidth="1.75" />
          </svg>
        )}

        {label && (
          <span className="mt-2 text-xs tracking-[0.16em] uppercase text-[#E6C15A]/90 font-medium">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
