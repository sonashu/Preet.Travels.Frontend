'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ClientInit() {
  const pathname = usePathname();

  useEffect(() => {
    let active = true;
    const run = () => {
      if (!active) return;
      if (typeof window.initThemeScripts === 'function') {
        window.initThemeScripts();
      } else {
        setTimeout(run, 50);
      }
    };
    setTimeout(run, 100);
    return () => {
      active = false;
    };
  }, [pathname]);

  return null;
}
