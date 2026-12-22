import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const SECTIONS = [
  { id: 'hero', label: 'PORTFOLIO' },
  { id: 'about', label: 'ABOUT' },
  { id: 'journey', label: 'EXPERIENCE' },
  { id: 'archive', label: 'ARCHIVE' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'works', label: 'WORKS' },
  { id: 'connect', label: 'CONTACT' },
];

export const SideRail: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });
  const markerY = useTransform(smoothProgress, [0, 1], [0, 124]);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.4;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= scrollMid) {
          setActiveIdx(i);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const current = SECTIONS[activeIdx];

  return (
    <aside
      aria-label="Section progress rail"
      className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center gap-4 select-none pointer-events-none"
    >
      {/* Vertical Blue & White Progress Track with moving 𑄝੭ */}
      <div className="relative w-[2px] h-36 bg-[#DCE6F5] dark:bg-[#1E293B] rounded-full">
        <motion.div
          style={{ scaleY: smoothProgress }}
          className="origin-top w-full h-full bg-[#3B82F6] rounded-full"
        />

        {/* Moving 𑄝੭ indicator */}
        <motion.div
          style={{ y: markerY }}
          className="absolute -left-3.5 top-0 w-7 h-5 rounded-full bg-[#FFFFFF] dark:bg-[#111827] border border-[#3B82F6] shadow-sm flex items-center justify-center"
        >
          <span className="text-[11px] leading-none text-[#3B82F6] font-semibold">
            𑄝੭
          </span>
        </motion.div>
      </div>

      {/* Animated Vertical Section Label */}
      <div className="h-24 flex items-center justify-center overflow-hidden">
        <motion.span
          key={current.label}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="font-mono text-[10px] tracking-[0.24em] text-[#526480] dark:text-[#94A3B8] [writing-mode:vertical-rl] rotate-180"
        >
          {current.label}
        </motion.span>
      </div>
    </aside>
  );
};
