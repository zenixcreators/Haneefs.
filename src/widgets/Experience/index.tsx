import { FC } from 'react';

import SectionTitle from '@/components/ui/SectionTitle';
import ServiceCard from '@/components/ServiceCard';

import { EXPERIENCE_CARDS } from '@/data';

interface Props {}

const Index: FC<Props> = () => {
  return (
    <section id="experience" className="relative border-t border-gray-1 py-[6vw] md:py-[4vw]">
      <div className="px-[6vw] md:px-[3vw] pt-[3vw] text-right md:text-center">
        <span className="mb-3 block font-mono text-[11px] uppercase tracking-[0.2em] text-text-1/50">
          04 // Client Work &amp; Upwork
        </span>
        <SectionTitle title="EXPERIENCE." classes="text-right" />
      </div>
      {EXPERIENCE_CARDS.map((card) => (
        <ServiceCard key={card.title} card={card} />
      ))}
    </section>
  );
};
export default Index;
