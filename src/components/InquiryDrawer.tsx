import { useEffect, useState } from 'react';
import {
  ClipboardList,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { useInquiry } from '../context/InquiryContext';
import { ShowroomImage } from './ShowroomImage';

export function InquiryDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    removeItem,
    updateQuantity,
    clearItems,
    totalCount,
    buildListWhatsAppUrl,
    lastAddedName,
  } = useInquiry();
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, setIsOpen]);

  return (
    <>
      {/* Subtle toast feedback when an item is added */}
      {lastAddedName && !isOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 max-w-[90vw] flex items-center gap-3 px-4 py-2.5 bg-[#071D49] text-white text-xs sm:text-[13px] font-medium rounded-sm shadow-xl border border-[#D6A62E]/50"
        >
          <ClipboardList className="w-4 h-4 text-[#E6C15A] shrink-0" aria-hidden="true" />
          <span className="truncate">
            Added <strong className="font-semibold text-[#E6C15A]">{lastAddedName}</strong> to
            your inquiry list
          </span>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="text-[#E6C15A] underline underline-offset-2 hover:text-white whitespace-nowrap shrink-0 font-semibold"
          >
            View
          </button>
        </div>
      )}

      {/* Slide-over Inquiry Basket Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#041230]/65 backdrop-blur-xs"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-drawer-title"
        >
          <aside
            className="relative w-full max-w-md bg-white h-full shadow-2xl border-l border-[#071D49]/15 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-[#071D49]/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9E7410]">
                  Shortlist
                </p>
                <h2
                  id="inquiry-drawer-title"
                  className="font-display text-2xl font-semibold text-[#071D49] leading-tight"
                >
                  Your Inquiry List{' '}
                  {totalCount > 0 && (
                    <span className="text-[#9E7410] font-sans text-sm font-semibold tabular-nums">
                      ({totalCount})
                    </span>
                  )}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close inquiry list"
                className="p-2 text-[#111111]/60 hover:text-[#071D49] transition-colors rounded-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-12 h-12 rounded-sm bg-[#F7F8FA] border border-[#071D49]/10 flex items-center justify-center mb-4">
                    <ClipboardList className="w-5 h-5 text-[#071D49]/60" aria-hidden="true" />
                  </div>
                  <p className="font-display text-2xl font-semibold text-[#071D49]">
                    Your list is empty
                  </p>
                  <p className="mt-2 text-sm text-[#111111]/65 max-w-xs leading-relaxed">
                    Add tiles, sanitary ware, faucets, or kitchen items while browsing to request
                    pricing for everything in one WhatsApp message.
                  </p>
                  <a
                    href="#products"
                    onClick={() => setIsOpen(false)}
                    className="mt-6 px-5 py-2.5 bg-[#071D49] text-white text-sm font-semibold rounded-sm hover:bg-[#D6A62E] hover:text-[#071D49] transition-colors"
                  >
                    Browse Products
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3.5 pb-4 border-b border-[#071D49]/10 last:border-b-0"
                    >
                      <div className="w-20 h-16 rounded-sm overflow-hidden bg-[#071D49] shrink-0 border border-[#071D49]/10">
                        <ShowroomImage
                          src={item.image}
                          alt={item.name}
                          fallbackVariant={item.artVariant}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#9E7410] truncate">
                              {item.category}
                            </p>
                            <h3 className="text-sm font-semibold text-[#071D49] leading-snug truncate">
                              {item.name}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-[#111111]/45 hover:text-red-700 transition-colors shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-7 h-7 rounded-sm border border-[#071D49]/20 flex items-center justify-center text-[#071D49] hover:border-[#D6A62E] transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold text-[#071D49] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-7 h-7 rounded-sm border border-[#071D49]/20 flex items-center justify-center text-[#071D49] hover:border-[#D6A62E] transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <span className="ml-auto text-[11px] text-[#111111]/55">
                            Price on inquiry
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="pt-2">
                    <label
                      htmlFor="inquiry-project-note"
                      className="block text-xs font-semibold text-[#071D49] mb-1.5"
                    >
                      Project Note (Optional)
                    </label>
                    <textarea
                      id="inquiry-project-note"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="e.g., New home build in Gujranwala, wholesale bulk quote..."
                      className="w-full px-3 py-2 text-xs bg-[#F7F8FA] border border-[#071D49]/15 rounded-sm text-[#111111] placeholder:text-[#111111]/40 focus:outline-none focus:ring-2 focus:ring-[#D6A62E] resize-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-[#071D49]/10 bg-[#F7F8FA] space-y-3">
                <p className="text-xs text-[#111111]/65 leading-relaxed">
                  Pricing and availability are confirmed directly by our team for retail and
                  wholesale buyers.
                </p>
                <a
                  href={buildListWhatsAppUrl(note)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#D6A62E] text-[#071D49] text-sm font-semibold rounded-sm hover:bg-[#E6C15A] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send Full List on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={clearItems}
                  className="w-full py-2 text-xs font-medium text-[#111111]/60 hover:text-red-700 transition-colors"
                >
                  Clear inquiry list
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
