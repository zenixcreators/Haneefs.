import { ClassValue, clsx } from 'clsx';
import type Lenis from 'lenis';
import { twMerge } from 'tailwind-merge';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset: -58 });
    return;
  }

  el.scrollIntoView({ behavior: 'smooth' });
}
