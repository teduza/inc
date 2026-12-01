import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export function DivisionsPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto px-2 sm:px-4 py-12 sm:py-20 space-y-16">
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE_LUXURY }}
        className="space-y-4 max-w-3xl"
      >
        <div className="font-engraved text-xs uppercase tracking-[0.2em] text-[#1F3626] font-semibold">
          {t.divisions.kicker}
        </div>
        <h1
          className="font-serif font-normal text-[#1A1E1B] leading-tight"
          style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.1rem)' }}
        >
          {t.divisions.title}
        </h1>
        <p className="font-serif text-base sm:text-lg leading-[1.75] text-[#1A1E1B]/75">
          {t.divisions.intro}
        </p>
      </motion.header>

      <section className="divide-y divide-[#1A1E1B]/15 border-t border-b border-[#1A1E1B]/15">
        {t.divisions.items.map((div, idx) => {
          const isStealth = div.status === 'STEALTH';
          return (
            <motion.article
              key={div.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_LUXURY }}
              className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
            >
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center gap-4">
                  <span className="font-engraved text-xs uppercase tracking-[0.18em] text-[#1A1E1B]/65">
                    {div.roman}
                  </span>
                  <span
                    className={`font-mono text-[11px] uppercase tracking-[0.16em] ${
                      isStealth ? 'text-[#9B3226]' : 'text-[#1F3626]'
                    }`}
                  >
                    {div.statusLabel}
                  </span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1E1B]">
                  {div.name}
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-4 max-w-2xl">
                <p className="font-serif italic text-lg text-[#1F3626] leading-relaxed">
                  {div.tagline}
                </p>
                <p className="font-serif text-base leading-[1.8] text-[#1A1E1B]/80">
                  {div.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </section>
    </div>
  );
}
