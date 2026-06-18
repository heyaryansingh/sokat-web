'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SECTORS = ["Federal Agencies", "Veterans Affairs", "National Defense", "Public Health", "Mission Teams"];

export function WordReel() {
  const [index, setIndex] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(i => (i + 1) % SECTORS.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);
  
  return (
    <span className="relative inline-block overflow-hidden h-[1.2em] align-bottom text-[#1B6FE8]">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="block absolute inset-0 text-left whitespace-nowrap"
        >
          {SECTORS[index]}
        </motion.span>
      </AnimatePresence>
      <span className="invisible">{SECTORS[0]}</span> {/* for correct width and height */}
    </span>
  );
}
