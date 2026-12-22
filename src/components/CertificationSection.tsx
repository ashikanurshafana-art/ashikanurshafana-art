import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight, X, FolderOpen } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';

interface ArchiveCert {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credential?: string;
  image?: string;
  isPlaceholder?: boolean;
}

interface FolderCategory {
  id: string;
  name: string;
  subtitle: string;
  certificates: ArchiveCert[];
}

const FOLDERS: FolderCategory[] = [
  {
    id: 'data-management',
    name: 'Data Management Staff',
    subtitle: 'BNSP',
    certificates: [
      {
        id: 'cert-bnsp',
        title: 'Sertifikat Kompetensi — Data Management Staff',
        issuer: 'Badan Nasional Sertifikasi Profesi (BNSP) · LSP-TK DKI Jakarta',
        date: '1 September 2025',
        credential: 'No. 63111 3511 3 0027634 2025',
        image: '/images/cert-bnsp.jpg',
      },
    ],
  },
  {
    id: 'cisco-networking',
    name: 'Cisco Networking',
    subtitle: 'Networking Academy',
    certificates: [
      {
        id: 'cert-cisco-ccna',
        title: 'CCNA: Switching, Routing, and Wireless Essentials',
        issuer: 'Cisco Networking Academy · Universitas Pamulang',
        date: '17 Sep 2026',
        credential: 'Cert ID: 2beffcb4-a4f1-46fa-a09d-04fe26b1cb2c',
        image: '/images/cert-cisco.jpg',
      },
    ],
  },
];

const ALL_CERTS = FOLDERS.flatMap((f) => f.certificates);

