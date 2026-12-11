'use client';

import { FC, useEffect } from 'react';

import initCursor from '@/shared/utils/useShadowCursor';

interface Props {}

const Index: FC<Props> = () => {
  useEffect(() => {
    const cleanup = initCursor();
    return () => {
      if (typeof cleanup === 'function') cleanup();
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[-1] h-screen w-full">
      <canvas id="fluid" className="h-full w-full" />
    </div>
  );
};
export default Index;
