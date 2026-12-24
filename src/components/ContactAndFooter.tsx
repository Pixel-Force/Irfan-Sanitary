import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react';
import {
  BUSINESS,
  CONTACT_CATEGORY_OPTIONS,
  IMAGES,
  buildWhatsAppUrl,
} from '../data/showroom';
import { BrandMark } from './BrandMark';
import { ShowroomImage } from './ShowroomImage';

interface InquiryFormState {
  fullName: string;
  phone: string;
  email: string;
  category: string;
  message: string;
}

const INITIAL_FORM: InquiryFormState = {
  fullName: '',
  phone: '',
  email: '',
  category: CONTACT_CATEGORY_OPTIONS[0],
  message: '',
};

type PolicyType = 'privacy' | 'terms' | null;

export function ContactAndFooter() {
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormState, string>>>({});
  const [submittedInquiry, setSubmittedInquiry] = useState<InquiryFormState | null>(null);
  const [policyModal, setPolicyModal] = useState<PolicyType>(null);

  useEffect(() => {
    if (!policyModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPolicyModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [policyModal]);

  const validate = (): boolean => {
    const next: Partial<Record<keyof InquiryFormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      next.message = 'Please share a brief message about your inquiry.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedInquiry({ ...form });
  };

  const buildFormWhatsAppUrl = (inquiry: InquiryFormState) => {
    const lines = [
      'Hello IRFAN Sanitary, I submitted an inquiry from your website:',
      `Name: ${inquiry.fullName.trim()}`,
      `Phone: ${inquiry.phone.trim()}`,
      inquiry.email.trim() ? `Email: ${inquiry.email.trim()}` : null,
      `Category: ${inquiry.category}`,
      `Message: ${inquiry.message.trim()}`,
    ].filter(Boolean);
    return buildWhatsAppUrl(lines.join('\n'));
  };

  const generalWaUrl = buildWhatsAppUrl(
    'Hello IRFAN Sanitary, I am interested in your products. Please share product details and pricing.',
  );

  return (
    <>
      {/* SECTION 15: CONTACT US */}
      <section id="contact" className="bg-[#F7F8FA] py-20 lg:py-24 border-t border-[#071D49]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Business Contact Details & Verified Location Search Card */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E7410]">
                Contact Us
              </p>
              <h2 className="mt-2.5 font-display text-[clamp(2rem,3.5vw,3rem)] font-semibold text-[#071D49] leading-[1.1]">
                Let&rsquo;s Build Your Dream Home Together
              </h2>
              <p className="mt-4 text-[15px] text-[#111111]/75 leading-relaxed">
                Have questions about our products or wholesale rates? Get in touch with our team.
                We are happy to help you explore the right solutions for your bathroom and kitchen.
              </p>

              <dl className="mt-8 space-y-5 pt-6 border-t border-[#071D49]/12 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9E7410]">
                    Business Name
                  </dt>
                  <dd className="mt-1 font-semibold text-[#071D49]">{BUSINESS.name}</dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9E7410]">
                    Address
                  </dt>
                  <dd className="mt-1 text-[#111111]/80 flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#D6A62E] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{BUSINESS.address}</span>
                  </dd>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9E7410]">
                      Phone
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={BUSINESS.phoneHref}
                        className="inline-flex items-center gap-2 font-semibold text-[#071D49] hover:text-[#9E7410] transition-colors tabular-nums"
                      >
                        <Phone className="w-4 h-4 text-[#D6A62E]" aria-hidden="true" />
                        <span>{BUSINESS.phoneDisplay}</span>
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9E7410]">
                      WhatsApp
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={generalWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-semibold text-[#071D49] hover:text-[#9E7410] transition-colors tabular-nums"
                      >
                        <MessageCircle className="w-4 h-4 text-[#D6A62E]" aria-hidden="true" />
                        <span>{BUSINESS.phoneDisplay}</span>
                      </a>
                    </dd>
                  </div>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9E7410]">
                    TikTok
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={BUSINESS.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#071D49] hover:text-[#9E7410] transition-colors"
                    >
                      <span>{BUSINESS.tiktokHandle}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#D6A62E]" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </dl>

              {/* Location Card (Search Link instead of unverified embedded pin) */}
              <div className="mt-8 p-5 bg-white border border-[#071D49]/10 rounded-sm">
                <p className="text-xs font-semibold text-[#071D49]">Visit Our Gujranwala Store</p>
                <p className="mt-1 text-xs text-[#111111]/65 leading-relaxed">
                  Open the address in Google Maps to confirm exact directions before visiting{' '}
                  {BUSINESS.shortAddress}.
                </p>
                <a
                  href={BUSINESS.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#071D49] border-b border-[#D6A62E] pb-0.5 hover:text-[#9E7410] transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#D6A62E]" aria-hidden="true" />
                  <span>Open Location in Google Maps</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-[#071D49]/10 rounded-sm p-6 sm:p-9">
                {submittedInquiry ? (
                  <div className="py-6 text-center">
                    <div className="w-12 h-12 rounded-sm bg-[#071D49] text-[#D6A62E] flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-3xl font-semibold text-[#071D49]">
                      Inquiry Prepared
                    </h3>
                    <p className="mt-3 text-sm text-[#111111]/75 max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="font-semibold">{submittedInquiry.fullName}</span>.
                      Because direct messaging ensures the fastest response for pricing and stock,
                      send this prepared inquiry to our team on WhatsApp now.
                    </p>

                    <div className="mt-6 max-w-md mx-auto p-4 bg-[#F7F8FA] border border-[#071D49]/10 rounded-sm text-left text-xs space-y-1.5 text-[#111111]/80">
                      <p>
                        <span className="font-semibold text-[#071D49]">Phone:</span>{' '}
                        {submittedInquiry.phone}
                      </p>
                      <p>
                        <span className="font-semibold text-[#071D49]">Category:</span>{' '}
                        {submittedInquiry.category}
                      </p>
                      <p>
                        <span className="font-semibold text-[#071D49]">Message:</span>{' '}
                        {submittedInquiry.message}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <a
                        href={buildFormWhatsAppUrl(submittedInquiry)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#D6A62E] text-[#071D49] text-sm font-semibold rounded-sm hover:bg-[#E6C15A] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedInquiry(null);
                          setForm(INITIAL_FORM);
                        }}
                        className="w-full sm:w-auto px-6 py-3 border border-[#071D49]/20 text-[#071D49] text-sm font-semibold rounded-sm hover:bg-[#F7F8FA] transition-colors whitespace-nowrap"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#071D49]">
                        Send a Product Inquiry
                      </h3>
                      <p className="mt-1 text-sm text-[#111111]/65">
                        Tell us what you are looking for and continue seamlessly on WhatsApp.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#071D49] mb-1.5"
                        >
                          Full Name <span className="text-[#9E7410]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, fullName: e.target.value }));
                            if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                          }}
                          placeholder="Your full name"
                          className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#111111] placeholder:text-[#111111]/40 focus:outline-none focus:ring-2 focus:ring-[#D6A62E] ${
                            errors.fullName ? 'border-red-600' : 'border-[#071D49]/20'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-[#071D49] mb-1.5"
                        >
                          Phone Number <span className="text-[#9E7410]">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, phone: e.target.value }));
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                          }}
                          placeholder="03XX XXXXXXX"
                          className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#111111] placeholder:text-[#111111]/40 focus:outline-none focus:ring-2 focus:ring-[#D6A62E] tabular-nums ${
                            errors.phone ? 'border-red-600' : 'border-[#071D49]/20'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#071D49] mb-1.5"
                        >
                          Email Address <span className="text-[#111111]/45 font-normal">(Optional)</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                          }}
                          placeholder="you@example.com"
                          className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#111111] placeholder:text-[#111111]/40 focus:outline-none focus:ring-2 focus:ring-[#D6A62E] ${
                            errors.email ? 'border-red-600' : 'border-[#071D49]/20'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-category"
                          className="block text-xs font-semibold text-[#071D49] mb-1.5"
                        >
                          Product Category
                        </label>
                        <select
                          id="contact-category"
                          value={form.category}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, category: e.target.value }))
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#071D49]/20 rounded-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#D6A62E]"
                        >
                          {CONTACT_CATEGORY_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#071D49] mb-1.5"
                      >
                        Your Message <span className="text-[#9E7410]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                        }}
                        placeholder="Share product names, quantities, room dimensions, or wholesale requirements..."
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#111111] placeholder:text-[#111111]/40 focus:outline-none focus:ring-2 focus:ring-[#D6A62E] resize-y ${
                          errors.message ? 'border-red-600' : 'border-[#071D49]/20'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-700">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#071D49] text-white text-sm font-semibold rounded-sm hover:bg-[#D6A62E] hover:text-[#071D49] transition-colors duration-200 whitespace-nowrap"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Inquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 16: FINAL CALL TO ACTION */}
      <section className="relative bg-[#041230] text-white py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <ShowroomImage
            src={IMAGES.bathroomSuite}
            alt="Luxury modern bathroom interior backdrop"
            fallbackVariant="showers"
            className="opacity-35"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#041230]/92 via-[#071D49]/85 to-[#041230]/92"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold text-white leading-[1.1]">
            Give Your Home the Quality &amp; Elegance It Deserves
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Explore premium tiles, sanitary ware, bathroom fittings, and kitchen solutions with
            IRFAN Sanitary.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#D6A62E] text-[#071D49] text-sm font-semibold rounded-sm hover:bg-[#E6C15A] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/35 text-white text-sm font-semibold rounded-sm hover:border-[#D6A62E] hover:text-[#E6C15A] transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Now: {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 17: FOOTER */}
      <footer className="bg-[#041230] text-white/80 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {/* Column 1: Business Information */}
            <div>
              <a href="#home" aria-label="IRFAN Sanitary Home">
                <BrandMark tone="light" />
              </a>
              <p className="mt-3 text-xs font-medium tracking-[0.08em] text-[#E6C15A]">
                {BUSINESS.tagline}
              </p>
              <p className="mt-3 text-sm text-white/65 leading-relaxed">
                Wholesale dealer offering curated tiles, sanitary ware, bathroom fittings, and
                modern kitchen solutions in Gujranwala.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#E6C15A] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'About Us', href: '#about' },
                  { label: 'Products', href: '#products' },
                  { label: 'Gallery', href: '#gallery' },
                  { label: 'Contact Us', href: '#contact' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-white/75 hover:text-[#E6C15A] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Product Categories */}
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#E6C15A] mb-4">
                Product Categories
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  'Tiles & Ceramics',
                  'Sanitary Ware',
                  'Bathroom Accessories',
                  'Kitchen Sinks',
                  'Kitchen Hoods',
                  'Bathroom Vanities',
                ].map((cat) => (
                  <li key={cat}>
                    <a
                      href="#products"
                      className="text-white/75 hover:text-[#E6C15A] transition-colors"
                    >
                      {cat}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact Information & Social Media */}
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#E6C15A] mb-4">
                Contact Information
              </h3>
              <ul className="space-y-3 text-sm text-white/75">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D6A62E] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.shortAddress}.</span>
                </li>
                <li>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2.5 hover:text-[#E6C15A] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#D6A62E] shrink-0" aria-hidden="true" />
                    <span>{BUSINESS.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={generalWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#E6C15A] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#D6A62E] shrink-0" aria-hidden="true" />
                    <span>WhatsApp Contact</span>
                  </a>
                </li>
              </ul>

              <div className="mt-5 pt-4 border-t border-white/10 text-xs space-y-1.5 text-white/65">
                <p>
                  Facebook:{' '}
                  <span className="text-white/85">Ask on WhatsApp for our official page</span>
                </p>
                <p>
                  TikTok:{' '}
                  <a
                    href={BUSINESS.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E6C15A] hover:underline"
                  >
                    {BUSINESS.tiktokHandle}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <p>&copy; 2026 {BUSINESS.name}. All Rights Reserved.</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setPolicyModal('privacy')}
                className="hover:text-[#E6C15A] transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setPolicyModal('terms')}
                className="hover:text-[#E6C15A] transition-colors"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (compact 52px anchor, accessible contrast) */}
      <a
        href={generalWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with IRFAN Sanitary on WhatsApp"
        className="fixed bottom-5 right-5 z-40 w-13 h-13 rounded-full bg-[#D6A62E] text-[#071D49] shadow-lg hover:bg-[#E6C15A] hover:scale-105 transition-all duration-200 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071D49]"
      >
        <MessageCircle className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
      </a>

      {/* Privacy Policy / Terms Modal */}
      {policyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041230]/80 backdrop-blur-xs"
          onClick={() => setPolicyModal(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
        >
          <div
            className="w-full max-w-lg bg-white rounded-sm p-6 sm:p-7 shadow-2xl border border-[#071D49]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#071D49]/10">
              <h3 id="policy-modal-title" className="font-display text-2xl font-semibold text-[#071D49]">
                {policyModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                aria-label="Close modal"
                className="p-1 text-[#111111]/60 hover:text-[#071D49]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm text-[#111111]/75 leading-relaxed">
              {policyModal === 'privacy' ? (
                <>
                  <p>
                    {BUSINESS.name} respects your privacy. Inquiry details entered on this website
                    are prepared locally on your device so you can share them directly with our team
                    via WhatsApp.
                  </p>
                  <p>
                    For questions about how your inquiries are handled, contact us directly at{' '}
                    {BUSINESS.phoneDisplay} or visit us at {BUSINESS.address}.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All product categories, finishes, and design concepts displayed on this website
                    are presented for informational and inquiry purposes. Actual stock, sizes, and
                    wholesale pricing are confirmed directly with {BUSINESS.name} prior to ordering.
                  </p>
                  <p>
                    Images marked as design inspiration illustrate contemporary interior styling
                    and do not constitute binding product specifications.
                  </p>
                </>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="px-5 py-2.5 bg-[#071D49] text-white text-sm font-semibold rounded-sm hover:bg-[#D6A62E] hover:text-[#071D49] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
