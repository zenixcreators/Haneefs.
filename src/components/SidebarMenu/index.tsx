import { FC, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

import CustomLink from './Link';

import { NAV_ITEMS } from '@/data';

import { menuSlide } from '@/shared/utils/animations';
import { scrollToSection } from '@/shared/utils';

interface Props {
  close: () => void;
}


const Index: FC<Props> = ({ close }) => {
  const [selectedIndicator, setSelectedIndicator] = useState(null);

  const smoothScroll = (id: string) => {
    scrollToSection(id);
    close();
  };
  return (
    <>
      <motion.div
        variants={menuSlide}
        initial="initial"
        animate="enter"
        exit="exit"
        className="fixed right-0 top-0 z-[4000] h-screen w-[32vw] md:w-[82vw] border-l border-gray-1 bg-bg-1 pb-[6vw] pl-[6vw] pr-[5vw] pt-[6.5rem] text-text-1"
      >
        <div className='mb-[2.2vw] w-full border-b border-gray-1 pb-[0.6vw] font-mono uppercase text-text-1/60'>
          <h3 className='text-[0.85vw] md:text-xs tracking-[0.2em] leading-[1.1]'>01 // Navigation</h3>
        </div>
        <div className='flex flex-col h-full justify-between'>

          <div className="flex flex-col justify-end space-y-[0.1vw]" onMouseLeave={() => setSelectedIndicator(null)}>
            {NAV_ITEMS.map((item, index) => (
              <CustomLink
                handleClick={() => smoothScroll(item.href)}
                key={item.title}
                data={{ ...item, index }}
                isActive={selectedIndicator === item.href}
                setSelectedIndicator={setSelectedIndicator}
              />
            ))}
          </div>

          <Link
            href="/book"
            onClick={close}
            className='flex w-full items-center justify-between border border-gray-1 bg-bg-2 px-4 py-3 font-mono text-xs uppercase tracking-widest text-text-1 transition hover:border-primary/60'
          >
            <span>Start a Project</span>
            <span>→</span>
          </Link>
        </div>


      </motion.div>
      <div
        aria-label="button"
        onClick={close}
        className="fixed bottom-0 left-0 right-0 top-0 z-[750] bg-bg-1/60 transition"
      ></div>
    </>
  );
};
export default Index;
