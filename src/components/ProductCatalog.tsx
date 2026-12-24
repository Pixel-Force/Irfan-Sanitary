import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, MessageCircle, Plus, X } from 'lucide-react';
import {
  FEATURED_PRODUCTS,
  PRODUCT_CATEGORIES,
  buildWhatsAppUrl,
  type FeaturedProduct,
  type ProductCategory,
} from '../data/showroom';
import { useInquiry } from '../context/InquiryContext';
import { ShowroomImage } from './ShowroomImage';
import { Reveal } from './Reveal';

type CategoryFilter = 'All' | ProductCategory['group'];

const CATEGORY_FILTERS: CategoryFilter[] = [
  'All',
  'Bathrooms',
  'Kitchens',
  'Tiles',
  'Plumbing & More',
];

export function ProductCatalog() {
  const [groupFilter, setGroupFilter] = useState<CategoryFilter>('All');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<FeaturedProduct | null>(null);
  const { addItem, hasItem } = useInquiry();

  const visibleCategories =
    groupFilter === 'All'
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((cat) => cat.group === groupFilter);

  useEffect(() => {
    if (!selectedCategory && !selectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCategory(null);
        setSelectedProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCategory, selectedProduct]);

  return (
    <>
      {/* SECTION 5: OUR PRODUCT CATEGORIES */}
      <section id="products" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E7410]">
                  Product Categories
                </p>
                <h2 className="mt-2.5 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold text-[#071D49] leading-[1.1]">
                  Explore Our Product Collection
                </h2>
                <p className="mt-3 text-[15px] sm:text-base text-[#111111]/70">
                  Everything You Need for Modern Bathrooms, Kitchens &amp; Beautiful Homes.
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  'Hello IRFAN Sanitary, please share your full product catalog and wholesale rates.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#071D49] border-b border-[#D6A62E] pb-1 hover:text-[#9E7410] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
              >
                <span>Request Full Catalog</span>
                <ArrowUpRight className="w-4 h-4 text-[#D6A62E]" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Interactive Category Group Filter */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter product categories"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F7F8FA] border border-[#071D49]/10 rounded-sm"
            >
              {CATEGORY_FILTERS.map((filter) => {
                const active = filter === groupFilter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setGroupFilter(filter)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-xs transition-colors duration-200 whitespace-nowrap ${
                      active
                        ? 'bg-[#071D49] text-white'
                        : 'text-[#071D49]/75 hover:text-[#071D49] hover:bg-white'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#111111]/55 tabular-nums">
              Showing {visibleCategories.length} of {PRODUCT_CATEGORIES.length} categories
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {visibleCategories.map((category, index) => {
              const saved = hasItem(`cat-${category.id}`);
              const widen = groupFilter === 'All' && index < 2;
              return (
                <article
                  key={category.id}
                  className={`group flex flex-col bg-white border border-[#071D49]/10 rounded-sm overflow-hidden transition-all duration-200 hover:border-[#D6A62E] hover:-translate-y-0.5 hover:shadow-md ${
                    widen ? 'xl:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`relative w-full overflow-hidden bg-[#071D49] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A62E] ${
                      widen ? 'aspect-[16/9] xl:aspect-[2/1]' : 'aspect-[4/3]'
                    }`}
                    aria-label={`View items in ${category.title}`}
                  >
                    <ShowroomImage
                      src={category.image}
                      alt={category.imageAlt || category.title}
                      fallbackVariant={category.artVariant}
                      fallbackLabel={category.group}
                      objectPosition={category.imagePosition}
                      className="transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </button>

                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#111111]/55">
                      {category.group}
                    </p>
                    <h3 className="mt-1.5 font-display text-[22px] font-semibold text-[#071D49] leading-tight">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#111111]/70 leading-relaxed">
                      {category.shortDesc}
                    </p>
                    <p className="mt-3 text-xs text-[#111111]/60 leading-relaxed">
                      {category.items.join(' · ')}
                    </p>

                    <div className="mt-auto pt-4 border-t border-[#071D49]/8 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#071D49] hover:text-[#9E7410] transition-colors whitespace-nowrap"
                      >
                        <span>Explore Products</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#D6A62E]" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          addItem({
                            id: `cat-${category.id}`,
                            name: category.title,
                            category: category.group,
                            image: category.image,
                            artVariant: category.artVariant,
                          })
                        }
                        className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-sm border transition-colors whitespace-nowrap ${
                          saved
                            ? 'bg-[#D6A62E]/15 border-[#D6A62E] text-[#071D49]'
                            : 'border-[#071D49]/15 text-[#071D49] hover:border-[#D6A62E]'
                        }`}
                      >
                        {saved ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#9E7410]" aria-hidden="true" />
                            <span>Listed</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 text-[#D6A62E]" aria-hidden="true" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: FEATURED PRODUCTS (INQUIRY-BASED, NO FAKE PRICES) */}
      <section
        id="featured-products"
        className="bg-[#F7F8FA] py-20 lg:py-24 border-y border-[#071D49]/8"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E7410]">
                  Featured Selection
                </p>
                <h2 className="mt-2.5 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold text-[#071D49] leading-[1.1]">
                  Discover Our Featured Products
                </h2>
                <p className="mt-3 text-[15px] sm:text-base text-[#111111]/70">
                  Explore Modern Designs for Every Bathroom &amp; Kitchen. Shortlist items into your
                  Inquiry List or message us directly on WhatsApp.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_PRODUCTS.map((product) => {
              const saved = hasItem(`prod-${product.id}`);
              const inquiryUrl = buildWhatsAppUrl(
                `Hello IRFAN Sanitary, I am interested in "${product.name}". Please share available designs, details, and wholesale pricing.`,
              );
              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-white border border-[#071D49]/10 rounded-sm overflow-hidden transition-all duration-200 hover:border-[#D6A62E] hover:-translate-y-0.5 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#071D49] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A62E]"
                    aria-label={`View details for ${product.name}`}
                  >
                    <ShowroomImage
                      src={product.image}
                      alt={product.imageAlt || product.name}
                      fallbackVariant={product.artVariant}
                      fallbackLabel={product.categoryLabel}
                      objectPosition={product.imagePosition}
                      className="transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </button>

                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#9E7410]">
                      {product.categoryLabel}
                    </p>
                    <h3 className="mt-1.5 font-display text-[21px] font-semibold text-[#071D49] leading-snug">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#111111]/70 leading-relaxed flex-1">
                      {product.shortDesc}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#071D49]/8 flex flex-col gap-2">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="py-2.5 px-3 text-xs font-semibold text-[#071D49] border border-[#071D49]/20 rounded-sm hover:border-[#D6A62E] hover:bg-[#F7F8FA] transition-colors whitespace-nowrap"
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            addItem({
                              id: `prod-${product.id}`,
                              name: product.name,
                              category: product.categoryLabel,
                              image: product.image,
                              artVariant: product.artVariant,
                            })
                          }
                          className={`inline-flex items-center justify-center gap-1 py-2.5 px-3 text-xs font-semibold border rounded-sm transition-colors whitespace-nowrap ${
                            saved
                              ? 'bg-[#D6A62E]/15 border-[#D6A62E] text-[#071D49]'
                              : 'border-[#071D49]/20 text-[#071D49] hover:border-[#D6A62E] hover:bg-[#F7F8FA]'
                          }`}
                        >
                          {saved ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#9E7410]" aria-hidden="true" />
                              <span>Listed</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5 text-[#D6A62E]" aria-hidden="true" />
                              <span>Add to List</span>
                            </>
                          )}
                        </button>
                      </div>
                      <a
                        href={inquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-semibold bg-[#071D49] text-white rounded-sm hover:bg-[#D6A62E] hover:text-[#071D49] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>WhatsApp Inquiry</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CATEGORY DETAIL MODAL */}
      {selectedCategory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041230]/75 backdrop-blur-xs"
          onClick={() => setSelectedCategory(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="category-modal-title"
        >
          <div
            className="w-full max-w-2xl bg-white rounded-sm overflow-hidden shadow-2xl border border-[#071D49]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 relative min-h-[200px] md:min-h-full bg-[#071D49]">
                <ShowroomImage
                  src={selectedCategory.image}
                  alt={selectedCategory.imageAlt || selectedCategory.title}
                  fallbackVariant={selectedCategory.artVariant}
                  fallbackLabel={selectedCategory.group}
                  objectPosition={selectedCategory.imagePosition}
                />
              </div>
              <div className="md:col-span-7 p-6 sm:p-7 flex flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9E7410]">
                      {selectedCategory.group}
                    </p>
                    <h3
                      id="category-modal-title"
                      className="mt-1 font-display text-3xl font-semibold text-[#071D49] leading-tight"
                    >
                      {selectedCategory.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(null)}
                    aria-label="Close modal"
                    className="p-1.5 text-[#111111]/60 hover:text-[#071D49] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="mt-3 text-sm text-[#111111]/75 leading-relaxed">
                  {selectedCategory.shortDesc}
                </p>

                <div className="mt-5 pt-4 border-t border-[#071D49]/10">
                  <p className="text-xs font-semibold text-[#071D49] mb-3">
                    Products Available in This Category
                  </p>
                  <ul className="space-y-2">
                    {selectedCategory.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-[#111111]/80">
                        <Check className="w-4 h-4 text-[#D6A62E] shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 text-xs text-[#111111]/60 leading-relaxed">
                  Pricing and availability are provided directly on inquiry to ensure accurate
                  wholesale and retail rates.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello IRFAN Sanitary, I am interested in your ${selectedCategory.title} collection. Please share available designs and pricing.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 bg-[#D6A62E] text-[#071D49] text-sm font-semibold rounded-sm hover:bg-[#E6C15A] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        id: `cat-${selectedCategory.id}`,
                        name: selectedCategory.title,
                        category: selectedCategory.group,
                        image: selectedCategory.image,
                        artVariant: selectedCategory.artVariant,
                      })
                    }
                    className="py-3 px-5 border border-[#071D49]/20 text-[#071D49] text-sm font-semibold rounded-sm hover:border-[#D6A62E] hover:bg-[#F7F8FA] transition-colors whitespace-nowrap"
                  >
                    {hasItem(`cat-${selectedCategory.id}`) ? 'Added to List' : 'Add to List'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FEATURED PRODUCT DETAIL MODAL */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041230]/75 backdrop-blur-xs"
          onClick={() => setSelectedProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <div
            className="w-full max-w-2xl bg-white rounded-sm overflow-hidden shadow-2xl border border-[#071D49]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 relative min-h-[220px] md:min-h-full bg-[#071D49]">
                <ShowroomImage
                  src={selectedProduct.image}
                  alt={selectedProduct.imageAlt || selectedProduct.name}
                  fallbackVariant={selectedProduct.artVariant}
                  fallbackLabel={selectedProduct.categoryLabel}
                  objectPosition={selectedProduct.imagePosition}
                />
              </div>
              <div className="md:col-span-7 p-6 sm:p-7 flex flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9E7410]">
                      {selectedProduct.categoryLabel}
                    </p>
                    <h3
                      id="product-modal-title"
                      className="mt-1 font-display text-3xl font-semibold text-[#071D49] leading-tight"
                    >
                      {selectedProduct.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    aria-label="Close modal"
                    className="p-1.5 text-[#111111]/60 hover:text-[#071D49] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="mt-2 text-xs text-[#111111]/60">{selectedProduct.finishesHint}</p>
                <p className="mt-3 text-sm text-[#111111]/80 leading-relaxed">
                  {selectedProduct.shortDesc}
                </p>

                <ul className="mt-4 pt-4 border-t border-[#071D49]/10 space-y-2">
                  {selectedProduct.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-[#111111]/75">
                      <Check className="w-4 h-4 text-[#D6A62E] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-xs text-[#111111]/60 bg-[#F7F8FA] p-3 rounded-sm border border-[#071D49]/8">
                  {selectedProduct.inquiryNote}
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello IRFAN Sanitary, I am interested in "${selectedProduct.name}". Please share product details, available options, and wholesale pricing.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 bg-[#071D49] text-white text-sm font-semibold rounded-sm hover:bg-[#D6A62E] hover:text-[#071D49] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        id: `prod-${selectedProduct.id}`,
                        name: selectedProduct.name,
                        category: selectedProduct.categoryLabel,
                        image: selectedProduct.image,
                        artVariant: selectedProduct.artVariant,
                      })
                    }
                    className="py-3 px-5 border border-[#071D49]/20 text-[#071D49] text-sm font-semibold rounded-sm hover:border-[#D6A62E] hover:bg-[#F7F8FA] transition-colors whitespace-nowrap"
                  >
                    {hasItem(`prod-${selectedProduct.id}`) ? 'Added to List' : 'Add to List'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
