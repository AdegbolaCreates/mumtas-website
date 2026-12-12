import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../data/brandConfig';

export type InquiryTab = 'catering' | 'makeup' | 'product' | 'general';

interface ContactBookingViewProps {
  initialTab?: InquiryTab;
  prefilledSubject?: string;
}

interface PreparedSubmission {
  tabLabel: string;
  summaryLines: string[];
  whatsappUrl: string;
}

const TABS: { id: InquiryTab; label: string }[] = [
  { id: 'catering', label: 'Catering & Cake' },
  { id: 'makeup', label: 'Makeup Booking' },
  { id: 'product', label: 'Lip Product Inquiry' },
  { id: 'general', label: 'General Contact' },
];

export function ContactBookingView({
  initialTab = 'catering',
  prefilledSubject = '',
}: ContactBookingViewProps) {
  const [activeTab, setActiveTab] = useState<InquiryTab>(initialTab);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [serviceOrItem, setServiceOrItem] = useState(prefilledSubject);
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [prepared, setPrepared] = useState<PreparedSubmission | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
    if (prefilledSubject) {
      setServiceOrItem(prefilledSubject);
    }
    setPrepared(null);
    setErrors({});
  }, [initialTab, prefilledSubject]);

  const handleTabSwitch = (tab: InquiryTab) => {
    setActiveTab(tab);
    setErrors({});
    setPrepared(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!phone.trim() && !email.trim()) {
      nextErrors.phone = 'Please provide a WhatsApp phone number or email address.';
    }
    if ((activeTab === 'catering' || activeTab === 'makeup') && !eventDate.trim()) {
      nextErrors.eventDate = 'Please select your preferred event or appointment date.';
    }
    if (!details.trim() || details.trim().length < 10) {
      nextErrors.details = 'Please share a brief note (at least 10 characters) so we can assist you.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    const tabLabel = TABS.find((t) => t.id === activeTab)?.label || 'Inquiry';
    const summaryLines: string[] = [
      `Inquiry Type: ${tabLabel}`,
      `Client Name: ${name.trim()}`,
    ];

    if (phone.trim()) summaryLines.push(`Phone / WhatsApp: ${phone.trim()}`);
    if (email.trim()) summaryLines.push(`Email: ${email.trim()}`);
    if (serviceOrItem.trim()) summaryLines.push(`Selected Service / Product: ${serviceOrItem.trim()}`);
    if (eventDate.trim()) summaryLines.push(`Preferred Date: ${eventDate.trim()}`);
    if (activeTab === 'catering' && guestCount.trim()) {
      summaryLines.push(`Estimated Guests / Quantity: ${guestCount.trim()}`);
    }
    if (location.trim()) summaryLines.push(`Location / Delivery Area: ${location.trim()}`);
    summaryLines.push(`Notes: ${details.trim()}`);

    const whatsappMessage = `Hello MUMTAS Concierge,\n\n${summaryLines.join('\n')}`;

    setPrepared({
      tabLabel,
      summaryLines,
      whatsappUrl: buildWhatsAppUrl(whatsappMessage),
    });
  };

  const quickWhatsAppChannels = [
    {
      title: 'Catering & Cake Orders',
      subtitle: 'Custom cakes, dessert boxes, small chops & event spreads',
      url: buildWhatsAppUrl(
        'Hello MUMTAS Culinary, I would like to enquire about a cake or event catering order.'
      ),
    },
    {
      title: 'Makeup Artistry Bookings',
      subtitle: 'Bridal, traditional engagement, birthday & photoshoot glam',
      url: buildWhatsAppUrl(
        'Hello MUMTAS Beauty, I would like to book a makeup artistry session.'
      ),
    },
    {
      title: 'Lip Studio Product Enquiries',
      subtitle: 'Shade advice, gift boxes, stock & nationwide delivery',
      url: buildWhatsAppUrl(
        'Hello MUMTAS Lip Studio, I would like to enquire about your lip glosses, oils, balms, or gift sets.'
      ),
    },
    {
      title: 'General Customer Support',
      subtitle: 'Speak directly with the MUMTAS lifestyle concierge',
      url: buildWhatsAppUrl(
        'Hello MUMTAS, I have a general enquiry and would love to speak with customer support.'
      ),
    },
  ];

  return (
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-12 md:py-20">
      {/* Header */}
      <div className="max-w-2xl mb-12 md:mb-16">
        <p className="text-xs font-medium tracking-[0.14em] text-[#7E5F2F] mb-3">
          Concierge &amp; Reservations
        </p>
        <h1 className="font-serif text-[clamp(2.35rem,4vw,3.75rem)] leading-[1.08] font-medium text-[#2C1B16]">
          Contact &amp; Booking Desk
        </h1>
        <p className="mt-4 text-[15px] leading-[1.7] text-[#5C433A]">
          Start a bespoke catering order, reserve your makeup date, or ask about our Lip Studio
          shades. Connect directly via WhatsApp or prepare a structured inquiry below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Direct WhatsApp & Social Channels */}
        <aside className="lg:col-span-5 space-y-8">
          <div className="bg-[#F0E6D8]/60 border border-[#2C1B16]/10 rounded-sm p-6 sm:p-7">
            <p className="text-xs font-medium tracking-[0.14em] text-[#7E5F2F] mb-2">
              Instant WhatsApp Concierge
            </p>
            <h2 className="font-serif text-2xl font-medium text-[#2C1B16]">
              {BRAND_CONFIG.whatsappDisplay}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#5C433A]">
              Choose a department below to open WhatsApp with a tailored pre-filled message.
            </p>

            <div className="mt-5 divide-y divide-[#2C1B16]/10">
              {quickWhatsAppChannels.map((channel) => (
                <a
                  key={channel.title}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 flex items-center justify-between gap-4 group"
                >
                  <div>
                    <p className="text-sm font-medium text-[#2C1B16] group-hover:text-[#7E5F2F] transition-colors">
                      {channel.title}
                    </p>
                    <p className="text-xs text-[#5C433A] mt-0.5">{channel.subtitle}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#7E5F2F] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="border-t border-[#2C1B16]/10 pt-6 space-y-4 text-sm">
            <h3 className="font-serif text-2xl font-medium text-[#2C1B16]">
              Studio &amp; Social Channels
            </h3>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs text-[#7E5F2F]">TikTok</dt>
                <dd className="mt-0.5">
                  <a
                    href={BRAND_CONFIG.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#2C1B16] hover:text-[#7E5F2F] transition-colors"
                  >
                    <span>{BRAND_CONFIG.tiktokHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#7E5F2F]">Instagram (Placeholder)</dt>
                <dd className="mt-0.5">
                  <a
                    href={BRAND_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#5C433A] hover:text-[#2C1B16] transition-colors"
                  >
                    <span>{BRAND_CONFIG.instagramHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#7E5F2F]">Email (Placeholder)</dt>
                <dd className="mt-0.5">
                  <a
                    href={`mailto:${BRAND_CONFIG.email}`}
                    className="text-[#5C433A] hover:text-[#2C1B16] transition-colors"
                  >
                    {BRAND_CONFIG.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#7E5F2F]">Operating Hours</dt>
                <dd className="mt-0.5 text-[#5C433A]">{BRAND_CONFIG.hours}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#7E5F2F]">Service Area</dt>
                <dd className="mt-0.5 text-[#5C433A]">{BRAND_CONFIG.location}</dd>
              </div>
            </dl>
          </div>
        </aside>

        {/* Right Column: Interactive Tabbed Inquiry Forms */}
        <div className="lg:col-span-7 bg-[#FAF6F1] border border-[#2C1B16]/12 rounded-sm p-6 sm:p-8">
          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F0E6D8]/70 border border-[#2C1B16]/10 rounded-sm mb-7"
            role="tablist"
            aria-label="Choose inquiry form"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTabSwitch(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                    active
                      ? 'bg-[#2C1B16] text-[#FAF6F1]'
                      : 'text-[#5C433A] hover:text-[#2C1B16]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {prepared ? (
            <div className="space-y-6 py-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#7E5F2F] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[#2C1B16]">
                    Your {prepared.tabLabel} Summary Is Ready
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5C433A] leading-relaxed">
                    This frontend form does not automatically process payments or lock dates on a
                    server. Send your prepared summary directly to our WhatsApp concierge below
                    to confirm availability and pricing.
                  </p>
                </div>
              </div>

              <div className="bg-[#F0E6D8]/55 border border-[#2C1B16]/10 rounded-sm p-5 space-y-1.5 text-xs text-[#2C1B16]">
                {prepared.summaryLines.map((line) => (
                  <p key={line} className="leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={prepared.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#2C1B16] text-[#FAF6F1] hover:bg-[#422A23] transition-colors rounded-sm min-h-[44px]"
                >
                  <span>Send Inquiry via WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setPrepared(null)}
                  className="px-5 py-3.5 text-sm font-medium text-[#2C1B16] border border-[#2C1B16]/20 hover:border-[#2C1B16] transition-colors rounded-sm min-h-[44px]"
                >
                  Edit Details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <h2 className="font-serif text-2xl font-medium text-[#2C1B16]">
                  {activeTab === 'catering' && 'Catering & Cake Order Inquiry'}
                  {activeTab === 'makeup' && 'Makeup Artistry Booking Request'}
                  {activeTab === 'product' && 'Lip Studio Product & Gifting Inquiry'}
                  {activeTab === 'general' && 'Send a Message to Mumtas'}
                </h2>
                <p className="mt-1 text-xs text-[#5C433A]">
                  Complete the fields below to generate a clean, ready-to-send booking or order
                  brief for our WhatsApp concierge.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#2C1B16] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Amina Balogun"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F1] border border-[#2C1B16]/20 rounded-sm text-[#2C1B16] placeholder:text-[#5C433A]/55"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[#9B2C2C]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-medium text-[#2C1B16] mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +234 800 000 0000"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F1] border border-[#2C1B16]/20 rounded-sm text-[#2C1B16] placeholder:text-[#5C433A]/55"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#9B2C2C]" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#2C1B16] mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F1] border border-[#2C1B16]/20 rounded-sm text-[#2C1B16] placeholder:text-[#5C433A]/55"
                  />
                </div>

                {(activeTab === 'catering' || activeTab === 'makeup') ? (
                  <div>
                    <label htmlFor="contact-date" className="block text-xs font-medium text-[#2C1B16] mb-1.5">
                      Event / Appointment Date *
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F1] border border-[#2C1B16]/20 rounded-sm text-[#2C1B16]"
                    />
                    {errors.eventDate && (
                      <p className="mt-1 text-xs text-[#9B2C2C]" role="alert">
                        {errors.eventDate}
                      </p>
                    )}
                  </div>
                ) : (
                  <div>
                    <label htmlFor="contact-location" className="block text-xs font-medium text-[#2C1B16] mb-1.5">
                      City / Delivery Location
                    </label>
                    <input
                      id="contact-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Lekki, Lagos or Wuse II, Abuja"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F1] border border-[#2C1B16]/20 rounded-sm text-[#2C1B16] placeholder:text-[#5C433A]/55"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-item" className="block text-xs font-medium text-[#2C1B16] mb-1.5">
                    {activeTab === 'catering' && 'Cake or Catering Package'}
                    {activeTab === 'makeup' && 'Makeup Service Package'}
                    {activeTab === 'product' && 'Lip Studio Product or Shade'}
                    {activeTab === 'general' && 'Subject'}
                  </label>
                  <input
                    id="contact-item"
                    type="text"
                    value={serviceOrItem}
                    onChange={(e) => setServiceOrItem(e.target.value)}
                    placeholder={
                      activeTab === 'catering'
                        ? 'e.g. 2-Tier Birthday Cake + Small Chops'
                        : activeTab === 'makeup'
                        ? 'e.g. Traditional Wedding Glam'
                        : activeTab === 'product'
                        ? 'e.g. Velvet Silk Gloss / Gift Ritual Box'
                        : 'e.g. Collaboration or Event Package'
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F1] border border-[#2C1B16]/20 rounded-sm text-[#2C1B16] placeholder:text-[#5C433A]/55"
                  />
                </div>

                {activeTab === 'catering' ? (
                  <div>
                    <label htmlFor="contact-guests" className="block text-xs font-medium text-[#2C1B16] mb-1.5">
                      Estimated Guests / Trays
                    </label>
                    <input
                      id="contact-guests"
                      type="text"
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      placeholder="e.g. 50 guests or 3 platters"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F1] border border-[#2C1B16]/20 rounded-sm text-[#2C1B16] placeholder:text-[#5C433A]/55"
                    />
                  </div>
                ) : activeTab === 'makeup' ? (
                  <div>
                    <label htmlFor="contact-venue" className="block text-xs font-medium text-[#2C1B16] mb-1.5">
                      Studio or Home Service Location
                    </label>
                    <input
                      id="contact-venue"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Studio session or Home service in VI"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F1] border border-[#2C1B16]/20 rounded-sm text-[#2C1B16] placeholder:text-[#5C433A]/55"
                    />
                  </div>
                ) : (
                  <div className="hidden sm:block" />
                )}
              </div>

              <div>
                <label htmlFor="contact-details" className="block text-xs font-medium text-[#2C1B16] mb-1.5">
                  {activeTab === 'catering'
                    ? 'Flavours, Theme & Event Notes *'
                    : activeTab === 'makeup'
                    ? 'Look Inspiration, Ready-By Time & Notes *'
                    : 'Your Message & Details *'}
                </label>
                <textarea
                  id="contact-details"
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share your vision, preferred flavours or glam style, delivery needs, or questions..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F1] border border-[#2C1B16]/20 rounded-sm text-[#2C1B16] placeholder:text-[#5C433A]/55 resize-y"
                />
                {errors.details && (
                  <p className="mt-1 text-xs text-[#9B2C2C]" role="alert">
                    {errors.details}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="px-6 py-3.5 text-sm font-medium bg-[#2C1B16] text-[#FAF6F1] hover:bg-[#422A23] transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  Prepare Inquiry for WhatsApp
                </button>
                <p className="text-[11px] text-[#5C433A] max-w-[34ch]">
                  Bookings and orders are finalised directly with our team on WhatsApp—no
                  payment is taken on this form.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
