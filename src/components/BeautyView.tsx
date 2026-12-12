import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useState } from 'react';
import {
  BRAND_CONFIG,
  MEDIA_ASSETS,
  buildWhatsAppUrl,
  formatNaira,
} from '../data/brandConfig';
import {
  BEAUTY_PORTFOLIO,
  BEAUTY_SERVICES,
  BeautyService,
  SAMPLE_TESTIMONIALS,
} from '../data/catalog';
import { MediaFrame } from './MediaFrame';

interface BeautyViewProps {
  onBookService: (serviceName: string) => void;
}

type BeautyFilter = 'All' | 'Bridal' | 'Glam & Events' | 'Editorial & Personal';

const FILTERS: BeautyFilter[] = [
  'All',
  'Bridal',
  'Glam & Events',
  'Editorial & Personal',
];

export function BeautyView({ onBookService }: BeautyViewProps) {
  const [selectedFilter, setSelectedFilter] = useState<BeautyFilter>('All');

  const filteredServices =
    selectedFilter === 'All'
      ? BEAUTY_SERVICES
      : BEAUTY_SERVICES.filter((service) => service.category === selectedFilter);

  const beautyTestimonials = SAMPLE_TESTIMONIALS.filter(
    (t) => t.division === 'Mumtas Beauty' || t.id === 'test-4'
  );

  const generalBookingWhatsApp = buildWhatsAppUrl(
    'Hello MUMTAS Beauty, I would like to book a makeup appointment. Please share your available dates and studio/home-service details.'
  );

  const buildServiceWhatsApp = (service: BeautyService) =>
    buildWhatsAppUrl(
      `Hello MUMTAS Beauty, I would like to book "${service.name}" (${formatNaira(
        service.price
      )}). Please let me know your availability for my event date.`
    );

  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.14em] text-[#7E5F2F] mb-4">
              Division 02 · Professional Makeup Artistry
            </p>
            <h1 className="font-serif text-[clamp(2.35rem,4vw,3.75rem)] leading-[1.08] font-medium text-[#2C1B16]">
              Mumtas Beauty
            </h1>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#5C433A] max-w-[44ch]">
              Timeless bridal radiance, regal traditional engagement glam, editorial photoshoots,
              and private makeup lessons—tailored for luminous skin that feels weightless and
              photographs effortlessly.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={generalBookingWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#2C1B16] text-[#FAF6F1] hover:bg-[#422A23] transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Book via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => onBookService('Bridal / Event Makeup Inquiry')}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#2C1B16] border border-[#2C1B16]/25 hover:border-[#2C1B16] hover:bg-[#F0E6D8]/50 transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Makeup Booking Form</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-[#2C1B16]/10 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#5C433A]">
              <span>Studio &amp; On-Location Bookings</span>
              <span aria-hidden="true">·</span>
              <span>Bridal Travel Across Nigeria</span>
              <span aria-hidden="true">·</span>
              <a
                href={BRAND_CONFIG.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#7E5F2F] hover:text-[#2C1B16] transition-colors"
              >
                Watch Looks on TikTok {BRAND_CONFIG.tiktokHandle}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <MediaFrame
              src={MEDIA_ASSETS.beautyBridal}
              alt="Luminous Nigerian bridal soft glam makeup by Mumtas Beauty"
              title="Bridal Soft Glam"
              aspectClass="aspect-[3/4]"
              className="rounded-sm h-full"
            />
            <MediaFrame
              src={MEDIA_ASSETS.beautyTraditional}
              alt="Nigerian traditional wedding full glam with champagne blush gele"
              title="Traditional Glam"
              aspectClass="aspect-[3/4]"
              className="rounded-sm h-full"
            />
          </div>
        </div>
      </section>

      {/* Services & Pricing Packages */}
      <section className="bg-[#F0E6D8]/50 border-y border-[#2C1B16]/8 py-16 md:py-24">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#7E5F2F] mb-2">
                Service Menu &amp; Packages
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#2C1B16]">
                Artistry tailored to every occasion.
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FAF6F1] border border-[#2C1B16]/10 rounded-sm"
              role="tablist"
              aria-label="Filter makeup services"
            >
              {FILTERS.map((filter) => {
                const active = selectedFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedFilter(filter)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                      active
                        ? 'bg-[#2C1B16] text-[#FAF6F1]'
                        : 'text-[#5C433A] hover:text-[#2C1B16] hover:bg-[#F0E6D8]/60'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="bg-[#FAF6F1] border border-[#2C1B16]/10 rounded-sm p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#7E5F2F] mb-2">
                    <span>{service.category}</span>
                    <span className="text-[#5C433A]">{service.duration}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-medium text-[#2C1B16] leading-snug">
                    {service.name}
                  </h3>

                  <p className="mt-3 text-xl font-semibold text-[#2C1B16] tabular-nums">
                    {formatNaira(service.price)}
                    <span className="text-xs font-normal text-[#5C433A] ml-1.5">
                      guide rate
                    </span>
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#5C433A]">
                    {service.description}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-[#2C1B16]/8 space-y-2">
                    {service.includes.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-start gap-2 text-xs text-[#5C433A]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#7E5F2F] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-[#2C1B16]/8 flex flex-wrap items-center gap-2.5">
                  <a
                    href={buildServiceWhatsApp(service)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium bg-[#2C1B16] text-[#FAF6F1] hover:bg-[#422A23] transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[40px]"
                  >
                    <span>Book on WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onBookService(service.name)}
                    className="inline-flex items-center px-3.5 py-2.5 text-xs font-medium text-[#2C1B16] border border-[#2C1B16]/20 hover:border-[#2C1B16] transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[40px]"
                  >
                    Request Date
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Showcase & Beauty Client Stories */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#7E5F2F] mb-2">
              Artistry Portfolio
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#2C1B16]">
              Signature looks &amp; tone studies.
            </h2>
          </div>
          <a
            href={BRAND_CONFIG.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7E5F2F] hover:text-[#2C1B16] transition-colors whitespace-nowrap"
          >
            <span>See live transformations on TikTok {BRAND_CONFIG.tiktokHandle}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BEAUTY_PORTFOLIO.map((look) => (
            <article
              key={look.id}
              className="bg-[#FAF6F1] border border-[#2C1B16]/10 rounded-sm overflow-hidden flex flex-col"
            >
              {look.image ? (
                <MediaFrame
                  src={look.image}
                  alt={look.title}
                  aspectClass="aspect-[3/4]"
                />
              ) : (
                <div
                  className="aspect-[3/4] p-6 flex flex-col justify-between border-b border-[#2C1B16]/8"
                  style={{
                    background: `linear-gradient(160deg, ${look.palette[2]} 0%, #F0E6D8 55%, ${look.palette[1]}40 100%)`,
                  }}
                >
                  <p className="text-xs text-[#5C433A]">{look.occasion}</p>
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      {look.palette.map((swatch) => (
                        <span
                          key={swatch}
                          className="w-6 h-6 rounded-full border border-[#2C1B16]/15"
                          style={{ backgroundColor: swatch }}
                        />
                      ))}
                    </div>
                    <p className="font-serif text-2xl text-[#2C1B16] leading-snug">
                      {look.title}
                    </p>
                    <p className="mt-1 text-xs text-[#7E5F2F]">{look.style}</p>
                  </div>
                </div>
              )}

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] text-[#7E5F2F]">{look.style}</p>
                  <h3 className="font-serif text-xl font-medium text-[#2C1B16] mt-0.5">
                    {look.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C433A]">
                    {look.notes}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#2C1B16]/8 text-[11px] text-[#5C433A]">
                  {look.occasion}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Adjacent Beauty Testimonials */}
        <div className="mt-16 pt-12 border-t border-[#2C1B16]/10">
          <p className="text-xs font-medium tracking-[0.14em] text-[#7E5F2F] mb-6">
            Sample Bridal &amp; Glam Reviews
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {beautyTestimonials.map((t) => (
              <figure
                key={t.id}
                className="bg-[#F0E6D8]/45 border border-[#2C1B16]/10 rounded-sm p-6"
              >
                <blockquote className="font-serif text-xl leading-relaxed text-[#2C1B16]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-4 text-xs text-[#5C433A]">
                  <span className="font-semibold text-[#2C1B16]">{t.name}</span> · {t.role} ·{' '}
                  {t.city}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
