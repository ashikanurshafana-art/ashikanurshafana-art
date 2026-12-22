import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileSpreadsheet } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { ImageLightbox } from './ImageLightbox';

export const ProjectsSection: React.FC = () => {
  const { lang } = useLocale();
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const tools = ['Microsoft Excel', 'Data Entry', 'Financial Reporting', 'Pivot Table'];

  return (
    <section
      id="works"
      className="py-24 sm:py-28 border-b border-[#E5ECF6] dark:border-[#1E293B] bg-[#F4F7FB]/80 dark:bg-[#0F172A]/80"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <span className="font-mono text-xs tracking-[0.16em] text-[#3B82F6] font-medium">
            {lang === 'id' ? 'KONTRIBUSI NYATA' : 'SELECTED WORKS'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#10203A] dark:text-[#F1F5F9] mt-2">
            {lang === 'id' ? 'Kontribusi & Pengalaman Nyata.' : 'Selected Works.'}
          </h2>
        </div>

        {/* Featured Bendahara RT Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left: 2 Landscape Proof Photos for Laporan Bendahara */}
          <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#E5ECF6] dark:border-[#1E293B] bg-[#F4F7FB] dark:bg-[#0B1120] p-3 flex flex-col gap-3 justify-center">
            <div
              onClick={() => setLightboxSrc('/images/bendahara-1.jpg')}
              className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-[#E5ECF6] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] cursor-pointer"
            >
              <img
                src="/images/bendahara-1.jpg"
                alt="Kartu Iuran & Catatan Kas Bendahara RT"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div
              onClick={() => setLightboxSrc('/images/bendahara-2.png')}
              className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-[#E5ECF6] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] cursor-pointer"
            >
              <img
                src="/images/bendahara-2.png"
                alt="Laporan Kas Excel Bendahara RT"
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Right: Bendahara RT Details */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#3B82F6] font-medium">
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>{lang === 'id' ? 'ADMINISTRASI KEUANGAN' : 'FINANCIAL ADMINISTRATION'}</span>
                </span>
                <span className="text-[11px] font-medium text-[#3B82F6] bg-[#EFF6FF] dark:bg-[#1E293B] border border-[#DBEAFE] dark:border-[#334155] px-2.5 py-0.5 rounded-full">
                  {lang === 'id' ? 'Pengalaman Nyata' : 'Real Experience'}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#10203A] dark:text-[#F1F5F9]">
                {lang === 'id'
                  ? 'Bendahara RT — Laporan Keuangan Komplek'
                  : 'Neighborhood Treasurer (Bendahara RT)'}
              </h3>

              <p className="text-sm sm:text-base text-[#526480] dark:text-[#94A3B8] leading-relaxed">
                {lang === 'id'
                  ? 'Mengelola pencatatan keuangan lingkungan RT di komplek tempat tinggal, mulai dari pendataan iuran warga, pencatatan kas masuk dan keluar, hingga penyusunan laporan keuangan bulanan yang rapi dan transparan.'
                  : 'Managed neighborhood financial records, including resident dues tracking, cash inflow and outflow documentation, and transparent monthly financial reporting.'}
              </p>

              <ul className="space-y-2 pt-1">
                {(lang === 'id'
                  ? [
                      'Pencatatan iuran rutin warga dan rekapitulasi kas masuk/keluar.',
                      'Penyusunan laporan keuangan bulanan menggunakan Microsoft Excel.',
                      'Menjaga akurasi data serta transparansi laporan kepada pengurus dan warga.',
                    ]
                  : [
                      'Recorded routine resident dues and cash inflow/outflow summaries.',
                      'Prepared monthly financial reports using Microsoft Excel.',
                      'Maintained data accuracy and report transparency for residents.',
                    ]
                ).map((item) => (
                  <li
                    key={item}
                    className="text-sm text-[#10203A] dark:text-[#E2E8F0] flex items-start gap-2.5"
                  >
                    <span className="text-[#3B82F6] mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-[#E5ECF6] dark:border-[#1E293B]">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="text-xs bg-[#F4F7FB] dark:bg-[#0B1120] border border-[#DCE6F5] dark:border-[#1E293B] text-[#526480] dark:text-[#94A3B8] px-2.5 py-1 rounded-md"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      <ImageLightbox
        src={lightboxSrc}
        alt="Laporan Bendahara RT"
        onClose={() => setLightboxSrc(null)}
      />
    </section>
  );
};
