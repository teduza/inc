import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language, PageKey, TranslationContent, translations } from './translations';

interface LanguageContextValue {
  lang: Language;
  page: PageKey;
  t: TranslationContent;
  hrefFor: (targetPage: PageKey, targetLang?: Language) => string;
  assetSrc: (rootRelativePath: string) => string;
  navigateToPage: (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetPage: PageKey
  ) => void;
  switchLanguageReload: (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetLang: Language
  ) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function getBasePrefix(): string {
  const path = window.location.pathname;
  if (path === '/inc' || path.startsWith('/inc/')) {
    return '/inc';
  }
  return '';
}

function stripBasePrefix(pathname: string): string {
  const base = getBasePrefix();
  if (base && pathname.startsWith(base)) {
    const rest = pathname.slice(base.length);
    return rest || '/';
  }
  return pathname;
}

function detectLanguage(): Language {
  const path = stripBasePrefix(window.location.pathname).toLowerCase();
  if (path === '/ru' || path.startsWith('/ru/')) {
    return 'ru';
  }
  if (document.documentElement.lang.toLowerCase().startsWith('ru')) {
    return 'ru';
  }
  return 'en';
}

function detectPageFromUrlOrBody(): PageKey {
  const path = stripBasePrefix(window.location.pathname).toLowerCase();
  if (path.includes('founder')) return 'founder';
  if (path.includes('contact')) return 'contact';
  if (path === '/' || path === '/index.html' || path === '/ru' || path === '/ru/' || path === '/ru/index.html') {
    return 'home';
  }
  const attr = document.body.dataset.page as PageKey | undefined;
  if (attr === 'home' || attr === 'founder' || attr === 'contact') {
    return attr;
  }
  return 'home';
}

export function buildHref(targetPage: PageKey, targetLang: Language): string {
  const base = getBasePrefix();
  const langPrefix = targetLang === 'ru' ? '/ru' : '';
  switch (targetPage) {
    case 'home':
      return targetLang === 'ru' ? `${base}/ru/` : `${base}/`;
    case 'divisions':
      return `${base}${langPrefix}/divisions.html`;
    case 'founder':
      return `${base}${langPrefix}/founder.html`;
    case 'contact':
      return `${base}${langPrefix}/contact.html`;
  }
}

function getPageTitle(targetPage: PageKey, targetLang: Language): string {
  const brand = 'Sarkisian Inc.';
  if (targetLang === 'ru') {
    switch (targetPage) {
      case 'home':
        return brand;
      case 'divisions':
        return `Подразделения — ${brand}`;
      case 'founder':
        return `Саркисян Александр Давидович — Основатель | ${brand}`;
      case 'contact':
        return `Контакты — ${brand}`;
    }
  }
  switch (targetPage) {
    case 'home':
      return brand;
    case 'divisions':
      return `Divisions — ${brand}`;
    case 'founder':
      return `Aleksandr Sarkisian — Founder | ${brand}`;
    case 'contact':
      return `Contact — ${brand}`;
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = detectLanguage();
  const [page, setPage] = useState<PageKey>(() => detectPageFromUrlOrBody());
  const t = translations[lang];

  useEffect(() => {
    const onPopState = () => {
      const next = detectPageFromUrlOrBody();
      setPage(next);
      document.title = getPageTitle(next, lang);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [lang]);

  const hrefFor = (targetPage: PageKey, targetLang: Language = lang) =>
    buildHref(targetPage, targetLang);

  const assetSrc = (rootRelativePath: string) =>
    `${getBasePrefix()}${rootRelativePath}`;

  // Instant SPA navigation within the same language (no white page flash!)
  const navigateToPage = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetPage: PageKey
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    const targetUrl = buildHref(targetPage, lang);
    if (targetPage !== page) {
      window.history.pushState({ page: targetPage }, '', targetUrl);
      setPage(targetPage);
      document.title = getPageTitle(targetPage, lang);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Real page reload when switching language between root / and /ru/
  const switchLanguageReload = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetLang: Language
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    window.location.href = buildHref(page, targetLang);
  };

  return (
    <LanguageContext.Provider
      value={{ lang, page, t, hrefFor, assetSrc, navigateToPage, switchLanguageReload }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
