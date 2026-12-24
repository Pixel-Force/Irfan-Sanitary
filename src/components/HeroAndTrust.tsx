import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Headphones,
  Layers,
  MessageCircle,
  Store,
} from 'lucide-react';
import {
  BUSINESS,
  IMAGES,
  TRUST_HIGHLIGHTS,
  buildWhatsAppUrl,
} from '../data/showroom';
import { ShowroomImage } from './ShowroomImage';

const TRUST_ICONS = {
  quality: Award,
  wholesale: Store,
  solutions: Layers,
  support: Headphones,
} as const;

const HERO_SCENES = [
  {
    id: 'bath',
    index: '01',
    label: 'Luxury Bath Sanctuary',
    image: IMAGES.heroShowroom,
    alt: 'Luxury modern bathroom interior with large-format marble tiles, freestanding basin, and brushed gold faucet',
    variant: 'vanities' as const,
  },
  {
    id: 'kitchen',
    index: '02',
    label: 'Modern Kitchen Suite',
    image: IMAGES.kitchenSuite,
    alt: 'Modern navy and marble kitchen with double-bowl stainless steel sink, brushed gold faucet, and chimney range hood',
    variant: 'sinks' as const,
  },
  {
    id: 'tiles',
    index: '03',
    label: 'Porcelain & Marble Tiles',
    image: IMAGES.bathroomSuite,
    alt: 'Contemporary bathroom suite showcasing dark slate and warm marble porcelain tiles with rainfall shower',
    variant: 'tiles' as const,
  },
] as const;

export function HeroAndTrust() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const heroWaUrl = buildWhatsAppUrl(
    'Hello IRFAN Sanitary, I would like to explore your tiles, sanitary ware, and kitchen solutions. Please share details and wholesale rates.',
  );

  return (
    <>
      {/* SECTION 2: HERO / MAIN BANNER WITH INTERACTIVE LOOKBOOK SWITCHER */}
      <section
        id="home"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative w-full min-h-[610px] lg:min-h-[700px] flex items-center bg-[#041230] overflow-hidden"
      >
        {/* Cross-fading showroom backdrops */}
        {HERO_SCENES.map((scene, idx) => {
          const active = idx === sceneIdx;
          return (
            <div
              key={scene.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                active ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
              }`}
              aria-hidden={!active}
            >
              <ShowroomImage
                src={scene.image}
                alt={scene.alt}
                fallbackVariant={scene.variant}
                loading={idx === 0 ? 'eager' : 'lazy'}
                objectPosition="center center"
                className={`transition-transform duration-[6500ms] ease-out ${
                  active ? 'scale-[1.04]' : 'scale-100'
                }`}
              />
            </div>
          );
        })}

        {/* Measured dark scrim ensuring 4.5:1+ WCAG contrast across hero typography */}
        <div
          className="absolute inset-0 z-[1] bg-gradient-to-r from-[#041230]/94 via-[#071D49]/78 to-[#041230]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-[1] bg-gradient-to-t from-[#041230]/78 via-transparent to-[#041230]/25"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-24 flex flex-col justify-between min-h-[610px] lg:min-h-[700px]">
          <div className="my-auto max-w-2xl">
            <p className="animate-fade-up text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#E6C15A] mb-5">
              Your Trusted Wholesale Dealer in Gujranwala
            </p>

            <h1 className="animate-fade-up-delay-1 font-display font-semibold text-white text-[clamp(2.4rem,4.5vw,4rem)] leading-[1.07] tracking-[-0.01em]">
              Transform Your <span className="text-[#E6C15A]">Bathroom &amp; Kitchen</span> Into
              Something Extraordinary
            </h1>

            <p className="animate-fade-up-delay-2 mt-6 text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
              Discover premium tiles, sanitary ware, modern bathroom fittings, and complete kitchen
              solutions — all under one roof at {BUSINESS.shortName}.
            </p>

            <div className="animate-fade-up-delay-3 mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#D6A62E] text-[#071D49] font-semibold text-sm rounded-sm hover:bg-[#E6C15A] transition-colors duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071D49]"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={heroWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-white/35 bg-white/5 text-white font-semibold text-sm rounded-sm hover:border-[#D6A62E] hover:text-[#E6C15A] transition-colors duration-200 whitespace-nowrap backdrop-blur-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A62E]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Contact Us on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Bottom row: Trust indicators + interactive scene selector */}
          <div className="mt-12 pt-6 border-t border-white/15 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-white/85">
              <span>Premium Product Selection</span>
              <span aria-hidden="true" className="text-[#D6A62E]">·</span>
              <span>Competitive Wholesale Rates</span>
              <span aria-hidden="true" className="text-[#D6A62E]">·</span>
              <span>Complete Bathroom &amp; Kitchen Solutions</span>
            </div>

            <div
              role="tablist"
              aria-label="Showroom scene switcher"
              className="flex items-center gap-4 sm:gap-6 shrink-0"
            >
              {HERO_SCENES.map((scene, idx) => {
                const active = idx === sceneIdx;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSceneIdx(idx)}
                    className={`group text-left pb-1.5 border-b transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A62E] ${
                      active
                        ? 'border-[#D6A62E] text-white'
                        : 'border-white/25 text-white/55 hover:text-white/90 hover:border-white/55'
                    }`}
                  >
                    <span
                      className={`text-[11px] font-semibold tabular-nums mr-1.5 ${
                        active ? 'text-[#E6C15A]' : 'text-white/45'
                      }`}
                    >
                      {scene.index}
                    </span>
                    <span className="hidden sm:inline text-xs font-medium">{scene.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TRUST & BUSINESS HIGHLIGHTS */}
      <section aria-label="Business highlights" className="bg-white border-b border-[#071D49]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#071D49]/10">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = TRUST_ICONS[item.id];
              return (
                <div
                  key={item.id}
                  className="group py-7 sm:py-8 px-4 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex items-start gap-4 transition-colors duration-200 hover:bg-[#F7F8FA]/70"
                >
                  <div className="w-11 h-11 rounded-sm bg-[#F7F8FA] border border-[#071D49]/10 flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:border-[#D6A62E] group-hover:bg-[#071D49]">
                    <Icon
                      className="w-5 h-5 text-[#071D49] transition-colors duration-200 group-hover:text-[#E6C15A]"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h2 className="font-sans text-[15px] font-semibold text-[#071D49] leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#111111]/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
