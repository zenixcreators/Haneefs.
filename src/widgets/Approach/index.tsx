import { FC } from 'react';

import SectionTitle from '@/components/ui/SectionTitle';
import SectionOpacity from '@/components/ui/SectionOpacity';
import HoverCards from '@/components/ui/HoverCards';

import { APPROACH_CARDS } from '@/data';

interface Props {}

const Index: FC<Props> = () => {
  return (
    <section id="approach" className="border-t border-gray-1 py-[6vw] pb-[12vw]">
      <SectionOpacity>
        <div className="px-[6vw] md:px-[3vw] pt-[2.5vw]">
          <span className="mb-3 block font-mono text-[11px] uppercase tracking-[0.2em] text-text-1/50 md:text-center">
            03 // Process
          </span>
          <SectionTitle title="APPROACH." classes="top-0 z-20" />
        </div>
        <div className="px-[6vw] md:px-[3vw] pt-[2.5vw]">
          <HoverCards cards={APPROACH_CARDS} />
        </div>
      </SectionOpacity>
    </section>
  );
};
export default Index;
