import { useState } from 'react';
import { Check, MessageCircle, Plus } from 'lucide-react';
import { IMAGES, buildWhatsAppUrl } from '../data/showroom';
import { useInquiry } from '../context/InquiryContext';
import { ShowroomImage } from './ShowroomImage';
import { Reveal } from './Reveal';

type SpaceKey = 'bathroom' | 'kitchen';

interface SurfaceOption {
  id: string;
  name: string;
  desc: string;
  swatchStyle: string;
  textColor: string;
}

interface HardwareOption {
  id: string;
  name: string;
  note: string;
  swatchStyle: string;
}

const SPACES: { key: SpaceKey; label: string; image: string; alt: string; tagline: string }[] = [
  {
    key: 'bathroom',
    label: 'Bathroom Suite',
    image: IMAGES.bathroomSuite,
    alt: 'Modern bathroom suite design showing tiles, vanity, mirror, and shower fittings',
    tagline: 'Coordinated tiles, sanitary ware, shower systems, and vanities.',
  },
  {
    key: 'kitchen',
    label: 'Modern Kitchen',
    image: IMAGES.kitchenSuite,
    alt: 'Contemporary kitchen suite showing marble backsplash, stainless steel sink, faucet, and range hood',
    tagline: 'Seamless pairing of wall tiles, sinks, high-arc faucets, and hoods.',
  },
];

const SURFACES: SurfaceOption[] = [
  {
    id: 'calacatta',
    name: 'Calacatta Ivory Marble-Look',
    desc: 'Luminous warm white tile veining that expands compact and master spaces.',
    swatchStyle: 'linear-gradient(135deg, #F6F3EE 0%, #DFD8CD 45%, #FBF9F6 70%, #C8BFB2 100%)',
    textColor: 'text-[#071D49]',
  },
  {
    id: 'charcoal',
    name: 'Charcoal Slate Texture',
    desc: 'Architectural deep matte tone creating bold contrast with warm metal fittings.',
    swatchStyle: 'linear-gradient(135deg, #2D323A 0%, #1F2329 52%, #3D434E 100%)',
    textColor: 'text-white',
  },
  {
    id: 'travertine',
    name: 'Warm Travertine Beige',
    desc: 'Soft stone-inspired neutrality suited for serene, timeless everyday living.',
    swatchStyle: 'linear-gradient(135deg, #E6DCCA 0%, #D3C4AD 50%, #EFE8DC 100%)',
    textColor: 'text-[#071D49]',
  },
];

const HARDWARE: HardwareOption[] = [
  {
    id: 'brushed-gold',
    name: 'Brushed Gold',
    note: 'Warm focal statement for mixers, showers, and cabinet trims',
    swatchStyle: 'linear-gradient(135deg, #E8C563 0%, #C99824 55%, #9B7114 100%)',
  },
  {
    id: 'matte-black',
    name: 'Matte Black',
    note: 'Crisp modern contrast against pale marble and white ceramics',
    swatchStyle: 'linear-gradient(135deg, #3A3D42 0%, #181A1D 55%, #2A2C30 100%)',
  },
  {
    id: 'chrome',
    name: 'Polished Chrome',
    note: 'Bright, timeless finish pairing effortlessly with every tile palette',
    swatchStyle: 'linear-gradient(135deg, #F2F4F7 0%, #B8C0CC 50%, #E6EBF1 100%)',
  },
];

const PAIRING_TIPS: Record<SpaceKey, Record<string, string>> = {
  bathroom: {
    'brushed-gold':
      'Pair brushed gold basin mixers and rainfall showers with matte white ceramic basins for a warm five-star suite look.',
    'matte-black':
      'Frame walk-in glass showers and sleek commode flush plates in matte black for sharp contemporary geometry.',
    chrome:
      'Choose polished chrome taps and accessories for effortless reflection, easy upkeep, and broad ceramic matching.',
  },
  kitchen: {
    'brushed-gold':
      'Accent a brushed stainless steel double-bowl sink with a high-arc gold faucet and matching cabinet handles.',
    'matte-black':
      'Pair a black glass chimney range hood with matte black tapware to anchor light marble backsplashes.',
    chrome:
      'Keep stainless steel sinks and appliances unified with bright chrome pull-down kitchen faucets.',
  },
};

