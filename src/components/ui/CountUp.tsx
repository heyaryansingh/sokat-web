'use client';
import { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);
  
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    let animId: number;

    const step = () => {
      start += 16;
      const progress = Math.min(start / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        animId = requestAnimationFrame(step);
      }
    };
    animId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animId);
  }, [inView, value]);
  
  return <span ref={ref}>{display}{suffix}</span>;
}
