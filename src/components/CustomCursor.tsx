import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoverType, setHoverType] = useState<'default' | 'photo' | 'link'>('default');

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX - 16}px, ${e.clientY - 16}px, 0)`;
      }
      setVisible((prev) => (prev ? prev : true));

      const target = e.target as HTMLElement | null;
      const nextType =
        target?.closest('img') || target?.closest('.cursor-pointer')
          ? 'photo'
          : target?.closest('a, button')
            ? 'link'
            : 'default';
      setHoverType((prev) => (prev === nextType ? prev : nextType));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed top-0 left-0 z-[9999] hidden lg:block will-change-transform"
    >
      <div
        className={`w-8 h-8 rounded-full border transition-all duration-200 flex items-center justify-center ${
          hoverType === 'photo'
            ? 'scale-150 border-[#3B82F6] bg-[#3B82F6]/15'
            : hoverType === 'link'
              ? 'scale-125 border-[#3B82F6]/70 bg-[#3B82F6]/10'
              : 'scale-100 border-[#3B82F6]/40'
        }`}
      >
        <div
          className={`rounded-full bg-[#3B82F6] transition-all duration-200 ${
            hoverType === 'photo' ? 'w-2 h-2' : 'w-1.5 h-1.5'
          }`}
        />
      </div>
    </div>
  );
};
