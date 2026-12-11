import { FC } from 'react';
import Image from 'next/image';

import SectionTitle from '@/components/ui/SectionTitle';
import SectionOpacity from '@/components/ui/SectionOpacity';

interface Props {}

const Index: FC<Props> = () => {
  return (
    <section id="about" className="border-t border-gray-1 bg-gradient-to-b py-[6vw] md:py-[4vw] z-0">
      <SectionOpacity classes='z-2'>
        <div className="px-[6vw] md:px-[3vw] pt-[3vw]">
          <span className="mb-3 block font-mono text-[11px] uppercase tracking-[0.2em] text-text-1/50 md:text-center">
            01 // Background
          </span>
          <SectionTitle title="ABOUT." classes="z-10" />
        </div>
        <div className="relative self-start px-[6vw] md:px-[3vw] pb-[5vw] pt-[3vw]">
          <div className="flex space-x-[5vw] md:space-x-0 md:flex-col md:space-y-[3vw] md:items-center">
            <div className="flex grow-[4] basis-0 flex-col justify-between gap-6">
              <p className="text-[2.1vw] leading-[1.35] md:text-[3.8vw] md:leading-[1.3] md:text-balance md:text-center">
                I&apos;m Haneef S., a Full-Stack Developer and QA Tester from Kakinada, India. I build responsive websites and mobile apps with clean code and thorough testing so ideas turn into reliable digital products.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-gray-1 pt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-text-1/55 md:justify-center">
                <span>Ex-HCL Technologies</span>
                <span>Krify UI/UX</span>
                <span>Andhra University · MSCS AI</span>
              </div>
            </div>

            <div className="relative h-[20vw] w-[30vw] md:h-[40vw] md:max-w-[90%] md:text-center grow-[3] md:w-full basis-0 md:basis-[initial] overflow-hidden border border-gray-1 bg-bg-2">
              <Image
                src="/images/hands_v2.jpg"
                alt="Creative collaboration"
                fill
                sizes="(max-width: 600px) 90vw, 35vw"
                className="object-cover transition hover:brightness-110"
              />
            </div>
          </div>
        </div>
      </SectionOpacity>
    </section>
  );
};
export default Index;
