import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export function GuillocheDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-[#1A1E1B]/15" />
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        className="text-[#1F3626] shrink-0"
      >
        <path
          d="M10 1.5L18.5 10L10 18.5L1.5 10L10 1.5Z"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M10 5L15 10L10 15L5 10L10 5Z"
          stroke="#9B3226"
          strokeWidth="0.85"
        />
        <circle cx="10" cy="10" r="1.25" fill="#1F3626" />
      </svg>
      <div className="h-px flex-1 bg-[#1A1E1B]/15" />
    </div>
  );
}

export function CorporateEmblem({
  className = 'w-10 h-10',
  zoom = 'tight',
  alt,
}: {
  className?: string;
  zoom?: 'tight' | 'seal' | 'full';
  alt?: string;
}) {
  const { t, assetSrc } = useLanguage();
  const scaleClass =
    zoom === 'tight'
      ? 'scale-[1.45]'
      : zoom === 'seal'
      ? 'scale-[1.24]'
      : 'scale-100';

  const resolvedAlt = alt ?? t.media.logoAlt;

  return (
    <div className={`overflow-hidden flex items-center justify-center ${className}`}>
      <img
        src={assetSrc(t.media.logoSrc)}
        alt={resolvedAlt}
        title={resolvedAlt}
        width={1200}
        height={1200}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-contain select-none ${scaleClass}`}
      />
    </div>
  );
}
