interface BrandMarkProps {
  tone?: 'dark' | 'light';
  className?: string;
}

export function BrandMark({ tone = 'dark', className = '' }: BrandMarkProps) {
  const textClass = tone === 'light' ? 'text-white' : 'text-[#071D49]';
  const strokePrimary = tone === 'light' ? '#FFFFFF' : '#071D49';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="32" height="32" rx="4" stroke="#D6A62E" strokeWidth="1.75" />
        <path d="M11 10H15V26H11V10Z" fill={strokePrimary} />
        <path
          d="M25.5 13C25.5 11.3 24 10 21.8 10C19.6 10 18.2 11.2 18.2 12.9C18.2 14.9 20.1 15.6 22 16.2C24 16.8 25.8 17.6 25.8 20.1C25.8 22.8 23.8 24.4 21.4 24.4C19.2 24.4 17.5 23.1 17.2 21.2"
          stroke="#D6A62E"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <line x1="7" y1="29.5" x2="29" y2="29.5" stroke={strokePrimary} strokeOpacity="0.25" strokeWidth="1" />
      </svg>
      <span
        className={`font-display text-lg sm:text-xl font-semibold tracking-[0.08em] leading-none ${textClass}`}
      >
        IRFAN <span className="text-[#D6A62E]">SANITARY</span>
      </span>
    </span>
  );
}