export function FinishPairingStudio() {
  const [spaceKey, setSpaceKey] = useState<SpaceKey>('bathroom');
  const [surfaceId, setSurfaceId] = useState<string>('calacatta');
  const [hardwareId, setHardwareId] = useState<string>('brushed-gold');
  const { addItem, hasItem } = useInquiry();

  const space = SPACES.find((s) => s.key === spaceKey)!;
  const surface = SURFACES.find((s) => s.id === surfaceId)!;
  const hardware = HARDWARE.find((h) => h.id === hardwareId)!;
  const pairingTip = PAIRING_TIPS[spaceKey][hardwareId];

  const pairingItemId = `pairing-${spaceKey}-${surfaceId}-${hardwareId}`;
  const isSaved = hasItem(pairingItemId);

  const pairingWaUrl = buildWhatsAppUrl(
    `Hello IRFAN Sanitary, I tried the Finish Pairing Studio and loved this look:\n• Space: ${space.label}\n• Tile Direction: ${surface.name}\n• Hardware Finish: ${hardware.name}\n\nPlease share matching products and wholesale rates.`,
  );

  return (
    <section
      id="style-studio"
      className="bg-white py-20 lg:py-24 border-b border-[#071D49]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E7410]">
                Interactive Design Studio
              </p>
              <h2 className="mt-2.5 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold text-[#071D49] leading-[1.1]">
                Preview Your Surface &amp; Finish Pairing
              </h2>
              <p className="mt-3 text-[15px] sm:text-base text-[#111111]/70">
                Mix tile palettes and hardware finishes to plan a cohesive bathroom or kitchen
                before messaging our showroom team.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Choose room space"
              className="inline-flex items-center p-1 bg-[#F7F8FA] border border-[#071D49]/12 rounded-sm self-start md:self-auto"
            >
              {SPACES.map((s) => {
                const active = s.key === spaceKey;
                return (
                  <button
                    key={s.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSpaceKey(s.key)}
                    className={`px-4 py-2 text-xs font-semibold rounded-xs transition-colors duration-200 whitespace-nowrap ${
                      active
                        ? 'bg-[#071D49] text-white'
                        : 'text-[#071D49]/75 hover:text-[#071D49]'
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Visual Inspiration Board Preview */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative flex-1 min-h-[340px] lg:min-h-[450px] rounded-sm overflow-hidden bg-[#041230] border border-[#071D49]/12">
                <ShowroomImage
                  key={space.key}
                  src={space.image}
                  alt={space.alt}
                  fallbackVariant={space.key === 'bathroom' ? 'showers' : 'sinks'}
                  className="transition-transform duration-700 ease-out"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#041230]/88 via-[#041230]/20 to-transparent"
                  aria-hidden="true"
                />

                {/* Live Mood Board Swatch Strip overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#E6C15A]">
                      Selected Look · {space.label}
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-white leading-tight">
                      {surface.name} <span className="text-[#E6C15A]">&times;</span>{' '}
                      {hardware.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span
                      className="w-11 h-11 rounded-sm border border-white/60 shadow-md"
                      style={{ background: surface.swatchStyle }}
                      title={surface.name}
                    />
                    <span
                      className="w-11 h-11 rounded-sm border border-white/60 shadow-md"
                      style={{ background: hardware.swatchStyle }}
                      title={hardware.name}
                    />
                  </div>
                </div>
              </div>
              <p className="mt-2.5 text-xs text-[#111111]/55">
                Color and finish swatches illustrate general style directions; contact us for
                actual tile samples and faucet finishes available in-store.
              </p>
            </div>

            {/* Right: Interactive Surface & Hardware Controls */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-[#F7F8FA] border border-[#071D49]/10 rounded-sm p-6 sm:p-7">
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#071D49] mb-3">
                    01. Tile Surface Palette
                  </p>
                  <div className="grid grid-cols-1 gap-2.5">
                    {SURFACES.map((item) => {
                      const active = item.id === surfaceId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSurfaceId(item.id)}
                          aria-pressed={active}
                          className={`flex items-center gap-3.5 p-3 rounded-sm border text-left transition-all duration-200 ${
                            active
                              ? 'bg-white border-[#D6A62E] shadow-xs'
                              : 'bg-white/60 border-[#071D49]/10 hover:border-[#071D49]/30'
                          }`}
                        >
                          <span
                            className="w-10 h-10 rounded-sm border border-[#071D49]/15 shrink-0"
                            style={{ background: item.swatchStyle }}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-[#071D49] leading-snug">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#111111]/65 leading-snug mt-0.5">
                              {item.desc}
                            </p>
                          </div>
                          {active && (
                            <Check className="w-4 h-4 text-[#9E7410] shrink-0" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#071D49] mb-3">
                    02. Fitting &amp; Hardware Finish
                  </p>
                  <div className="grid grid-cols-3 gap-2.5">
                    {HARDWARE.map((item) => {
                      const active = item.id === hardwareId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setHardwareId(item.id)}
                          aria-pressed={active}
                          className={`flex flex-col items-center p-3 rounded-sm border text-center transition-all duration-200 ${
                            active
                              ? 'bg-white border-[#D6A62E] shadow-xs'
                              : 'bg-white/60 border-[#071D49]/10 hover:border-[#071D49]/30'
                          }`}
                        >
                          <span
                            className="w-9 h-9 rounded-full border border-[#071D49]/15 mb-2"
                            style={{ background: item.swatchStyle }}
                          />
                          <span className="text-[12px] font-semibold text-[#071D49] leading-tight">
                            {item.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#071D49]/10">
                  <p className="text-xs font-semibold text-[#9E7410] mb-1">Showroom Styling Note</p>
                  <p className="text-sm text-[#111111]/75 leading-relaxed">{pairingTip}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={pairingWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#071D49] text-white text-xs sm:text-[13px] font-semibold rounded-sm hover:bg-[#D6A62E] hover:text-[#071D49] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Ask About This Pairing</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    addItem({
                      id: pairingItemId,
                      name: `${space.label}: ${surface.name} + ${hardware.name}`,
                      category: 'Custom Finish Pairing',
                      image: space.image,
                      artVariant: space.key === 'bathroom' ? 'vanities' : 'sinks',
                    })
                  }
                  className={`inline-flex items-center justify-center gap-1.5 py-3 px-4 text-xs sm:text-[13px] font-semibold rounded-sm border transition-colors whitespace-nowrap ${
                    isSaved
                      ? 'bg-[#D6A62E]/15 border-[#D6A62E] text-[#071D49]'
                      : 'bg-white border-[#071D49]/20 text-[#071D49] hover:border-[#D6A62E]'
                  }`}
                >
                  {isSaved ? (
                    <>
                      <Check className="w-4 h-4 text-[#9E7410]" aria-hidden="true" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Save Look</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
