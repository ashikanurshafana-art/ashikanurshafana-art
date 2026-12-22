import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ImageIcon } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { useLocale } from '../context/LocaleContext';
import { ImageLightbox } from './ImageLightbox';

const SLIDE_PHOTOS: Record<string, string[]> = {
  'exp-01': [
    '/images/exp-notaris-1.jpg',
    '/images/exp-notaris-2.jpg',
    '/images/exp-notaris-3.jpg',
  ],
  'exp-02': [
    '/images/exp-ppkd-1.jpg',
    '/images/exp-ppkd-2.jpg',
    '/images/exp-ppkd-3.jpg',
  ],
  'exp-03': [
    '/images/exp-cisco-1.jpg',
    '/images/exp-cisco-2.jpg',
  ],
};

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
  }),
};

export const ExperienceSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const { lang } = useLocale();

  const current = EXPERIENCE_DATA[activeIndex];
  const photos = SLIDE_PHOTOS[current.id] || [];

  const handleSelectSlide = (idx: number) => {
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? EXPERIENCE_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === EXPERIENCE_DATA.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="journey" className="py-24 sm:py-28 border-b border-[#E5ECF6] dark:border-[#1E293B]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs tracking-[0.16em] text-[#3B82F6] font-medium">
              {lang === 'id' ? 'PENGALAMAN & PELATIHAN' : 'EXPERIENCE & JOURNEY'}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#10203A] dark:text-[#F1F5F9] mt-2">
              {lang === 'id' ? 'Perjalanan Profesional.' : 'My Professional Journey.'}
            </h2>
          </div>

          {/* Clean Slide Indicator Dots */}
          <div className="flex items-center gap-2">
            {EXPERIENCE_DATA.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={item.organization}
                onClick={() => handleSelectSlide(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === activeIndex
                    ? 'w-7 bg-[#3B82F6]'
                    : 'w-2.5 bg-[#DCE6F5] dark:bg-[#1E293B] hover:bg-[#93C5FD]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 3-Slide Interactive Container with Side Prev/Next Buttons */}
        <div className="relative">
          {/* Left Side Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="hidden lg:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] text-[#10203A] dark:text-[#F1F5F9] hover:border-[#3B82F6] hover:text-[#3B82F6] shadow-sm items-center justify-center transition-all hover:scale-105"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Right Side Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] text-[#10203A] dark:text-[#F1F5F9] hover:border-[#3B82F6] hover:text-[#3B82F6] shadow-sm items-center justify-center transition-all hover:scale-105"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="rounded-2xl border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF]/90 dark:bg-[#111827]/90 overflow-hidden shadow-sm">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Left: Photo Slot for each Experience Slide */}
                <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#E5ECF6] dark:border-[#1E293B] bg-[#F4F7FB] dark:bg-[#0B1120] min-h-[300px] flex flex-col justify-between overflow-hidden">
                  {photos.length > 0 ? (
                    <div className="grid grid-cols-2 gap-1.5 p-2 w-full h-full min-h-[300px]">
                      {photos.map((src, i) => (
                        <div
                          key={src}
                          onClick={() => setLightboxSrc(src)}
                          className={`group relative rounded-lg overflow-hidden border border-[#E5ECF6] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] cursor-pointer ${
                            photos.length === 2 || (photos.length === 3 && i === 2)
                              ? 'col-span-2 aspect-[16/10]'
                              : 'aspect-[4/3]'
                          }`}
                        >
                          <img
                            src={src}
                            alt={`${current.organization} ${i + 1}`}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-12 h-12 rounded-xl border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] flex items-center justify-center text-[#3B82F6] mb-3">
                        <ImageIcon className="w-5 h-5" />
                      </div>
                      <p className="font-mono text-xs text-[#10203A] dark:text-[#F1F5F9] font-medium">
                        SLIDE {current.index} · {current.organization}
                      </p>
                      <p className="text-xs text-[#526480] dark:text-[#94A3B8] mt-1">
                        {lang === 'id' ? 'Slot foto pengalaman' : 'Experience photo slot'}
                      </p>
                    </div>
                  )}
                </div>

                {/* Right: Experience Details */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#526480] dark:text-[#94A3B8]">
                      <span className="font-mono text-[#3B82F6] font-semibold">
                        {current.period}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#10203A] dark:text-[#F1F5F9]">
                      {current.organization}
                    </h3>
                    <p className="text-sm font-medium text-[#3B82F6]">{current.role}</p>

                    <p className="text-sm sm:text-base text-[#526480] dark:text-[#94A3B8] leading-relaxed pt-2">
                      {current.summary}
                    </p>

                    <ul className="space-y-2 pt-2">
                      {current.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="text-sm text-[#10203A] dark:text-[#E2E8F0] flex items-start gap-2.5"
                        >
                          <span className="text-[#3B82F6] mt-0.5">•</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E5ECF6] dark:border-[#1E293B]">
                    <div className="flex flex-wrap gap-2">
                      {current.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-[#F4F7FB] dark:bg-[#0B1120] border border-[#DCE6F5] dark:border-[#1E293B] text-[#526480] dark:text-[#94A3B8] px-2.5 py-1 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Mobile Prev/Next */}
                    <div className="flex lg:hidden items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous slide"
                        className="p-2 rounded-lg border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] text-[#10203A] dark:text-[#F1F5F9]"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next slide"
                        className="p-2 rounded-lg border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] text-[#10203A] dark:text-[#F1F5F9]"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <ImageLightbox
        src={lightboxSrc}
        alt={current.organization}
        onClose={() => setLightboxSrc(null)}
      />
    </section>
  );
};
