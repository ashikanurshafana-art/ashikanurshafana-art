import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useLocale } from '../context/LocaleContext';

export const TradingCard3D: React.FC = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const { lang } = useLocale();

  // Drag motion values for interactive lanyard pull
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  // Dynamically stretch & rotate the lanyard strap so it ALWAYS stays connected to the card
  const strapAngle = useTransform([dragX, dragY], ([x, y]) => {
    const dx = Number(x);
    const dy = Number(y) + 84;
    return `${-Math.atan2(dx, dy) * (180 / Math.PI)}deg`;
  });

  const strapHeight = useTransform([dragX, dragY], ([x, y]) => {
    const dx = Number(x);
    const dy = Number(y) + 84;
    return Math.max(40, Math.sqrt(dx * dx + dy * dy));
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: -py * 10,
      y: px * 10,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div className="relative flex flex-col items-center select-none pt-2">
      {/* ==================== DYNAMIC CONNECTED LANYARD STRAP ==================== */}
      <div className="relative w-full h-20 flex justify-center pointer-events-none z-20">
        <motion.div
          style={{
            rotate: strapAngle,
            height: strapHeight,
          }}
          className="origin-top w-8 bg-[#3B82F6] border-x border-[#2563EB] flex items-center justify-center shadow-sm overflow-hidden"
        >
          <span className="font-mono text-[8px] font-semibold tracking-[0.2em] text-[#FFFFFF] whitespace-nowrap [writing-mode:vertical-rl] rotate-180">
            SOFTWARE ENGINEER
          </span>
        </motion.div>
      </div>

      {/* ==================== DRAGGABLE 3D ID CARD + ATTACHED CLIP ==================== */}
      <motion.div
        drag
        dragConstraints={{ left: -100, right: 100, top: -30, bottom: 110 }}
        dragElastic={0.35}
        dragSnapToOrigin
        style={{ x: dragX, y: dragY }}
        whileDrag={{ scale: 1.02, cursor: 'grabbing' }}
        className="relative -mt-1 flex flex-col items-center perspective-1600 cursor-grab active:cursor-grabbing z-30"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Metal Clasp / Ring attached directly to the card */}
        <div className="w-5 h-3.5 rounded-b-md border-2 border-[#94A3B8] bg-[#E2E8F0] dark:bg-[#334155] flex items-center justify-center -mb-1 z-10">
          <div className="w-1.5 h-1.5 rounded-full bg-[#64748B]" />
        </div>

        <div
          className="transition-transform duration-300 ease-out preserve-3d"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
          <div className="animate-card-float preserve-3d">
            <div className="relative w-[280px] h-[410px] sm:w-[300px] sm:h-[440px] animate-card-spin preserve-3d">
              {/* ==================== CARD FRONT ==================== */}
              <div className="absolute inset-0 backface-hidden rounded-2xl border border-[#DCE6F5] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-4 shadow-[0_18px_45px_rgba(59,130,246,0.12)] overflow-hidden flex flex-col justify-between">
                <div className="mx-auto w-10 h-1.5 rounded-full bg-[#E2E8F0] dark:bg-[#1E293B] mb-2" />

                <div className="flex items-center justify-between border-b border-[#E5ECF6] dark:border-[#1E293B] pb-2">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#3B82F6] font-medium">
                    PROFILE NO. 001
                  </span>
                  <span className="font-mono text-[10px] text-[#526480] dark:text-[#94A3B8]">
                    2026
                  </span>
                </div>

                <div className="relative my-3 flex-1 rounded-xl border border-[#E5ECF6] dark:border-[#1E293B] bg-[#F4F7FB] dark:bg-[#0B1120] overflow-hidden">
                  <img
                    src="/images/portrait-card.jpg"
                    alt="Ashika Nur Shafana"
                    className="w-full h-full object-cover object-top pointer-events-none"
                  />
                </div>

                <div className="space-y-1 border-t border-[#E5ECF6] dark:border-[#1E293B] pt-2.5">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-[#10203A] dark:text-[#F1F5F9] leading-tight">
                    Ashika Nur Shafana
                  </h3>
                  <p className="text-xs text-[#3B82F6] font-medium">
                    Software Engineer · Information Systems
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.12em] text-[#526480] dark:text-[#94A3B8] pt-0.5">
                    DRAG LANYARD · HOVER TO PAUSE
                  </p>
                </div>
              </div>

              {/* ==================== CARD BACK ==================== */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border border-[#DCE6F5] dark:border-[#1E293B] bg-[#F4F7FB] dark:bg-[#111827] p-5 shadow-[0_18px_45px_rgba(59,130,246,0.12)] overflow-hidden flex flex-col justify-between">
                <div className="mx-auto w-10 h-1.5 rounded-full bg-[#CBD8EB] dark:bg-[#1E293B] mb-2" />

                <div className="flex items-center justify-between border-b border-[#DCE6F5] dark:border-[#1E293B] pb-2">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#3B82F6] font-medium">
                    {lang === 'id' ? 'RINGKASAN PROFIL' : 'PROFILE SUMMARY'}
                  </span>
                  <span className="font-mono text-[10px] text-[#526480] dark:text-[#94A3B8]">
                    ANS-001
                  </span>
                </div>

                <div className="space-y-3.5 my-auto py-2">
                  <p className="text-xs leading-relaxed text-[#10203A] dark:text-[#E2E8F0]">
                    {lang === 'id'
                      ? 'Fokus pada Sistem Informasi, pengelolaan data, administrasi digital, teknologi jaringan, dan desain visual.'
                      : 'Focused on Information Systems, data management, digital administration, networking technology, and visual design.'}
                  </p>

                  <div className="space-y-1.5">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#526480] dark:text-[#94A3B8] uppercase">
                      {lang === 'id' ? 'Fokus Utama' : 'Core Focus'}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {['Data Management', 'Networking', 'Vector Design', 'Administration'].map(
                        (item) => (
                          <span
                            key={item}
                            className="text-[11px] bg-[#FFFFFF] dark:bg-[#0B1120] border border-[#DCE6F5] dark:border-[#1E293B] text-[#10203A] dark:text-[#E2E8F0] px-2.5 py-1 rounded-md"
                          >
                            {item}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#526480] dark:text-[#94A3B8] uppercase">
                      {lang === 'id' ? 'Pelatihan' : 'Training'}
                    </p>
                    <ul className="space-y-1 text-xs text-[#526480] dark:text-[#94A3B8]">
                      <li className="flex justify-between">
                        <span className="text-[#10203A] dark:text-[#F1F5F9]">PKL Notaris</span>
                        <span>2024</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-[#10203A] dark:text-[#F1F5F9]">Data Mgmt BNSP</span>
                        <span>2025</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-[#10203A] dark:text-[#F1F5F9]">Cisco Networking</span>
                        <span>2026</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="border-t border-[#DCE6F5] dark:border-[#1E293B] pt-2.5 flex items-center justify-between font-mono text-[10px] text-[#526480] dark:text-[#94A3B8]">
                  <span>SOFTWARE ENGINEER</span>
                  <span className="text-[#3B82F6]">
                    {lang === 'id' ? 'TARIK KARTU' : 'DRAG CARD'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
