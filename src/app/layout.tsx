import type { Metadata } from 'next';
import { Montserrat, JetBrains_Mono } from 'next/font/google';

import SmoothScroll from '@/components/SmoothScroll';
import '@/shared/styles/globals.scss';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Haneef S. — Full-Stack Developer & QA Tester',
  description:
    'Full-Stack Developer, QA Tester, and UI/UX Designer from Kakinada, India. Building responsive web & mobile apps with thorough manual and automated testing.',
  openGraph: {
    title: 'Haneef S. — Full-Stack Developer & QA Tester',
    description:
      'Full-Stack Developer, QA Tester, and UI/UX Designer from Kakinada, India. Building reliable web & mobile applications.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${jetbrainsMono.variable}`}>
      <body className={`${montserrat.className} bg-bg-1 antialiased`}>
        <SmoothScroll />
        <main className="relative z-[1]">{children}</main>
      </body>
    </html>
  );
}