export const CertificationSection: React.FC = () => {
  const { lang } = useLocale();
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);
  const [activeCert, setActiveCert] = useState<ArchiveCert | null>(null);

  const openFolder = FOLDERS.find((f) => f.id === openFolderId) || null;

  const handleNavigateCert = (dir: -1 | 1) => {
    if (!activeCert) return;
    const idx = ALL_CERTS.findIndex((c) => c.id === activeCert.id);
    const nextIdx = (idx + dir + ALL_CERTS.length) % ALL_CERTS.length;
    setActiveCert(ALL_CERTS[nextIdx]);
  };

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

        {/* 2 Interactive 3D Glass Folders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {FOLDERS.map((folder) => {
            const isOpen = openFolderId === folder.id;
            const previewCert = folder.certificates[0];

            return (
              <motion.div
                key={folder.id}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                onClick={() => setOpenFolderId(isOpen ? null : folder.id)}
                className="group relative cursor-pointer select-none pt-5"
              >
                {/* Folder Back Panel + Top Tab */}
                <div className="relative h-56 rounded-2xl border border-[#CBD8EB] dark:border-[#334155] bg-[#E2E8F0]/75 dark:bg-[#1E293B]/80 shadow-sm">
                  {/* Top Folder Tab */}
                  <div className="absolute -top-4 left-0 w-28 h-5 rounded-t-xl border border-b-0 border-[#CBD8EB] dark:border-[#334155] bg-[#E2E8F0]/75 dark:bg-[#1E293B]/80" />

                  {/* Single Layered Document Preview inside folder */}
                  <motion.div
                    animate={{ y: isOpen ? -14 : 0 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                    className="absolute inset-x-4 top-3 bottom-10 rounded-xl border border-[#DCE6F5] dark:border-[#334155] bg-[#FFFFFF] dark:bg-[#0F172A] shadow-md overflow-hidden group-hover:-translate-y-2 transition-transform duration-300"
                  >
                    {previewCert.image ? (
                      <img
                        src={previewCert.image}
                        alt={previewCert.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full p-4 flex flex-col justify-between bg-gradient-to-br from-[#FFFFFF] to-[#EFF6FF] dark:from-[#0F172A] dark:to-[#1E293B]">
                        <div className="flex items-center justify-between">
                          <Award className="w-5 h-5 text-[#3B82F6]" />
                          <span className="font-mono text-[10px] text-[#526480] dark:text-[#94A3B8]">
                            {previewCert.date}
                          </span>
                        </div>
                        <p className="font-display text-xs font-semibold text-[#10203A] dark:text-[#F1F5F9] line-clamp-2">
                          {previewCert.title}
                        </p>
                      </div>
                    )}
                  </motion.div>

                  {/* Front Translucent Frosted Glass Panel */}
                  <div className="absolute inset-x-0 bottom-0 h-36 rounded-2xl border border-white/40 dark:border-white/15 bg-[#1E3A8A]/75 dark:bg-[#0F172A]/80 backdrop-blur-md p-5 flex items-end justify-between shadow-[0_12px_30px_rgba(16,32,58,0.18)]">
                    <div className="space-y-0.5">
                      <span className="font-display text-2xl font-bold text-[#FFFFFF] leading-none block">
                        {folder.certificates.length}
                      </span>
                      <h3 className="font-display text-sm font-semibold text-[#FFFFFF] tracking-tight">
                        {folder.name}
                      </h3>
                      <p className="text-[11px] text-[#BFDBFE]">{folder.subtitle}</p>
                    </div>

                    <div className="w-9 h-9 rounded-xl border border-white/25 bg-white/10 flex items-center justify-center text-[#FFFFFF] group-hover:bg-white/20 transition-colors">
                      <span className="font-mono text-xs tracking-widest">•••</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Opened Folder Gallery */}
        <AnimatePresence>
          {openFolder && (
            <motion.div
              initial={{ opacity: 0, y: 14, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden mt-8"
            >
              <div className="rounded-2xl border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 shadow-sm space-y-5">
                <div className="flex items-center justify-between border-b border-[#E5ECF6] dark:border-[#1E293B] pb-4">
                  <div className="flex items-center gap-2.5">
                    <FolderOpen className="w-4 h-4 text-[#3B82F6]" />
                    <h3 className="font-display text-base font-semibold text-[#10203A] dark:text-[#F1F5F9]">
                      {openFolder.name} ({openFolder.certificates.length})
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpenFolderId(null)}
                    className="p-1 text-[#526480] hover:text-[#10203A] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]"
                    aria-label="Close folder"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {openFolder.certificates.map((cert) => (
                    <div
                      key={cert.id}
                      onClick={() => setActiveCert(cert)}
                      className="group cursor-pointer rounded-xl border border-[#E5ECF6] dark:border-[#1E293B] bg-[#F4F7FB] dark:bg-[#0B1120] hover:border-[#3B82F6] transition-colors overflow-hidden"
                    >
                      <div className="aspect-[16/10] bg-[#FFFFFF] dark:bg-[#111827] border-b border-[#E5ECF6] dark:border-[#1E293B] overflow-hidden flex items-center justify-center">
                        {cert.image ? (
                          <img
                            src={cert.image}
                            alt={cert.title}
                            loading="lazy"
                            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="p-4 text-center space-y-1.5">
                            <Award className="w-7 h-7 text-[#3B82F6] mx-auto" />
                            <p className="font-mono text-[10px] text-[#526480] dark:text-[#94A3B8]">
                              {cert.date}
                            </p>
                          </div>
                        )}
                      </div>
                      <div className="p-4 space-y-1">
                        <h4 className="font-display text-sm font-semibold text-[#10203A] dark:text-[#F1F5F9] group-hover:text-[#3B82F6] transition-colors">
                          {cert.title}
                        </h4>
                        <p className="text-xs text-[#526480] dark:text-[#94A3B8]">{cert.issuer}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Certificate Modal Preview with Navigation */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#0B1120]/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5ECF6] dark:border-[#1E293B]">
                <span className="font-mono text-xs text-[#3B82F6] font-medium">
                  {activeCert.date}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleNavigateCert(-1)}
                    aria-label="Previous certificate"
                    className="p-1.5 rounded-lg border border-[#E5ECF6] dark:border-[#1E293B] text-[#526480] hover:text-[#3B82F6]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigateCert(1)}
                    aria-label="Next certificate"
                    className="p-1.5 rounded-lg border border-[#E5ECF6] dark:border-[#1E293B] text-[#526480] hover:text-[#3B82F6]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveCert(null)}
                    aria-label="Close modal"
                    className="p-1.5 text-[#526480] hover:text-[#10203A] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-4">
                {activeCert.image ? (
                  <div className="max-h-[60vh] rounded-xl border border-[#E5ECF6] dark:border-[#1E293B] overflow-hidden bg-[#F4F7FB] dark:bg-[#0B1120] flex justify-center">
                    <img
                      src={activeCert.image}
                      alt={activeCert.title}
                      className="max-h-[60vh] w-auto object-contain"
                    />
                  </div>
                ) : (
                  <div className="h-48 rounded-xl border border-dashed border-[#CBD8EB] dark:border-[#334155] bg-[#F4F7FB] dark:bg-[#0B1120] flex flex-col items-center justify-center text-center p-6">
                    <Award className="w-9 h-9 text-[#3B82F6] mb-2" />
                    <p className="text-sm font-semibold text-[#10203A] dark:text-[#F1F5F9]">
                      {activeCert.title}
                    </p>
                    <p className="text-xs text-[#526480] dark:text-[#94A3B8] mt-1">
                      {activeCert.issuer}
                    </p>
                  </div>
                )}

                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold text-[#10203A] dark:text-[#F1F5F9]">
                    {activeCert.title}
                  </h3>
                  <p className="text-xs text-[#526480] dark:text-[#94A3B8]">
                    {activeCert.issuer}
                  </p>
                  {activeCert.credential && (
                    <p className="font-mono text-[11px] text-[#3B82F6] pt-1">
                      {activeCert.credential}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
