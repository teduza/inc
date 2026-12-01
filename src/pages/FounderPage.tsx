import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { FOUNDER_IDENTITY } from '../i18n/translations';

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export function FounderPage() {
  const { lang, t, assetSrc } = useLanguage();

  const profileLinks = [
    { label: 'aleksandrsarkisian.space', href: FOUNDER_IDENTITY.entityHome },
    { label: 'LinkedIn', href: FOUNDER_IDENTITY.linkedin },
    { label: 'Wikidata · Q141447666', href: FOUNDER_IDENTITY.wikidata },
    { label: 'ORCID', href: FOUNDER_IDENTITY.orcid },
    {
      label: 'Google Knowledge Graph',
      href: lang === 'ru' ? FOUNDER_IDENTITY.kgRu : FOUNDER_IDENTITY.kgEn,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-0 sm:px-4 py-8 sm:py-16 space-y-12 sm:space-y-20">
      {/* Light Editorial Hero: Same Transparent Torso Portrait LEFT, Name & Thesis RIGHT */}
      <section className="grid grid-cols-12 gap-4 sm:gap-10 items-end border-b border-[#CFC9B8] pt-2 sm:pt-4">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_LUXURY }}
          className="col-span-5 flex justify-start items-end self-end"
        >
          <img
            src={assetSrc(t.media.founderPhotoSrc)}
            alt={t.media.founderPhotoAlt}
            title={t.media.founderPhotoAlt}
            width={1007}
            height={1223}
            referrerPolicy="no-referrer"
            className="w-full max-w-[210px] sm:max-w-[285px] lg:max-w-[340px] h-auto object-contain portrait-base-fade select-none"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_LUXURY }}
          className="col-span-7 self-center pb-8 sm:pb-14 space-y-2 sm:space-y-4"
        >
          <div className="font-engraved text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#1F3626] font-semibold">
            {t.founder.kicker}
          </div>
          <h1
            className="font-serif font-normal text-[#1A1E1B] leading-tight"
            style={{ fontSize: 'clamp(1.2rem, 3.6vw, 3.1rem)' }}
          >
            {t.founder.name}
          </h1>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[9.5px] sm:text-xs uppercase tracking-[0.08em] sm:tracking-[0.15em] text-[#4E5650]">
            <span>{t.founder.role}</span>
            <span aria-hidden="true">·</span>
            <span>{t.founder.jurisdiction}</span>
            <span aria-hidden="true">·</span>
            <span>
              {t.founder.birthDateLabel}{' '}
              <time dateTime={FOUNDER_IDENTITY.birthDateIso}>
                {t.founder.birthDateValue}
              </time>
            </span>
          </div>
          <p className="font-serif text-[12.5px] min-[400px]:text-sm sm:text-lg lg:text-xl leading-[1.5] sm:leading-[1.7] text-[#1A1E1B]/85 max-w-2xl pt-0.5 sm:pt-1">
            {t.founder.lead}
          </p>
        </motion.div>
      </section>

      {/* Narrative & Operating Principles on Warm Cotton Paper */}
      <section className="space-y-14 sm:space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE_LUXURY }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1E1B]">
              {t.founder.principlesTitle}
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5 max-w-2xl">
            {t.founder.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className="font-serif text-base sm:text-lg leading-[1.8] text-[#4E5650]"
              >
                {para}
              </p>
            ))}

            <div className="pt-4 border-t border-[#CFC9B8]/70 space-y-2.5">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4E5650]">
                {t.founder.profilesLabel}
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {profileLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#1F3626] hover:text-[#9B3226] transition-colors whitespace-nowrap"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#CFC9B8] divide-y md:divide-y-0 md:divide-x divide-[#CFC9B8]">
          {t.founder.principles.map((p, idx) => (
            <motion.div
              key={p.roman}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_LUXURY }}
              className="py-7 md:px-8 first:md:pl-0 last:md:pr-0 space-y-3"
            >
              <div className="font-engraved text-lg text-[#9B3226] font-semibold">
                {p.roman}
              </div>
              <h3 className="font-serif text-xl text-[#1A1E1B]">{p.title}</h3>
              <p className="font-serif text-base text-[#4E5650] leading-relaxed">
                {p.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
