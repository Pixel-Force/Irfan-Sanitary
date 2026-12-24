import { useCallback, useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Expand, MessageCircle, Plus, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  buildWhatsAppUrl,
  type GalleryFilter,
} from '../data/showroom';
import { useInquiry } from '../context/InquiryContext';
import { ShowroomImage } from './ShowroomImage';
import { Reveal } from './Reveal';

const FILTER_TABS: GalleryFilter[] = [
  'All',
  'Bathrooms',
  'Kitchens',
  'Tiles',
  'Sanitary Ware',
  'Accessories',
];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { addItem, hasItem } = useInquiry();

  const visibleItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const handleFilterChange = (filter: GalleryFilter) => {
    setActiveFilter(filter);
    setLightboxIndex(null);
  };

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length,
    );
  }, [visibleItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handlePrev, handleNext]);

  const currentItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-[#F7F8FA] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E7410]">
                Design Gallery
              </p>
              <h2 className="mt-2.5 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold text-[#071D49] leading-[1.1]">
                Explore Our Collection
              </h2>
              <p className="mt-3 text-[15px] sm:text-base text-[#111111]/70">
                Get Inspired by Beautiful Bathroom and Kitchen Designs.
              </p>
            </div>

            {/* Interactive Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter collection gallery"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#071D49]/10 rounded-sm self-start lg:self-auto"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(tab)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-xs transition-colors duration-200 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#071D49] text-white'
                        : 'text-[#071D49]/75 hover:text-[#071D49] hover:bg-[#F7F8FA]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Masonry-Inspired Collection Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative overflow-hidden rounded-sm bg-[#071D49] border border-[#071D49]/10 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A62E] ${
                activeFilter === 'All' ? item.spanClass : 'aspect-[4/3]'
              }`}
              aria-label={`Open ${item.title} in lightbox`}
            >
              <ShowroomImage
                src={item.image}
                alt={item.imageAlt || item.title}
                fallbackVariant={item.artVariant}
                fallbackLabel={item.category}
                objectPosition={item.imagePosition}
                className="transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#041230]/85 via-[#041230]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-200"
                aria-hidden="true"
              />
              <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-sm bg-[#041230]/55 text-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#E6C15A]">
                  {item.category}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-white leading-tight">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-5 text-xs text-[#111111]/55">
          Note: Curated images shown above represent interior design inspiration and product style
          concepts. Contact us on WhatsApp for current showroom photos and available stock.
        </p>
      </div>

      {/* Lightbox Modal */}
      {currentItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041230]/90 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
        >
          <div
            className="relative w-full max-w-4xl bg-[#071D49] rounded-sm overflow-hidden shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-sm bg-[#041230]/75 text-white hover:text-[#E6C15A] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] bg-[#041230]">
              <ShowroomImage
                src={currentItem.image}
                alt={currentItem.imageAlt || currentItem.title}
                fallbackVariant={currentItem.artVariant}
                fallbackLabel={currentItem.category}
                objectPosition={currentItem.imagePosition}
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-sm bg-[#041230]/75 text-white hover:text-[#E6C15A] flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-sm bg-[#041230]/75 text-white hover:text-[#E6C15A] flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#E6C15A]">
                  {currentItem.category} · {lightboxIndex + 1} / {visibleItems.length}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                  {currentItem.title}
                </h3>
                <p className="mt-1 text-sm text-white/75">{currentItem.caption}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    addItem({
                      id: `gal-${currentItem.id}`,
                      name: currentItem.title,
                      category: `Gallery · ${currentItem.category}`,
                      image: currentItem.image,
                      artVariant: currentItem.artVariant,
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-white/30 text-white text-sm font-semibold rounded-sm hover:border-[#D6A62E] hover:text-[#E6C15A] transition-colors whitespace-nowrap"
                >
                  {hasItem(`gal-${currentItem.id}`) ? (
                    <>
                      <Check className="w-4 h-4 text-[#E6C15A]" aria-hidden="true" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Save Look</span>
                    </>
                  )}
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello IRFAN Sanitary, I saw "${currentItem.title}" in your gallery. Please share matching products and pricing.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#D6A62E] text-[#071D49] text-sm font-semibold rounded-sm hover:bg-[#E6C15A] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
