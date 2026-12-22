import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, X } from 'lucide-react';
import { CERTIFICATES_DATA, CertificateItem } from '../data/portfolioData';
import { useLocale } from '../context/LocaleContext';

export const CertificationSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const { lang } = useLocale();

  return (
    <section
      id="archive"
      className="py-24 sm:py-28 border-b border-[#E5ECF6] dark:border-[#1E293B] bg-[#F4F7FB]/80 dark:bg-[#0F172A]/80"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <span className="font-mono text-xs tracking-[0.16em] text-[#3B82F6] font-medium">
            {lang === 'id' ? 'ARSIP SERTIFIKAT' : 'CERTIFICATION ARCHIVE'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#10203A] dark:text-[#F1F5F9] mt-2">
            {lang === 'id' ? 'Arsip Sertifikat.' : 'Certification Archive.'}
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {CERTIFICATES_DATA.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              className="group cursor-pointer rounded-xl border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] hover:border-[#3B82F6] transition-colors p-6 flex flex-col justify-between gap-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] dark:bg-[#1E293B] border border-[#DBEAFE] dark:border-[#334155] flex items-center justify-center text-[#3B82F6]">
                  <Award className="w-5 h-5" />
                </div>
                <span className="font-mono text-[11px] text-[#526480] dark:text-[#94A3B8] bg-[#F4F7FB] dark:bg-[#0B1120] border border-[#DCE6F5] dark:border-[#1E293B] px-2.5 py-1 rounded-md">
                  {cert.period}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-xl font-semibold text-[#10203A] dark:text-[#F1F5F9] group-hover:text-[#3B82F6] transition-colors">
                  {cert.title}
                </h3>
                <p className="text-sm text-[#526480] dark:text-[#94A3B8]">{cert.issuer}</p>
              </div>

              <div className="pt-4 border-t border-[#E5ECF6] dark:border-[#1E293B] flex items-center justify-between text-xs">
                <span className="text-[#526480] dark:text-[#94A3B8]">
                  {lang === 'id' ? 'Dokumen Placeholder' : 'Placeholder Document'}
                </span>
                <span className="text-[#3B82F6] font-medium">
                  {lang === 'id' ? 'Lihat Detail →' : 'View Details →'}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {selectedCert && (
        <div
          className="fixed inset-0 z-50 bg-[#10203A]/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] shadow-xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5ECF6] dark:border-[#1E293B]">
              <span className="font-mono text-xs text-[#3B82F6] font-medium">
                {selectedCert.code}
              </span>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="p-1 text-[#526480] dark:text-[#94A3B8] hover:text-[#10203A] dark:hover:text-[#F1F5F9]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="h-44 rounded-xl border border-dashed border-[#CBD8EB] dark:border-[#334155] bg-[#F4F7FB] dark:bg-[#0B1120] flex flex-col items-center justify-center text-center p-6">
                <Award className="w-8 h-8 text-[#3B82F6] mb-2" />
                <p className="text-sm font-medium text-[#10203A] dark:text-[#F1F5F9]">
                  {selectedCert.title}
                </p>
                <p className="text-xs text-[#526480] dark:text-[#94A3B8] mt-1">
                  {lang === 'id'
                    ? 'File sertifikat asli belum diunggah.'
                    : 'Original certificate file has not been uploaded yet.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedCert.metadata.map((meta) => (
                  <div
                    key={meta.label}
                    className="rounded-lg border border-[#E5ECF6] dark:border-[#1E293B] bg-[#F4F7FB] dark:bg-[#0B1120] p-3"
                  >
                    <p className="font-mono text-[10px] text-[#526480] dark:text-[#94A3B8]">
                      {meta.label}
                    </p>
                    <p className="text-xs font-medium text-[#10203A] dark:text-[#F1F5F9] mt-1">
                      {meta.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
