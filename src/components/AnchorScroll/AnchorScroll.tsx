"use client";

import { useEffect } from 'react';

const MIN_DURATION = 600;
const MAX_DURATION = 1100;

const easeInOut = (progress: number) =>
  progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;

const getTargetTop = (target: HTMLElement) => {
  const maxTop = document.documentElement.scrollHeight - window.innerHeight;
  return Math.min(target.getBoundingClientRect().top + window.scrollY, maxTop);
};

const AnchorScroll = () => {
  useEffect(() => {
    let frame = 0;

    const stop = () => window.cancelAnimationFrame(frame);

    const handleClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const target = link && document.getElementById(link.hash.slice(1));
      const isPlainClick =
        event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

      if (
        !target ||
        !isPlainClick ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }

      event.preventDefault();
      stop();

      const { hash } = link;
      const startTop = window.scrollY;
      const distance = Math.abs(getTargetTop(target) - startTop);
      const duration = Math.min(MIN_DURATION + distance * 0.12, MAX_DURATION);
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min(Math.max((now - startTime) / duration, 0), 1);
        const top = startTop + (getTargetTop(target) - startTop) * easeInOut(progress);

        window.scrollTo({ top, behavior: 'instant' });

        if (progress < 1) {
          frame = window.requestAnimationFrame(step);
        } else {
          window.location.hash = hash;
        }
      };

      frame = window.requestAnimationFrame(step);
    };

    document.addEventListener('click', handleClick);
    window.addEventListener('wheel', stop, { passive: true });
    window.addEventListener('touchstart', stop, { passive: true });
    window.addEventListener('keydown', stop);

    return () => {
      stop();
      document.removeEventListener('click', handleClick);
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchstart', stop);
      window.removeEventListener('keydown', stop);
    };
  }, []);

  return null;
};

export default AnchorScroll;
