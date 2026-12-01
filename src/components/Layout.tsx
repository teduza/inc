import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { CORPORATE_RECORD, PageKey } from '../i18n/translations';
import { CorporateEmblem } from './BanknoteOrnament';

export function Layout({ children }: { children: React.ReactNode }) {
  const { lang, page, t, hrefFor, navigateToPage, switchLanguageReload } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const otherLang = lang === 'en' ? 'ru' : 'en';
  const switchHref = hrefFor(page, otherLang);

  const navItems: Array<{ key: PageKey; label: string }> = [
    { key: 'home', label: t.nav.home },
    { key: 'founder', label: t.nav.founder },
    { key: 'contact', label: t.nav.contact },
  ];

  const handlePageClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetPage: PageKey
  ) => {
    setMobileMenuOpen(false);
    navigateToPage(e, targetPage);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F3EFE6] text-[#1A1E1B] relative overflow-x-clip">
        {/* Vertical Gallery Edge Labels — Visible & Properly Spaced on ALL Devices */}
        <span
          aria-hidden="true"
          className="fixed left-1.5 sm:left-3.5 lg:left-5 top-1/2 -translate-y-1/2 vertical-edge-left font-serif text-[9px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.14em] text-[#1A1E1B]/50 pointer-events-none select-none z-20"
        >
          {t.edges.left}
        </span>
        <span
          aria-hidden="true"
          className="fixed right-1.5 sm:right-3.5 lg:right-5 top-1/2 -translate-y-1/2 vertical-edge-right font-engraved text-[9px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.2em] text-[#1A1E1B]/65 pointer-events-none select-none z-20"
        >
          {t.edges.right}
        </span>

        {/* Sticky Top Header (Mobile & Desktop) */}
        <header className="sticky top-0 z-50 w-full bg-[#F3EFE6]/92 backdrop-blur-md border-b border-[#CFC9B8]">
          <div className="max-w-5xl mx-auto px-7 sm:px-12 lg:px-16 h-[60px] sm:h-[72px] flex items-center justify-between gap-4">
            {/* Left: Real Page-Reload Language Switch (RU <-> EN) */}
            <div className="flex items-center shrink-0">
              <a
                href={switchHref}
                onClick={(e) => switchLanguageReload(e, otherLang)}
                className="font-mono text-xs tracking-[0.18em] uppercase text-[#1A1E1B]/80 hover:text-[#1F3626] transition-colors py-2 px-1 whitespace-nowrap"
              >
                {t.nav.switchLabel}
              </a>
            </div>

            {/* Center: Smooth SPA Navigation Links */}
            <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
              {navItems.map((item) => {
                const isActive = page === item.key;
                return (
                  <a
                    key={item.key}
                    href={hrefFor(item.key)}
                    onClick={(e) => handlePageClick(e, item.key)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-1 text-[14px] font-serif tracking-wide transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-[#1A1E1B] font-medium'
                        : 'text-[#1A1E1B]/65 hover:text-[#1A1E1B]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#1F3626]"
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right: Wordmark + Mobile Menu Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={hrefFor('home')}
                onClick={(e) => handlePageClick(e, 'home')}
                className="flex items-center gap-2.5 whitespace-nowrap"
              >
                <CorporateEmblem className="w-7 h-7 shrink-0" zoom="tight" />
                <span className="font-engraved text-xs sm:text-[13px] font-semibold tracking-[0.2em] text-[#1A1E1B] whitespace-nowrap">
                  {t.nav.brand}
                </span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
                className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#1A1E1B] cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Animated Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                aria-label="Mobile Navigation"
                className="md:hidden border-t border-[#CFC9B8] bg-[#EAE4D7] px-7 py-4 space-y-1"
              >
                {navItems.map((item) => {
                  const isActive = page === item.key;
                  return (
                    <a
                      key={item.key}
                      href={hrefFor(item.key)}
                      onClick={(e) => handlePageClick(e, item.key)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`block py-2.5 text-base font-serif border-b border-[#CFC9B8]/70 last:border-b-0 ${
                        isActive ? 'text-[#1F3626] font-semibold' : 'text-[#1A1E1B]/80'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        {/* Main Content — Side-padded cleanly so vertical edge labels never touch content */}
        <main className="flex-1 w-full px-6 sm:px-10 lg:px-14">
          {children}
        </main>

        {/* Clean Institutional Footer */}
        <footer className="w-full border-t border-[#CFC9B8] bg-[#EAE4D7]/60 mt-10 px-6 sm:px-10 lg:px-14">
          <div className="max-w-5xl mx-auto px-2 sm:px-4 py-10 sm:py-12 space-y-7">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-7 border-b border-[#CFC9B8]/80">
              <a
                href={hrefFor('home')}
                onClick={(e) => handlePageClick(e, 'home')}
                className="flex items-center gap-3 w-fit"
              >
                <CorporateEmblem className="w-8 h-8 shrink-0" zoom="tight" />
                <div>
                  <div className="font-engraved text-sm font-semibold tracking-[0.2em] text-[#1A1E1B]">
                    {t.nav.brand}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4E5650]">
                    {t.footer.jurisdiction}
                  </div>
                </div>
              </a>

              <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {navItems.map((item) => (
                  <a
                    key={item.key}
                    href={hrefFor(item.key)}
                    onClick={(e) => handlePageClick(e, item.key)}
                    className={`font-serif text-sm transition-colors whitespace-nowrap ${
                      page === item.key
                        ? 'text-[#1F3626] font-medium'
                        : 'text-[#1A1E1B]/75 hover:text-[#1F3626]'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-[#4E5650]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href={`mailto:${CORPORATE_RECORD.email}`}
                  className="text-[#1F3626] hover:text-[#9B3226] transition-colors"
                >
                  {CORPORATE_RECORD.email}
                </a>
                <span aria-hidden="true" className="text-[#CFC9B8]">·</span>
                <a
                  href={CORPORATE_RECORD.sosUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4E5650] hover:text-[#1F3626] transition-colors tracking-[0.1em] uppercase"
                >
                  {t.footer.corpNo}
                </a>
                <span aria-hidden="true" className="text-[#CFC9B8]">·</span>
                <a
                  href={CORPORATE_RECORD.linkedinUrl}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="text-[#4E5650] hover:text-[#1F3626] transition-colors tracking-[0.1em] uppercase"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true" className="text-[#CFC9B8]">·</span>
                <a
                  href={CORPORATE_RECORD.instagramUrl}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="text-[#4E5650] hover:text-[#1F3626] transition-colors tracking-[0.1em] uppercase"
                >
                  Instagram
                </a>
              </div>
              <span className="tracking-[0.12em] uppercase">{t.footer.copyright}</span>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
