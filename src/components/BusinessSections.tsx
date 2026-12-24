import { useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Package,
  Search,
  CheckCircle2,
  ClipboardCheck,
  MessageSquareQuote,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  IMAGES,
  ORDER_STEPS,
  TESTIMONIAL_SLOTS,
  buildWhatsAppUrl,
} from '../data/showroom';
import { ShowroomImage } from './ShowroomImage';

const STEP_ICONS = [Search, MessageCircle, ClipboardCheck, CheckCircle2] as const;

export function BusinessSections() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const activeTestimonial = TESTIMONIAL_SLOTS[slideIndex];

  const wholesaleWaUrl = buildWhatsAppUrl(
    'Hello IRFAN Sanitary, I am interested in wholesale pricing and bulk supply inquiries. Please share details.',
  );

  return (
    <>
      {/* SECTION 11: WHOLESALE & BULK ORDERS */}
      <section className="bg-[#071D49] text-white py-20 lg:py-24 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E6C15A]">
                Wholesale &amp; Bulk Orders
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold text-white leading-[1.1]">
                Looking for Quality Products at Wholesale Rates?
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-white/80 leading-relaxed max-w-xl">
                Explore our wide selection of tiles, sanitary ware, ceramics, and kitchen
                accessories. Contact IRFAN Sanitary for product details, bulk inquiries, and
                wholesale purchasing information.
              </p>

              <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-5">
                {[
                  { label: 'Wholesale Dealer', desc: 'Direct pricing for trade & retail' },
                  { label: 'Bulk Supply Inquiries', desc: 'Contractors, builders & projects' },
                  { label: 'Long-Term Partnerships', desc: 'Reliable ongoing supply support' },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="text-sm font-semibold text-[#E6C15A]">{item.label}</p>
                    <p className="mt-1 text-xs text-white/75 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-9">
                <a
                  href={wholesaleWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#D6A62E] text-[#071D49] text-sm font-semibold rounded-sm hover:bg-[#E6C15A] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Get Wholesale Pricing on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[280px] rounded-sm overflow-hidden border border-white/15 bg-[#041230]">
                <ShowroomImage
                  src={IMAGES.ceramicTiles}
                  alt="Assortment of large-format marble, travertine, and charcoal ceramic tiles prepared for wholesale selection"
                  fallbackVariant="tiles"
                />
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs text-white/60">
                <Package className="w-3.5 h-3.5 text-[#D6A62E] shrink-0" aria-hidden="true" />
                <span>Serving homeowners, builders, contractors, and retailers across Gujranwala.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: HOW TO ORDER */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E7410]">
              Simple Process
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold text-[#071D49] leading-[1.1]">
              Getting Your Desired Products Is Easy
            </h2>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div
              className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] h-px bg-[#071D49]/15"
              aria-hidden="true"
            />
            {ORDER_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx];
              return (
                <div key={item.step} className="relative flex flex-col">
                  <div className="relative z-10 w-12 h-12 rounded-sm bg-[#071D49] text-[#E6C15A] flex items-center justify-center mb-5 border border-[#D6A62E]/40">
                    <Icon className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9E7410] tabular-nums">
                    Step {item.step}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#071D49]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#111111]/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 13: CUSTOMER TESTIMONIALS (TRANSPARENT EDITABLE PLACEHOLDERS — NO FAKE REVIEWS) */}
      <section className="bg-[#F7F8FA] py-20 lg:py-24 border-y border-[#071D49]/8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E7410]">
            Customer Feedback
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold text-[#071D49] leading-[1.1]">
            What Customers Say About Us
          </h2>
          <p className="mt-3 text-sm text-[#111111]/65 max-w-xl mx-auto">
            We publish only genuine, verified reviews from our customers. These slots are ready to
            be updated as verified testimonials are submitted.
          </p>

          <div className="mt-10 bg-white border border-[#071D49]/10 rounded-sm p-8 sm:p-10 text-left">
            <div className="flex items-center justify-between gap-4 mb-5">
              <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#9E7410] tabular-nums">
                {activeTestimonial.label}
              </span>
              <MessageSquareQuote className="w-5 h-5 text-[#D6A62E]" aria-hidden="true" />
            </div>

            <blockquote className="font-display text-2xl sm:text-[26px] font-medium text-[#071D49] leading-snug">
              &ldquo;{activeTestimonial.quote}&rdquo;
            </blockquote>

            <div className="mt-6 pt-5 border-t border-[#071D49]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#071D49]">
                  {activeTestimonial.attribution}
                </p>
                <p className="text-xs text-[#111111]/55 mt-0.5">{activeTestimonial.source}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex(
                      (prev) => (prev - 1 + TESTIMONIAL_SLOTS.length) % TESTIMONIAL_SLOTS.length,
                    )
                  }
                  aria-label="Previous testimonial slot"
                  className="w-9 h-9 rounded-sm border border-[#071D49]/15 flex items-center justify-center text-[#071D49] hover:border-[#D6A62E] hover:bg-[#F7F8FA] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-medium text-[#111111]/60 tabular-nums px-1.5">
                  {slideIndex + 1} / {TESTIMONIAL_SLOTS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setSlideIndex((prev) => (prev + 1) % TESTIMONIAL_SLOTS.length)}
                  aria-label="Next testimonial slot"
                  className="w-9 h-9 rounded-sm border border-[#071D49]/15 flex items-center justify-center text-[#071D49] hover:border-[#D6A62E] hover:bg-[#F7F8FA] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            {TESTIMONIAL_SLOTS.map((slot, idx) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`View ${slot.label}`}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  idx === slideIndex ? 'w-8 bg-[#071D49]' : 'w-3 bg-[#071D49]/20 hover:bg-[#D6A62E]'
                }`}
              />
            ))}
          </div>

          <div className="mt-8">
            <a
              href={buildWhatsAppUrl(
                'Hello IRFAN Sanitary, I would like to share feedback about my experience with your products and service.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#071D49] border-b border-[#D6A62E] pb-1 hover:text-[#9E7410] transition-colors"
            >
              <span>Share Your Verified Experience on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 14: FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E7410]">
              Helpful Information
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold text-[#071D49] leading-[1.1]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#071D49]/12 border-y border-[#071D49]/12">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A62E]"
                  >
                    <span className="font-display text-xl sm:text-[22px] font-semibold text-[#071D49] leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#D6A62E] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm sm:text-[15px] text-[#111111]/75 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
