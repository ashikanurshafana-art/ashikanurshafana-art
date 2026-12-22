import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Instagram, ArrowUpRight } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';

const CHANNELS = [
  {
    name: 'Email',
    handle: 'ashikanurshafana@gmail.com',
    href: 'mailto:ashikanurshafana@gmail.com',
    icon: <Mail className="w-4 h-4" />,
  },
  {
    name: 'LinkedIn',
    handle: 'linkedin.com/in/ashikanurshafana',
    href: 'https://linkedin.com',
    icon: <Linkedin className="w-4 h-4" />,
  },
  {
    name: 'GitHub',
    handle: 'github.com/ashikanurshafana-art',
    href: 'https://github.com/ashikanurshafana-art',
    icon: <Github className="w-4 h-4" />,
  },
  {
    name: 'Instagram',
    handle: '@ashikanurshafana',
    href: 'https://instagram.com',
    icon: <Instagram className="w-4 h-4" />,
  },
];

export const ContactSection: React.FC = () => {
  const { lang } = useLocale();

  return (
    <section id="connect" className="py-24 sm:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <span className="font-mono text-xs tracking-[0.16em] text-[#3B82F6] font-medium">
            {lang === 'id' ? 'KONTAK' : 'CONTACT'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#10203A] dark:text-[#F1F5F9] mt-2">
            {lang === 'id' ? 'Mari Terhubung.' : "Let's Connect."}
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {CHANNELS.map((ch) => (
            <a
              key={ch.name}
              href={ch.href}
              target={ch.name === 'Email' ? undefined : '_blank'}
              rel={ch.name === 'Email' ? undefined : 'noreferrer'}
              className="group flex items-center justify-between p-5 rounded-xl border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF]/90 dark:bg-[#111827]/90 hover:border-[#3B82F6] transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg border border-[#DCE6F5] dark:border-[#1E293B] bg-[#F4F7FB] dark:bg-[#0B1120] flex items-center justify-center text-[#3B82F6]">
                  {ch.icon}
                </div>
                <div>
                  <p className="text-xs text-[#526480] dark:text-[#94A3B8]">{ch.name}</p>
                  <p className="text-sm font-medium text-[#10203A] dark:text-[#F1F5F9] group-hover:text-[#3B82F6] transition-colors">
                    {ch.handle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#526480] dark:text-[#94A3B8] group-hover:text-[#3B82F6] transition-colors" />
            </a>
          ))}
        </motion.div>

        <div className="mt-16 pt-8 border-t border-[#E5ECF6] dark:border-[#1E293B] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#526480] dark:text-[#94A3B8]">
          <span>© 2026 Ashika Nur Shafana</span>
          <span>Information Systems &amp; Digital Technology</span>
        </div>
      </div>
    </section>
  );
};
