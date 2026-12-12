import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BRAND_CONFIG,
  MEDIA_ASSETS,
  buildWhatsAppUrl,
} from '../data/brandConfig';
import { PageView, SAMPLE_TESTIMONIALS } from '../data/catalog';
import { MediaFrame } from './MediaFrame';

interface HomeViewProps {
  onNavigate: (view: PageView) => void;
}

const FEATURED_DIVISIONS: {
  id: Exclude<PageView, 'home' | 'contact'>;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string;
  cta: string;
  image: string;
  alt: string;
}[] = [
  {
    id: 'culinary',
    number: '01',
    title: 'Mumtas Culinary',
    subtitle: 'Bespoke Baking & Event Catering',
    description:
      'From architectural wedding and birthday cakes to executive small chops platters, dessert boxes, and full-service celebration catering.',
    highlights: 'Cakes · Pastries · Small Chops · Corporate & Event Catering',
    cta: 'Explore Culinary',
    image: MEDIA_ASSETS.culinaryCake,
    alt: 'Two-tier champagne and blush buttercream celebration cake by Mumtas Culinary',
  },
  {
    id: 'beauty',
    number: '02',
    title: 'Mumtas Beauty',
    subtitle: 'Bridal, Traditional & Editorial Artistry',
    description:
      'Skin-first luxury makeup designed for Nigerian brides, traditional engagements, photoshoots, milestone birthdays, and private coaching.',
    highlights: 'Bridal · Traditional Glam · Soft & Full Glam · Private Sessions',
    cta: 'Explore Beauty',
    image: MEDIA_ASSETS.beautyBridal,
    alt: 'Luminous bridal soft glam makeup artistry by Mumtas Beauty',
  },
  {
    id: 'lip-studio',
    number: '03',
    title: 'Mumtas Lip Studio',
    subtitle: 'Indulgent Lip Care & Gloss Collections',
    description:
      'Cushiony non-sticky glosses, botanical lip oils, whipped West African shea balms, rose sugar scrubs, and keepsake gift rituals.',
    highlights: 'Lip Gloss · Lip Oil · Lip Balm · Scrubs, Masks & Gift Sets',
    cta: 'Shop Lip Studio',
    image: MEDIA_ASSETS.lipStudioCollection,
    alt: 'Mumtas Lip Studio glass lip gloss tubes, lip oil, balm, and rose sugar scrub on travertine',
  },
];

