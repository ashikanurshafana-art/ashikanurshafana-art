import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { TradingCard3D } from './TradingCard3D';
import { useLocale } from '../context/LocaleContext';

export const HeroSection: React.FC = () => {
  const { lang } = useLocale();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 border-b border-[#E5ECF6] dark:border-[#1E293B]"
    >
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="inline-block font-mono text-xs tracking-[0.18em] text-[#3B82F6] bg-[#EFF6FF] dark:bg-[#1E293B] border border-[#DBEAFE] dark:border-[#334155] px-3 py-1 rounded-full">
              {lang === 'id' ? 'PORTOFOLIO' : 'PORTFOLIO'}
            </span>

            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05] text-[#10203A] dark:text-[#F1F5F9]">
              Ashika Nur Shafana
            </h1>

            <p className="text-base sm:text-lg text-[#526480] dark:text-[#94A3B8] max-w-xl leading-relaxed">
              {lang === 'id'
                ? 'Sistem Informasi & Teknologi Digital — berfokus pada pengelolaan data, administrasi digital, teknologi jaringan, dan desain visual.'
                : 'Information Systems & Digital Technology — focused on data management, digital administration, networking technology, and visual design.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <motion.a
                href="#about"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 bg-[#3B82F6] hover:bg-[#2563EB] text-[#FFFFFF] text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
              >
                <span>{lang === 'id' ? 'Lihat Profil' : 'View Profile'}</span>
                <ArrowDownRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="#connect"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 border border-[#DCE6F5] dark:border-[#1E293B] hover:border-[#3B82F6] bg-[#FFFFFF] dark:bg-[#111827] text-[#10203A] dark:text-[#F1F5F9] text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
              >
                <span>{lang === 'id' ? 'Hubungi Saya' : 'Contact Me'}</span>
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <TradingCard3D />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
