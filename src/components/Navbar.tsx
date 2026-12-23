import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#hero');
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const { lang, toggleLang } = useLocale();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sectionIds = ['hero', 'about', 'journey', 'skills', 'works', 'connect'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
  };

  const navItems = [
    { label: lang === 'id' ? 'Beranda' : 'Home', href: '#hero' },
    { label: lang === 'id' ? 'Tentang' : 'About', href: '#about' },
    { label: lang === 'id' ? 'Pengalaman' : 'Experience', href: '#journey' },
    { label: lang === 'id' ? 'Keahlian' : 'Skills', href: '#skills' },
    { label: lang === 'id' ? 'Kontribusi' : 'Works', href: '#works' },
    { label: lang === 'id' ? 'Kontak' : 'Contact', href: '#connect' },
  ];

  const currentTarget = hoveredHref ?? activeHref;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed left-0 right-0 z-50 px-4 pointer-events-none transition-all duration-300 ease-out ${
        scrolled ? 'top-2' : 'top-3'
      }`}
    >
      <div
        className={`pointer-events-auto mx-auto rounded-full border transition-all duration-300 ease-out flex items-center justify-between ${
          scrolled
            ? 'w-fit px-2.5 sm:px-3 h-10 gap-2 bg-[#FFFFFF]/95 dark:bg-[#0B1120]/95 backdrop-blur-md border-[#DCE6F5] dark:border-[#1E293B] shadow-[0_10px_30px_rgba(59,130,246,0.10)]'
            : 'max-w-5xl px-4 sm:px-6 h-14 gap-4 bg-[#FFFFFF]/85 dark:bg-[#0B1120]/85 backdrop-blur-md border-[#E5ECF6] dark:border-[#1E293B] shadow-[0_6px_20px_rgba(16,32,58,0.05)]'
        }`}
      >
        {!scrolled && <div className="w-4 shrink-0 hidden md:block" aria-hidden="true" />}

        {/* Pill Navigation with Sliding Ი𐑼 */}
        <nav
          className={`hidden md:flex items-center transition-all duration-300 ease-out ${
            scrolled ? 'gap-0.5' : 'gap-1'
          }`}
          onMouseLeave={() => setHoveredHref(null)}
        >
          {navItems.map((item) => {
            const isSelected = currentTarget === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                onMouseEnter={() => setHoveredHref(item.href)}
                className={`relative rounded-full font-medium transition-all duration-300 ease-out ${
                  scrolled ? 'px-2.5 py-1 text-[11px]' : 'px-3.5 py-1.5 text-xs'
                } ${
                  isSelected
                    ? 'text-[#1D4ED8] dark:text-[#93C5FD] font-semibold'
                    : 'text-[#526480] dark:text-[#94A3B8] hover:text-[#10203A] dark:hover:text-[#F1F5F9]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="nav-cat-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#3B82F6]/10 dark:bg-[#3B82F6]/15 backdrop-blur-sm border border-[#3B82F6]/30 dark:border-[#60A5FA]/30 shadow-[0_0_16px_rgba(59,130,246,0.18)] -z-10"
                  >
                    {/* Ი𐑼 perched on top of the active pill */}
                    <motion.span
                      animate={{ y: [0, -2.5, 0] }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 text-xs leading-none text-[#1D4ED8] dark:text-[#93C5FD] select-none"
                    >
                      Ი𐑼
                    </motion.span>
                  </motion.span>
                )}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <motion.button
            type="button"
            onClick={toggleLang}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-[#DCE6F5] dark:border-[#1E293B] bg-[#F4F7FB] dark:bg-[#111827] text-xs font-medium text-[#10203A] dark:text-[#F1F5F9] hover:border-[#3B82F6] transition-colors"
            aria-label="Toggle language"
          >
            <Globe className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>{lang === 'id' ? 'ID' : 'EN'}</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={toggleTheme}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-1.5 rounded-full border border-[#DCE6F5] dark:border-[#1E293B] bg-[#F4F7FB] dark:bg-[#111827] text-[#526480] dark:text-[#94A3B8] hover:border-[#3B82F6] hover:text-[#3B82F6] transition-colors"
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-1.5 text-[#526480] dark:text-[#94A3B8] hover:text-[#10203A] dark:hover:text-[#F1F5F9]"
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
            className="pointer-events-auto md:hidden mt-2 rounded-2xl overflow-hidden bg-[#FFFFFF] dark:bg-[#0B1120] border border-[#E5ECF6] dark:border-[#1E293B] px-5 py-3 space-y-1.5 shadow-lg"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveHref(item.href);
                  setMobileOpen(false);
                  const targetId = item.href.replace('#', '');
                  const el = document.getElementById(targetId);
                  if (el) {
                    window.setTimeout(() => {
                      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 120);
                  }
                }}
                className="block text-sm text-[#526480] dark:text-[#94A3B8] hover:text-[#3B82F6] py-2 active:text-[#3B82F6]"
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