export function HomeView({ onNavigate }: HomeViewProps) {
  const conciergeWhatsApp = buildWhatsAppUrl(
    'Hello MUMTAS, I visited your website and would love to enquire about your Culinary, Beauty, or Lip Studio offerings.'
  );

  return (
    <div>
      {/* 1. LUXURY EDITORIAL HERO */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 pb-16 md:pt-14 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-center py-2 lg:py-6"
          >
            <p className="text-xs font-medium tracking-[0.14em] text-[#7E5F2F] mb-5">
              {BRAND_CONFIG.tagline}
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,4.3vw,4rem)] leading-[1.06] font-medium text-[#2C1B16] tracking-[-0.01em]">
              {BRAND_CONFIG.heroHeadline}
            </h1>
            <p className="mt-6 text-[15px] md:text-base leading-[1.7] text-[#5C433A] max-w-[46ch]">
              {BRAND_CONFIG.heroSupportingText}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('lip-studio')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-[#2C1B16] text-[#FAF6F1] hover:bg-[#422A23] transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Shop Lip Studio</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={conciergeWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#2C1B16] border border-[#2C1B16]/25 hover:border-[#2C1B16] hover:bg-[#F0E6D8]/50 transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>WhatsApp Concierge</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-[#2C1B16]/10 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#5C433A]">
              <span>Lagos Studio &amp; Event Hospitality</span>
              <span aria-hidden="true">·</span>
              <span>Nationwide Lip Studio Dispatch</span>
              <span aria-hidden="true">·</span>
              <a
                href={BRAND_CONFIG.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#7E5F2F] hover:text-[#2C1B16] transition-colors"
              >
                TikTok {BRAND_CONFIG.tiktokHandle}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <MediaFrame
              src={MEDIA_ASSETS.heroEditorial}
              alt="MUMTAS luxury lifestyle still life uniting bespoke celebration cake, champagne silk, and signature lip glosses"
              title="MUMTAS"
              subtitle={BRAND_CONFIG.tagline}
              aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[500px]"
              className="rounded-sm"
            />
          </motion.div>
        </div>
      </section>

      {/* 2. THE THREE FEATURED EXPERIENCES */}
      <section className="bg-[#F0E6D8]/55 border-y border-[#2C1B16]/8 py-20 md:py-24">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#7E5F2F] mb-3">
                The House of Mumtas
              </p>
              <h2 className="font-serif text-3xl md:text-[42px] leading-[1.12] font-medium text-[#2C1B16]">
                Three distinct crafts, one seamless aesthetic.
              </h2>
            </div>
            <p className="text-sm text-[#5C433A] max-w-[40ch] leading-relaxed">
              Whether hosting an intimate dinner, stepping into your bridal morning, or elevating
              your daily ritual, every division shares the same devotion to detail.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURED_DIVISIONS.map((div) => (
              <article
                key={div.id}
                className="group bg-[#FAF6F1] border border-[#2C1B16]/10 rounded-sm overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="overflow-hidden">
                  <MediaFrame
                    src={div.image}
                    alt={div.alt}
                    title={div.title}
                    aspectClass="aspect-[4/3]"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-[#7E5F2F] mb-2">
                    <span className="tabular-nums font-medium">{div.number}.</span>
                    <span>{div.subtitle}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#2C1B16]">
                    {div.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C433A] flex-1">
                    {div.description}
                  </p>
                  <p className="mt-4 pt-4 border-t border-[#2C1B16]/8 text-xs text-[#5C433A]/90">
                    {div.highlights}
                  </p>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onNavigate(div.id)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#2C1B16] hover:text-[#7E5F2F] transition-colors whitespace-nowrap"
                    >
                      <span>{div.cta}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT MUMTAS — BRAND STORY */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
            <div className="col-span-7">
              <MediaFrame
                src={MEDIA_ASSETS.beautyTraditional}
                alt="Nigerian traditional wedding makeup portrait by Mumtas Beauty"
                aspectClass="aspect-[3/4]"
                className="rounded-sm h-full"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <MediaFrame
                src={MEDIA_ASSETS.culinaryCatering}
                alt="Curated Nigerian small chops and luxury pastry catering spread"
                aspectClass="aspect-[4/3]"
                className="rounded-sm"
              />
              <div className="flex-1 bg-[#F0E6D8] border border-[#2C1B16]/8 rounded-sm p-5 flex flex-col justify-between">
                <p className="text-xs text-[#7E5F2F] tracking-[0.12em]">Our Philosophy</p>
                <p className="font-serif italic text-xl leading-snug text-[#2C1B16] mt-3">
                  “Luxury lives in how a celebration tastes, how your skin glows, and the quiet
                  joy of details done properly.”
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#7E5F2F]">
              About Mumtas
            </p>
            <h2 className="font-serif text-3xl md:text-[42px] leading-[1.12] font-medium text-[#2C1B16]">
              Crafted for women and hosts who cherish beauty in every detail.
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#5C433A]">
              Born in Nigeria out of a deep passion for hospitality and self-expression, MUMTAS
              was founded on a simple conviction: life’s milestone moments deserve artistry
              without compromise. Rather than separating the sweetness of celebration from the
              confidence of personal beauty, we brought both worlds together inside one warm,
              editorial lifestyle house.
            </p>
            <p className="text-[15px] leading-[1.75] text-[#5C433A]">
              In our kitchen, cakes are baked from scratch in small batches and catering spreads
              honour rich Nigerian flavours with modern presentation. In our beauty studio, every
              brushstroke celebrates luminous, natural skin. In our lip studio, each gloss, oil,
              and balm is formulated to feel as indulgent as it looks.
            </p>

            <div className="pt-6 border-t border-[#2C1B16]/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-serif text-xl font-medium text-[#2C1B16]">Made Fresh</p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C433A]">
                  Small-batch bakes and freshly prepared event menus tailored to your guest list.
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-medium text-[#2C1B16]">Skin-First Glam</p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C433A]">
                  Humidity-resilient, undertone-true artistry created for Nigerian complexions.
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-medium text-[#2C1B16]">Daily Ritual</p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C433A]">
                  Botanical-rich lip care infused with West African shea, squalane, and jojoba.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SAMPLE CLIENT TESTIMONIALS & CONCIERGE INVITATION */}
      <section className="bg-[#F0E6D8]/45 border-t border-[#2C1B16]/8 py-20 md:py-24">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#7E5F2F] mb-2">
                Client Reflections · Illustrative Sample Reviews
              </p>
              <h2 className="font-serif text-3xl md:text-[40px] leading-[1.12] font-medium text-[#2C1B16]">
                Moments styled &amp; catered by Mumtas.
              </h2>
            </div>
            <p className="text-xs text-[#5C433A] max-w-[38ch]">
              The stories below are clearly labelled sample testimonials illustrating typical
              Mumtas client experiences across Lagos and Abuja.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="bg-[#FAF6F1] border border-[#2C1B16]/10 rounded-sm p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#7E5F2F] mb-4">
                    <span>{item.division}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#5C433A]">{item.city}</span>
                  </div>
                  <blockquote className="font-serif text-xl leading-relaxed text-[#2C1B16]">
                    “{item.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-6 pt-4 border-t border-[#2C1B16]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#2C1B16]">
                    {item.name} · <span className="font-normal text-[#5C433A]">{item.role}</span>
                  </span>
                  <span className="text-[#7E5F2F]">{item.outcome}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Unified Concierge CTA Band */}
          <div className="mt-16 pt-14 border-t border-[#2C1B16]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h3 className="font-serif text-3xl md:text-4xl font-medium text-[#2C1B16]">
                Planning a celebration or curating your beauty routine?
              </h3>
              <p className="mt-3 text-sm text-[#5C433A] leading-relaxed">
                Reach our concierge directly on WhatsApp ({BRAND_CONFIG.whatsappDisplay}) or send
                an inquiry through our booking desk.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 text-sm font-medium bg-[#2C1B16] text-[#FAF6F1] hover:bg-[#422A23] transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[44px]"
              >
                Open Booking &amp; Inquiry Desk
              </button>
              <a
                href={conciergeWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#2C1B16] border border-[#2C1B16]/25 hover:border-[#2C1B16] transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
