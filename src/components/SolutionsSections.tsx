import {
  ArrowRight,
  Award,
  Check,
  Headphones,
  LayoutGrid,
  MessageCircle,
  Sparkles,
  Tag,
} from 'lucide-react';
import {
  IMAGES,
  WHY_CHOOSE_ITEMS,
  buildWhatsAppUrl,
} from '../data/showroom';
import { ShowroomImage } from './ShowroomImage';

const BATHROOM_HIGHLIGHTS = [
  'Modern shower systems',
  'Premium washbasins',
  'Stylish commodes',
  'Bathroom faucets',
  'Vanity cabinets',
  'Bathroom accessories',
];

const KITCHEN_HIGHLIGHTS = [
  'Stainless steel kitchen sinks',
  'Modern kitchen faucets',
  'Kitchen hoods',
  'Kitchen chulhas',
  'Kitchen accessories',
];

const WHY_ICONS = {
  selection: Award,
  rates: Tag,
  variety: LayoutGrid,
  designs: Sparkles,
  assistance: Headphones,
  whatsapp: MessageCircle,
} as const;

export function SolutionsSections() {
  return (
    <>
      {/* SECTION 7: BATHROOM SOLUTIONS */}
      <section id="bathrooms" className="relative bg-[#071D49] text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E6C15A]">
                Bathroom Solutions
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.1rem)] font-semibold text-white leading-[1.1]">
                Create Your Dream Bathroom
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-white/80 leading-relaxed">
                Upgrade your bathroom with stylish sanitary ware, modern showers, elegant faucets,
                premium washbasins, and beautiful bathroom accessories.
              </p>

              <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-6 border-t border-white/15">
                {BATHROOM_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-white/90">
                    <Check className="w-4 h-4 text-[#D6A62E] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D6A62E] text-[#071D49] text-sm font-semibold rounded-sm hover:bg-[#E6C15A] transition-colors whitespace-nowrap"
                >
                  <span>Explore Bathroom Products</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello IRFAN Sanitary, I am planning a bathroom renovation and would like to explore your bathroom solutions.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b border-white/40 pb-1 hover:border-[#D6A62E] hover:text-[#E6C15A] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <div className="relative flex-1 min-h-[320px] lg:min-h-[460px] rounded-sm overflow-hidden border border-white/15 bg-[#041230]">
                <ShowroomImage
                  src={IMAGES.bathroomSuite}
                  alt="Luxury modern bathroom design with rainfall glass shower, floating wood vanity, twin basins, and marble tiles"
                  fallbackVariant="showers"
                />
              </div>
              <p className="mt-2.5 text-xs text-white/55">
                Editorial bathroom inspiration pairing rainfall shower systems, floating vanities, and ceramic tiles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: MODERN KITCHEN SOLUTIONS */}
      <section id="kitchens" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col">
              <div className="relative flex-1 min-h-[320px] lg:min-h-[450px] rounded-sm overflow-hidden border border-[#071D49]/10 bg-[#071D49]">
                <ShowroomImage
                  src={IMAGES.kitchenSuite}
                  alt="Modern navy and marble kitchen with double-bowl stainless steel sink, brushed gold faucet, and black glass range hood"
                  fallbackVariant="sinks"
                />
              </div>
              <p className="mt-2.5 text-xs text-[#111111]/55">
                Editorial kitchen inspiration showcasing stainless steel sinks, faucets, and chimney hoods.
              </p>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E7410]">
                Kitchen Solutions
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold text-[#071D49] leading-[1.1]">
                Everything Your Modern Kitchen Needs
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-[#111111]/75 leading-relaxed max-w-xl">
                Discover stylish and practical kitchen products designed to bring convenience,
                functionality, and elegance into your home.
              </p>

              <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-6 border-t border-[#071D49]/12">
                {KITCHEN_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-[#071D49] font-medium">
                    <Check className="w-4 h-4 text-[#D6A62E] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#featured-products"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#071D49] text-white text-sm font-semibold rounded-sm hover:bg-[#D6A62E] hover:text-[#071D49] transition-colors whitespace-nowrap"
                >
                  <span>Explore Kitchen Products</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello IRFAN Sanitary, I would like details on kitchen sinks, faucets, hoods, and chulhas.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#071D49] border-b border-[#D6A62E] pb-1 hover:text-[#9E7410] transition-colors whitespace-nowrap"
                >
                  <span>Inquire About Kitchen Sets</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: WHY CHOOSE IRFAN SANITARY */}
      <section className="bg-[#041230] text-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E6C15A]">
              Why IRFAN Sanitary
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold text-white leading-[1.1]">
              Why Choose IRFAN Sanitary?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = WHY_ICONS[item.id];
              return (
                <div
                  key={item.id}
                  className="p-7 bg-[#071D49]/80 border border-white/10 rounded-sm transition-all duration-200 hover:border-[#D6A62E]/70 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between mb-6">
                    <Icon className="w-6 h-6 text-[#D6A62E]" strokeWidth={1.6} aria-hidden="true" />
                    <span className="text-xs font-medium text-white/45 tabular-nums tracking-wider">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
