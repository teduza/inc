import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { FounderPage } from './pages/FounderPage';
import { ContactPage } from './pages/ContactPage';

function PageView() {
  const { page } = useLanguage();

  return (
    <Layout>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          {page === 'home' && <HomePage />}
          {page === 'founder' && <FounderPage />}
          {page === 'contact' && <ContactPage />}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PageView />
    </LanguageProvider>
  );
}
