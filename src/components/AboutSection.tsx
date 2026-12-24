import { ArrowRight, MapPin } from 'lucide-react';
import { BUSINESS, IMAGES } from '../data/showroom';
import { ShowroomImage } from './ShowroomImage';

export function AboutSection() {
  return (
    <section id="about" className="bg-[#F7F8FA] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left: Balanced Architectural Showroom Visual */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-[460px] rounded-sm overflow-hidden bg-[#071D49] border border-[#071D49]/10">
              <ShowroomImage
                src={IMAGES.aboutCollection}
                alt="Curated sanitary ware display concept with matte white ceramic basins, wall-hung commode, and marble tile slabs"
                fallbackVariant="sanitary"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#111111]/55">
              Design showcase illustrating our core sanitary ware, faucet, and porcelain tile collections.
            </p>
          </div>

          {/* Right: Editorial Story */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E7410]">
              About IRFAN Sanitary
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold text-[#071D49] leading-[1.12]">
              Your One-Stop Destination for Quality Tiles &amp; Sanitary Solutions
            </h2>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base text-[#111111]/80 leading-[1.7] max-w-xl">
              <p>
                At {BUSINESS.name}, we bring together a wide selection of tiles, sanitary ware,
                bathroom accessories, and modern kitchen products. Located at{' '}
                {BUSINESS.shortAddress}, we aim to make your home improvement journey easier with a
                diverse product range and competitive wholesale rates.
              </p>
              <p>
                Whether you are upgrading your bathroom, designing a modern kitchen, or working on a
                new construction project, explore our collection and find the products that match
                your needs.
              </p>
            </div>

            <div className="mt-7 pt-6 border-t border-[#071D49]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-start gap-2.5 text-sm text-[#071D49]">
                <MapPin className="w-4 h-4 text-[#D6A62E] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="font-semibold block">{BUSINESS.tagline}</span>
                  <span className="text-[#111111]/65 text-xs sm:text-[13px]">
                    {BUSINESS.address}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <a
                  href="#style-studio"
                  className="text-sm font-semibold text-[#071D49] border-b border-[#D6A62E] pb-1 hover:text-[#9E7410] transition-colors whitespace-nowrap"
                >
                  Try Finish Studio
                </a>
                <a
                  href="#products"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#071D49] text-white text-sm font-semibold rounded-sm hover:bg-[#D6A62E] hover:text-[#071D49] transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Discover Our Products</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
