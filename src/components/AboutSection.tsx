import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocale } from '../context/LocaleContext';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { ImageLightbox } from './ImageLightbox';

const TOOL_LOGOS: { name: string; src: string }[] = [
  { name: 'Microsoft Excel', src: '/images/tools/excel.png' },
  { name: 'Microsoft Word', src: '/images/tools/word.png' },
  { name: 'Microsoft PowerPoint', src: '/images/tools/powerpoint.jpg' },
  { name: 'Visual Studio Code', src: '/images/tools/vscode.jpg' },
  { name: 'Antigravity', src: '/images/tools/antigravity.png' },
  { name: 'Cisco Packet Tracer', src: '/images/tools/cisco.png' },
  { name: 'Adobe Illustrator', src: '/images/tools/illustrator.jpg' },
];

export const AboutSection: React.FC = () => {
  const { lang } = useLocale();
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  return (
    <section
      id="about"
      className="py-24 sm:py-32 border-b border-[#E5ECF6] dark:border-[#1E293B] bg-[#F4F7FB]/85 dark:bg-[#0F172A]/85"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <span className="font-mono text-xs tracking-[0.16em] text-[#3B82F6] font-medium">
            {lang === 'id' ? 'TENTANG SAYA' : 'ABOUT ME'}
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left: Clean Transparent Cutout Portrait */}
          <div className="lg:col-span-4 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setLightboxSrc('/images/portrait-about.png')}
              className="group relative max-w-[210px] sm:max-w-[250px] lg:max-w-[280px] mx-auto lg:mx-0 aspect-[4/5] overflow-visible cursor-pointer"
            >
              <motion.img
                src="/images/portrait-about.png"
                alt="Ashika Nur Shafana"
                loading="lazy"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                }}
                className="w-full h-full object-contain object-bottom drop-shadow-[0_14px_24px_rgba(16,32,58,0.14)] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </motion.div>

            {/* Education Badge under Portrait */}
            <div className="rounded-xl border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-4 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-lg border border-[#E5ECF6] dark:border-[#1E293B] bg-[#F4F7FB] dark:bg-[#0B1120] flex items-center justify-center p-1 shrink-0 overflow-hidden">
                <img
                  src="/images/unpam-logo.png"
                  alt="Universitas Pamulang"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-mono text-[11px] text-[#3B82F6] font-medium">
                  {lang === 'id' ? 'Mahasiswa Aktif' : 'Active Student'}
                </p>
                <p className="font-display text-sm font-semibold text-[#10203A] dark:text-[#F1F5F9]">
                  Universitas Pamulang
                </p>
                <p className="text-xs text-[#526480] dark:text-[#94A3B8]">
                  {lang === 'id' ? 'S1 Sistem Informasi' : 'B.Sc. in Information Systems'}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Bio, Experience & Tools/Skills */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#10203A] dark:text-[#F1F5F9]">
                {lang === 'id' ? (
                  <>
                    Halo! Saya <span className="text-[#3B82F6]">Ashika</span>
                  </>
                ) : (
                  <>
                    Hello! I&apos;m <span className="text-[#3B82F6]">Ashika</span>
                  </>
                )}
              </h2>
              <p className="text-[#526480] dark:text-[#94A3B8] leading-relaxed text-base sm:text-lg max-w-2xl">
                {lang === 'id'
                  ? 'Mahasiswa aktif S1 Sistem Informasi di Universitas Pamulang dengan ketertarikan pada bidang pengelolaan data, administrasi digital, teknologi jaringan, dan desain visual. Terbiasa mengoperasikan Microsoft Office (Excel, Word, PowerPoint), melakukan entri dan validasi data, serta terus mengembangkan kemampuan teknis melalui praktik kerja dan pelatihan tersertifikasi.'
                  : 'Active undergraduate student in Information Systems at Universitas Pamulang with a strong interest in data management, digital administration, networking technology, and visual design. Experienced in Microsoft Office (Excel, Word, PowerPoint), data entry and validation, and continuously developing technical skills through internships and certified training.'}
              </p>
            </div>

            {/* Experience Summary */}
            <div className="space-y-4 pt-6 border-t border-[#DCE6F5] dark:border-[#1E293B]">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#526480] dark:text-[#94A3B8]">
                {lang === 'id' ? 'Pengalaman & Pelatihan' : 'Experience & Training'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {EXPERIENCE_DATA.map((exp, idx) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="border-l-2 border-[#3B82F6] pl-3.5 py-0.5 space-y-1"
                  >
                    <p className="font-mono text-[11px] text-[#3B82F6] font-medium">
                      {exp.period}
                    </p>
                    <p className="text-sm font-semibold text-[#10203A] dark:text-[#F1F5F9]">
                      {exp.organization}
                    </p>
                    <p className="text-xs text-[#526480] dark:text-[#94A3B8]">{exp.role}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Tools & Skills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div className="rounded-xl border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-5 space-y-3.5">
                <p className="font-display text-sm font-semibold text-[#10203A] dark:text-[#F1F5F9]">
                  Tools
                </p>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 p-2.5 rounded-xl bg-[#F4F7FB] dark:bg-[#0B1120] border border-[#E5ECF6] dark:border-[#1E293B]">
                  {TOOL_LOGOS.map((tool, idx) => (
                    <motion.div
                      key={tool.name}
                      aria-label={tool.name}
                      animate={{ y: [0, -3, 0] }}
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: idx * 0.22,
                      }}
                      whileHover={{ y: -6, scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      className="aspect-square rounded-xl border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-1.5 flex items-center justify-center shadow-sm hover:border-[#3B82F6] hover:shadow-md cursor-pointer"
                    >
                      <img
                        src={tool.src}
                        alt={tool.name}
                        className="w-full h-full object-contain rounded-md pointer-events-none"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-5 space-y-3">
                <p className="font-display text-sm font-semibold text-[#10203A] dark:text-[#F1F5F9]">
                  Skills
                </p>
                <p className="text-xs text-[#526480] dark:text-[#94A3B8] leading-relaxed">
                  <strong className="text-[#10203A] dark:text-[#F1F5F9]">PHP</strong> |{' '}
                  <strong className="text-[#10203A] dark:text-[#F1F5F9]">Laravel</strong> |{' '}
                  <strong className="text-[#10203A] dark:text-[#F1F5F9]">Python</strong> |{' '}
                  <strong className="text-[#10203A] dark:text-[#F1F5F9]">Java</strong> |{' '}
                  Database Management | Data Processing | Subnetting &amp; VLAN | Vector Illustration
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <ImageLightbox
        src={lightboxSrc}
        alt="Ashika Nur Shafana"
        onClose={() => setLightboxSrc(null)}
      />
    </section>
  );
};
