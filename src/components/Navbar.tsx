import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const { lang, toggleLang } = useLocale();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
  };

  const navItems = [
    { label: lang === 'id' ? 'Tentang' : 'About', href: '#about' },
    { label: lang === 'id' ? 'Pengalaman' : 'Experience', href: '#journey' },
    { label: lang === 'id' ? 'Sertifikat' : 'Archive', href: '#archive' },
    { label: lang === 'id' ? 'Keahlian' : 'Skills', href: '#skills' },
    { label: lang === 'id' ? 'Kontribusi' : 'Works', href: '#works' },
    { label: lang === 'id' ? 'Kontak' : 'Contact', href: '#connect' },
  ];

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#FFFFFF]/90 dark:bg-[#0B1120]/90 backdrop-blur-md border-b border-[#E5ECF6] dark:border-[#1E293B] shadow-[0_4px_20px_rgba(16,32,58,0.04)]'
          : 'bg-[#FFFFFF]/70 dark:bg-[#0B1120]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <motion.a
          href="#hero"
          whileHover={{ x: 2 }}
          className="flex items-center gap-2.5 font-display text-sm font-semibold tracking-tight text-[#10203A] dark:text-[#F1F5F9] hover:text-[#3B82F6] transition-colors"
        >
          <span className="w-2 h-2 rounded-full bg-[#3B82F6]" />
          <span>Ashika Nur Shafana</span>
        </motion.a>

        <nav
          className="hidden md:flex items-center gap-1"
          onMouseLeave={() => setHoveredHref(null)}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onMouseEnter={() => setHoveredHref(item.href)}
              className="relative px-3 py-1.5 text-sm text-[#526480] dark:text-[#94A3B8] hover:text-[#10203A] dark:hover:text-[#F1F5F9] transition-colors"
            >
              {hoveredHref === item.href && (
                <motion.span
                  layoutId="nav-hover-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[#EFF6FF] dark:bg-[#1E293B] -z-10"
                />
              )}
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            onClick={toggleLang}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] text-xs font-medium text-[#10203A] dark:text-[#F1F5F9] hover:border-[#3B82F6] transition-colors"
            aria-label="Toggle language"
            title={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
          >
            <Globe className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>{lang === 'id' ? 'ID' : 'EN'}</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={toggleTheme}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="p-2 rounded-lg border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] text-[#526480] dark:text-[#94A3B8] hover:border-[#3B82F6] hover:text-[#3B82F6] transition-colors"
            aria-label="Toggle dark mode"
            title={dark ? 'Light Mode' : 'Dark Mode'}
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 text-[#526480] dark:text-[#94A3B8] hover:text-[#10203A] dark:hover:text-[#F1F5F9]"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-[#FFFFFF] dark:bg-[#0B1120] border-b border-[#E5ECF6] dark:border-[#1E293B] px-6 py-4 space-y-2"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block text-sm text-[#526480] dark:text-[#94A3B8] hover:text-[#3B82F6] py-1.5"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
