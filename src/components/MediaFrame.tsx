import { useState } from 'react';
import { LipProduct } from '../data/catalog';

interface MediaFrameProps {
  src?: string;
  alt: string;
  title?: string;
  subtitle?: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  accentBg?: string;
}

export function MediaFrame({
  src,
  alt,
  title,
  subtitle,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  accentBg = '#F0E6D8',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative overflow-hidden flex flex-col items-center justify-center p-8 text-center ${aspectClass} ${className}`}
        style={{
          background: `radial-gradient(circle at 30% 25%, #FAF6F1 0%, ${accentBg} 70%, #E5D6C3 100%)`,
        }}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-px bg-[#B5925B]/60 mb-4" />
        <p className="font-serif text-2xl text-[#2C1B16] tracking-wide">
          {title || 'MUMTAS'}
        </p>
        {subtitle && (
          <p className="mt-2 text-xs text-[#5C433A] max-w-[26ch] leading-relaxed">
            {subtitle}
          </p>
        )}
        <div className="w-12 h-px bg-[#B5925B]/60 mt-4" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F0E6D8] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
      />
    </div>
  );
}

interface LipProductStudioVisualProps {
  product: LipProduct;
  shadeHex: string;
  shadeName: string;
  aspectClass?: string;
}

export function LipProductStudioVisual({
  product,
  shadeHex,
  shadeName,
  aspectClass = 'aspect-[4/3]',
}: LipProductStudioVisualProps) {
  const uid = `${product.id}-${shadeName.replace(/[^a-z0-9]/gi, '').toLowerCase()}`;

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center ${aspectClass}`}
      style={{
        background:
          'linear-gradient(155deg, #F6EFE6 0%, #EDE2D4 55%, #E6D6C5 100%)',
      }}
      role="img"
      aria-label={`${product.name} in shade ${shadeName}`}
    >
      {/* Subtle architectural travertine plinth shadow */}
      <div
        className="absolute bottom-0 inset-x-0 h-[28%] border-t border-[#2C1B16]/6"
        style={{
          background: 'linear-gradient(180deg, #E7DAC9 0%, #DFCFBC 100%)',
        }}
      />
      <div
        className="absolute bottom-[25%] w-36 h-4 rounded-full blur-md opacity-25"
        style={{ backgroundColor: '#2C1B16' }}
      />

      <svg
        viewBox="0 0 280 210"
        className="relative z-10 w-[84%] h-[84%] drop-shadow-[0_12px_18px_rgba(44,27,22,0.12)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`gold-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9A7842" />
            <stop offset="32%" stopColor="#D6BA8A" />
            <stop offset="65%" stopColor="#B89458" />
            <stop offset="100%" stopColor="#856534" />
          </linearGradient>
          <linearGradient id={`shade-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={shadeHex} stopOpacity="0.88" />
            <stop offset="35%" stopColor={shadeHex} stopOpacity="1" />
            <stop offset="72%" stopColor={shadeHex} stopOpacity="0.92" />
            <stop offset="100%" stopColor="#2C1B16" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.12" />
            <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {product.packagingType === 'gloss-tube' && (
          <g>
            {/* Main sleek glass gloss tube */}
            <rect x="92" y="24" width="38" height="44" rx="4" fill={`url(#gold-${uid})`} />
            <rect x="94" y="68" width="34" height="5" fill="#C9AE7E" />
            <rect x="91" y="73" width="40" height="106" rx="8" fill="#FAF6F1" fillOpacity="0.55" stroke="#FFFFFF" strokeOpacity="0.7" />
            <rect x="95" y="78" width="32" height="94" rx="5" fill={`url(#shade-${uid})`} />
            <rect x="95" y="78" width="32" height="94" rx="5" fill={`url(#glass-${uid})`} />
            <rect x="100" y="84" width="4" height="80" rx="2" fill="#FFFFFF" fillOpacity="0.45" />
            {/* Secondary wand resting beside */}
            <rect x="154" y="135" width="34" height="44" rx="4" fill={`url(#gold-${uid})`} />
            <rect x="169" y="62" width="4" height="74" rx="2" fill="#EFE8DE" stroke="#D5C7B6" strokeWidth="0.6" />
            <ellipse cx="171" cy="54" rx="6.5" ry="12" fill={shadeHex} />
            <ellipse cx="169" cy="51" rx="2" ry="5" fill="#FFFFFF" fillOpacity="0.4" />
            {/* Subtle monogram */}
            <text x="111" y="131" textAnchor="middle" fill="#FAF6F1" fontSize="6.5" letterSpacing="2" fontFamily="Cormorant Garamond, serif" opacity="0.9">
              MUMTAS
            </text>
          </g>
        )}

        {product.packagingType === 'oil-bottle' && (
          <g>
            {/* Amber luxury lip oil flacon */}
            <rect x="118" y="28" width="44" height="44" rx="4" fill={`url(#gold-${uid})`} />
            <rect x="122" y="72" width="36" height="6" fill="#C9AE7E" />
            <rect x="112" y="78" width="56" height="100" rx="10" fill="#FAF6F1" fillOpacity="0.5" stroke="#FFFFFF" strokeOpacity="0.75" />
            <rect x="117" y="84" width="46" height="86" rx="6" fill={`url(#shade-${uid})`} />
            <rect x="117" y="84" width="46" height="86" rx="6" fill={`url(#glass-${uid})`} />
            {/* Suspended plush doe-foot inside translucent oil */}
            <rect x="138" y="84" width="4" height="58" fill="#FAF6F1" fillOpacity="0.45" />
            <ellipse cx="140" cy="146" rx="6.5" ry="10" fill="#FAF6F1" fillOpacity="0.55" />
            <rect x="123" y="90" width="5" height="72" rx="2.5" fill="#FFFFFF" fillOpacity="0.42" />
            <text x="140" y="122" textAnchor="middle" fill="#FAF6F1" fontSize="7" letterSpacing="2.2" fontFamily="Cormorant Garamond, serif">
              MUMTAS
            </text>
          </g>
        )}

        {(product.packagingType === 'balm-jar' ||
          product.packagingType === 'scrub-jar' ||
          product.packagingType === 'mask-jar') && (
          <g>
            {/* Luxury frosted glass cosmetic jar */}
            <rect x="78" y="76" width="124" height="24" rx="5" fill={`url(#gold-${uid})`} />
            <rect x="82" y="100" width="116" height="4" fill="#9A7842" fillOpacity="0.4" />
            <rect x="76" y="104" width="128" height="74" rx="12" fill="#FAF6F1" fillOpacity="0.65" stroke="#FFFFFF" strokeOpacity="0.8" />
            <rect x="83" y="110" width="114" height="60" rx="8" fill={`url(#shade-${uid})`} />
            <rect x="83" y="110" width="114" height="60" rx="8" fill={`url(#glass-${uid})`} />
            {product.packagingType === 'scrub-jar' && (
              <g fill="#FAF6F1" fillOpacity="0.38">
                <circle cx="102" cy="126" r="1.6" />
                <circle cx="118" cy="144" r="1.4" />
                <circle cx="136" cy="128" r="1.8" />
                <circle cx="154" cy="148" r="1.5" />
                <circle cx="172" cy="132" r="1.6" />
                <circle cx="128" cy="156" r="1.4" />
                <circle cx="164" cy="158" r="1.5" />
                <circle cx="108" cy="152" r="1.3" />
              </g>
            )}
            <rect x="90" y="116" width="8" height="48" rx="4" fill="#FFFFFF" fillOpacity="0.35" />
            <text x="140" y="144" textAnchor="middle" fill="#FAF6F1" fontSize="8.5" letterSpacing="3" fontFamily="Cormorant Garamond, serif">
              MUMTAS
            </text>
          </g>
        )}

        {product.packagingType === 'gift-box' && (
          <g>
            {/* Keepsake champagne gift box + companion tube */}
            <rect x="52" y="76" width="144" height="102" rx="6" fill="#FAF6F1" stroke="#D9C8B4" strokeWidth="1.2" />
            <rect x="48" y="62" width="152" height="24" rx="4" fill="#F0E6D8" stroke="#D4C0A8" strokeWidth="1.2" />
            {/* Gold satin ribbon */}
            <rect x="116" y="62" width="16" height="116" fill={`url(#gold-${uid})`} />
            <rect x="52" y="118" width="144" height="12" fill={`url(#gold-${uid})`} fillOpacity="0.88" />
            {/* Companion gloss beside box */}
            <rect x="206" y="64" width="28" height="32" rx="3" fill={`url(#gold-${uid})`} />
            <rect x="205" y="96" width="30" height="82" rx="6" fill="#FAF6F1" fillOpacity="0.6" stroke="#FFFFFF" />
            <rect x="208" y="100" width="24" height="72" rx="4" fill={`url(#shade-${uid})`} />
            <rect x="208" y="100" width="24" height="72" rx="4" fill={`url(#glass-${uid})`} />
            <text x="124" y="104" textAnchor="middle" fill="#2C1B16" fontSize="8.5" letterSpacing="3" fontFamily="Cormorant Garamond, serif">
              MUMTAS
            </text>
          </g>
        )}
      </svg>

      {/* Quiet bottom-right shade indicator */}
      <div className="absolute bottom-3 right-3.5 z-10 flex items-center gap-2 text-[11px] text-[#5C433A]">
        <span
          className="w-3 h-3 rounded-full border border-[#2C1B16]/20 shrink-0"
          style={{ backgroundColor: shadeHex }}
        />
        <span className="font-medium">{shadeName}</span>
      </div>
    </div>
  );
}
