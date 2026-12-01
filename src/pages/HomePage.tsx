import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { CORPORATE_RECORD } from '../i18n/translations';
import { CorporateEmblem } from '../components/BanknoteOrnament';

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export function HomePage() {
  const { t, hrefFor, assetSrc, navigateToPage } = useLanguage();

  return (
    <div>
      {/* Section 1: Hero Spread — Positioned High on Mobile, Larger Single-Line Brand + Side-by-Side Avocado */}
      <section
        aria-label="SARKISIAN INC."
        className="max-w-6xl mx-auto px-0 sm:px-4 pt-6 pb-10 sm:pt-10 sm:pb-16 lg:min-h-[68vh] lg:flex lg:items-center"
      >
        <div className="w-full space-y-5 sm:space-y-9">
          {/* Monumental Single-Line Brand Title Across All Devices */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_LUXURY }}
          >
            <div
              className="font-engraved font-bold text-[#1A1E1B] tracking-[0.07em] sm:tracking-[0.1em] leading-none whitespace-nowrap"
              style={{ fontSize: 'clamp(1.6rem, 7.8vw, 5.75rem)' }}
            >
              {t.home.brandHero}
            </div>
          </motion.div>

          {/* Headline + Flush-Left Subline & CTA on Left, Transparent Avocado on Right (All Viewports) */}
          <div className="w-full grid grid-cols-12 gap-3 sm:gap-8 items-center">
            <div className="col-span-7 space-y-4 sm:space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE_LUXURY }}
                className="font-serif font-normal text-[#1A1E1B]/90 leading-[1.12] tracking-[-0.015em]"
                style={{ fontSize: 'clamp(1.22rem, 3.25vw, 2.85rem)' }}
              >
                <span className="block">{t.home.headlineLine1}</span>
                <span className="block">{t.home.headlineLine2}</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: EASE_LUXURY }}
                className="space-y-4 sm:space-y-6"
              >
                <p
                  className="font-serif leading-[1.45] text-[#4E5650]"
                  style={{ fontSize: 'clamp(0.92rem, 1.85vw, 1.25rem)' }}
                >
                  <span className="block">{t.home.subline1}</span>
                  <span className="block">{t.home.subline2}</span>
                </p>

                <a
                  href={hrefFor('contact')}
                  onClick={(e) => navigateToPage(e, 'contact')}
                  className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#1F3626] hover:text-[#9B3226] border-b border-[#1F3626]/40 hover:border-[#9B3226] pb-1 transition-colors whitespace-nowrap"
                >
                  <span>{t.nav.contact}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: EASE_LUXURY }}
              className="col-span-5 flex items-center justify-center sm:justify-end"
            >
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full flex justify-center sm:justify-end"
              >
                <CorporateEmblem
                  className="w-32 h-32 min-[400px]:w-36 min-[400px]:h-36 sm:w-64 sm:h-64 lg:w-[360px] lg:h-[360px]"
                  zoom="seal"
                  alt={t.media.logoAlt}
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Holding Corporation Thesis */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: EASE_LUXURY }}
        className="max-w-5xl mx-auto px-0 sm:px-4 border-t border-[#CFC9B8] py-12 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
      >
        <div className="lg:col-span-4 space-y-2">
          <div className="font-engraved text-xs uppercase tracking-[0.2em] text-[#1F3626] font-semibold">
            {t.home.overviewKicker}
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1E1B] leading-snug">
            {t.home.overviewTitle}
          </h2>
        </div>

        <div className="lg:col-span-8 max-w-2xl space-y-5">
          <p className="font-serif text-base sm:text-lg leading-[1.8] text-[#4E5650]">
            {t.home.overviewBody}
          </p>
          <div className="pt-4 border-t border-[#CFC9B8]/70 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs font-mono">
            <span className="uppercase tracking-[0.12em] text-[#4E5650]">
              {t.home.corpFilingMeta}
            </span>
            <a
              href={CORPORATE_RECORD.sosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 uppercase tracking-[0.14em] text-[#1F3626] hover:text-[#9B3226] transition-colors whitespace-nowrap"
            >
              <span>{t.home.registryLink}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </motion.section>

      {/* Section 3: Founder Section — Prominent Photo LEFT, Text RIGHT Across All Viewports */}
      <section className="w-full bg-[#EAE4D7]/55 border-t border-[#CFC9B8] pt-8 sm:pt-14 overflow-hidden">
        <div className="max-w-5xl mx-auto px-0 sm:px-4 grid grid-cols-12 gap-4 sm:gap-10 items-end">
          {/* LEFT: Prominent Trimmed Transparent Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: EASE_LUXURY }}
            className="col-span-5 flex justify-start items-end self-end"
          >
            <img
              src={assetSrc(t.media.founderPhotoSrc)}
              alt={t.media.founderPhotoAlt}
              title={t.media.founderPhotoAlt}
              width={1007}
              height={1223}
              referrerPolicy="no-referrer"
              className="w-full max-w-[210px] sm:max-w-[290px] lg:max-w-[350px] h-auto object-contain portrait-base-fade select-none"
            />
          </motion.div>

          {/* RIGHT: Founder Name, Title, Quote & Link */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_LUXURY }}
            className="col-span-7 self-center pb-8 sm:pb-14 space-y-2 sm:space-y-4"
          >
            <div className="font-engraved text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#1F3626] font-semibold">
              {t.home.founderKicker}
            </div>
            <h2 className="font-serif text-[17px] min-[400px]:text-xl sm:text-3xl lg:text-4xl font-normal text-[#1A1E1B] leading-tight">
              {t.home.founderName}
            </h2>
            <p className="font-mono text-[9.5px] sm:text-xs uppercase tracking-[0.08em] sm:tracking-[0.14em] text-[#4E5650] leading-snug">
              {t.home.founderRole}
            </p>
            <blockquote className="font-serif italic text-[12.5px] min-[400px]:text-sm sm:text-lg lg:text-xl leading-[1.5] sm:leading-[1.7] text-[#1A1E1B]/85 max-w-xl pt-0.5 sm:pt-1">
              {t.home.founderQuote}
            </blockquote>
            <div className="pt-1 sm:pt-3">
              <a
                href={hrefFor('founder')}
                onClick={(e) => navigateToPage(e, 'founder')}
                className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#1F3626] hover:text-[#9B3226] border-b border-[#1F3626]/40 hover:border-[#9B3226] pb-1 transition-colors whitespace-nowrap"
              >
                <span>{t.home.founderLink}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
