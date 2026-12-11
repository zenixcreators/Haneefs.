'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

import { scrollToSection } from '@/shared/utils';

const CREDENTIALS = [
  {
    label: 'Upwork Track Record',
    value: '₹4,17,238+',
    detail: '5.0★ Rating · Rising Talent',
  },
  {
    label: 'Engineering',
    value: 'HCL Technologies',
    detail: 'Senior Software Developer',
  },
  {
    label: 'UI/UX Design',
    value: 'Krify · Google Certified',
    detail: 'Web & Mobile Product Systems',
  },
  {
    label: 'Education',
    value: 'Andhra University',
    detail: 'MSCS, Artificial Intelligence',
  },
];

const DISCIPLINES = ['Full-Stack Web', 'Android Apps', 'QA Automation', 'Manual Testing', 'UI/UX Design'];

const Hero = () => {
  return (
    <section
      id="main"
      className="relative flex min-h-screen flex-col justify-between pt-[3.6rem]"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(230, 224, 233, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(230, 224, 233, 0.03) 1px, transparent 1px)',
        backgroundSize: '4.5rem 4.5rem',
      }}
    >
      {/* Top editorial metadata strip */}
      <div className="flex items-center justify-between border-b border-gray-1 px-[6vw] py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-text-1/60 md:px-[4vw]">
        <span>00 // Full-Stack Dev &amp; QA</span>
        <span className="md:hidden">Kakinada, India · IST</span>
        <span className="hidden md:inline">Kakinada, IN</span>
      </div>

      {/* Main 12-column asymmetric Swiss grid */}
      <div className="grid flex-1 grid-cols-12 px-[6vw] md:grid-cols-1 md:px-[4vw]">
        {/* Left editorial column */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-8 flex flex-col justify-between border-r border-gray-1 py-12 pr-[4vw] md:col-span-1 md:border-b md:border-r-0 md:py-8 md:pr-0"
        >
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2.5 border border-gray-1 bg-bg-2/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
              <span>Haneef S.</span>
              <span className="text-text-1/30">/</span>
              <span className="text-text-1/75">Rising Talent · Verified</span>
            </div>

            <h1 className="max-w-[18ch] text-[clamp(2.2rem,4.5vw,4.75rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-text-1">
              Web &amp; mobile apps built cleanly tested to hold up in production.
            </h1>

            <p className="max-w-[54ch] text-[clamp(0.95rem,1.2vw,1.125rem)] leading-relaxed text-text-1/75">
              I&apos;m a Full-Stack Developer and QA Tester from Kakinada, India. I design responsive interfaces, write
              maintainable code, and run thorough manual and automated testing so products ship without surprises.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center gap-3 bg-text-1 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-bg-1 transition hover:bg-primary"
            >
              <span>Start a Project</span>
              <span aria-hidden="true">→</span>
            </Link>

            <button
              type="button"
              onClick={() => scrollToSection('experience')}
              className="inline-flex items-center gap-3 border border-gray-1 bg-bg-1/80 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-text-1 transition hover:border-text-1/60"
            >
              <span>Client Work &amp; Earnings</span>
              <span aria-hidden="true">↓</span>
            </button>
          </div>
        </motion.div>

        {/* Right verified ledger column */}
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-4 flex flex-col justify-between py-12 pl-[3.5vw] md:col-span-1 md:py-8 md:pl-0"
        >
          <div>
            <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-text-1/55">
              <span>Verified Record</span>
              <span>01 — 04</span>
            </div>

            <div className="divide-y divide-gray-1 border-y border-gray-1">
              {CREDENTIALS.map((item) => (
                <div key={item.label} className="py-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-1/50">{item.label}</div>
                  <div className="mt-1 text-lg font-bold tracking-tight text-text-1">{item.value}</div>
                  <div className="mt-0.5 text-xs text-text-1/65">{item.detail}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between pt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-text-1/55">
            <span>Portfolio</span>
            <button
              type="button"
              onClick={() => scrollToSection('experience')}
              className="text-primary transition hover:underline"
            >
              Pico App · Portfolio →
            </button>
          </div>
        </motion.aside>
      </div>

      {/* Bottom discipline strip */}
      <div className="flex items-center justify-between border-t border-gray-1 px-[6vw] py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-text-1/55 md:px-[4vw]">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          {DISCIPLINES.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="shrink-0 text-text-1/70 transition hover:text-primary md:hidden"
        >
          Scroll ↓
        </button>
      </div>
    </section>
  );
};

export default Hero;
