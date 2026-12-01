import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { CORPORATE_RECORD } from '../i18n/translations';

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export function ContactPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto px-2 sm:px-4 py-12 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE_LUXURY }}
        className="max-w-3xl space-y-14"
      >
        <header className="space-y-4">
          <div className="font-engraved text-xs uppercase tracking-[0.2em] text-[#1F3626] font-semibold">
            {t.contact.kicker}
          </div>
          <h1
            className="font-serif font-normal text-[#1A1E1B] leading-tight"
            style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.1rem)' }}
          >
            {t.contact.title}
          </h1>
          <p className="font-serif text-base sm:text-lg leading-[1.75] text-[#1A1E1B]/75">
            {t.contact.intro}
          </p>
        </header>

        <dl className="divide-y divide-[#CFC9B8] border-t border-b border-[#CFC9B8]">
          <div className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 items-baseline">
            <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-[#4E5650]">
              {t.contact.emailLabel}
            </dt>
            <dd className="sm:col-span-8">
              <a
                href={`mailto:${CORPORATE_RECORD.email}`}
                className="font-serif text-xl sm:text-2xl text-[#1A1E1B] hover:text-[#1F3626] underline underline-offset-4 decoration-[#1A1E1B]/30 transition-colors"
              >
                {CORPORATE_RECORD.email}
              </a>
            </dd>
          </div>

          <div className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 items-baseline">
            <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-[#4E5650]">
              {t.contact.jurisdictionLabel}
            </dt>
            <dd className="sm:col-span-8 font-serif text-lg text-[#1A1E1B]">
              {t.contact.jurisdictionValue}
            </dd>
          </div>

          <div className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 items-baseline">
            <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-[#4E5650]">
              {t.contact.corpNoLabel}
            </dt>
            <dd className="sm:col-span-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <span className="font-serif text-lg text-[#1A1E1B]">
                {t.contact.corpNoValue}
              </span>
              <a
                href={CORPORATE_RECORD.sosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#1F3626] hover:text-[#9B3226] border-b border-[#1F3626]/35 hover:border-[#9B3226] pb-0.5 transition-colors whitespace-nowrap"
              >
                <span>{t.contact.registryLink}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </dd>
          </div>

          <div className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 items-baseline">
            <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-[#4E5650]">
              {t.contact.effectiveDateLabel}
            </dt>
            <dd className="sm:col-span-8 font-serif text-lg text-[#1A1E1B]">
              {t.contact.effectiveDateValue}
            </dd>
          </div>

          <div className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 items-baseline">
            <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-[#4E5650]">
              {t.contact.channelsLabel}
            </dt>
            <dd className="sm:col-span-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                href={CORPORATE_RECORD.linkedinUrl}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#1F3626] hover:text-[#9B3226] border-b border-[#1F3626]/35 hover:border-[#9B3226] pb-0.5 transition-colors whitespace-nowrap"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={CORPORATE_RECORD.instagramUrl}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#1F3626] hover:text-[#9B3226] border-b border-[#1F3626]/35 hover:border-[#9B3226] pb-0.5 transition-colors whitespace-nowrap"
              >
                <span>Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </dd>
          </div>
        </dl>

        <p className="font-serif italic text-base text-[#4E5650] leading-relaxed">
          {t.contact.note}
        </p>
      </motion.div>
    </div>
  );
}
