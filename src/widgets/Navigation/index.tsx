'use client';
import { FC, useEffect, useState } from 'react';
import Link from 'next/link';

import SidebarMenu from '@/components/SidebarMenu';
import { AnimatePresence } from 'framer-motion';
import { scrollToSection } from '@/shared/utils';

interface Props {}

const Index: FC<Props> = () => {
  const [isActive, setIsActive] = useState(false);
  const closeSidebar = () => setIsActive(false);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsActive(false);
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const scrollToTop = () => {
    scrollToSection('main');
    setIsActive(false);
  };

  return (
    <header>
      <div className="fixed left-0 right-0 top-0 z-[4001] flex items-center justify-between border-b border-gray-1 bg-bg-1/95 px-[6vw] py-3.5 md:px-[4vw]">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={scrollToTop}
            className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-text-1 transition hover:text-primary"
          >
            Haneef S.
          </button>
          <span className="h-3 w-[1px] bg-gray-1 md:hidden" />
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-text-1/70 md:hidden">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Available · 30+ hrs/wk</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/book"
            className="border border-gray-1 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-text-1/80 transition hover:border-primary/60 hover:text-text-1 md:hidden"
          >
            Book Project
          </Link>
          <button
            type="button"
            onClick={() => setIsActive(!isActive)}
            aria-expanded={isActive}
            aria-label={isActive ? 'Close menu' : 'Open menu'}
            className="flex items-center gap-2.5 border border-gray-1 bg-bg-2/70 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-text-1 transition hover:border-primary/60"
          >
            <span>{isActive ? 'Close' : 'Menu'}</span>
            <span className="flex flex-col gap-[3px]">
              <span
                className={`block h-[1px] w-3.5 bg-text-1 transition-transform duration-200 ${
                  isActive ? 'translate-y-[2px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-[1px] w-3.5 bg-text-1 transition-transform duration-200 ${
                  isActive ? '-translate-y-[2px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">{isActive && <SidebarMenu close={closeSidebar} />}</AnimatePresence>
    </header>
  );
};
export default Index;
