'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';

interface DecryptTextProps {
  text: string;
  speed?: number;
  maxIterations?: number;
  className?: string;
  delay?: number;
}

export default function DecryptText({
  text,
  speed = 50,
  maxIterations = 10,
  className = '',
  delay = 0,
}: DecryptTextProps) {
  const [displayText, setDisplayText] = useState('');
  const [isDecrypting, setIsDecrypting] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView || isDecrypting) return;

    let iteration = 0;
    let interval: NodeJS.Timeout;

    const startDecryption = () => {
      setIsDecrypting(true);
      interval = setInterval(() => {
        setDisplayText((prev) =>
          text
            .split('')
            .map((letter, index) => {
              if (index < iteration) {
                return text[index];
              }
              if (letter === ' ') return ' ';
              return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
            })
            .join('')
        );

        if (iteration >= text.length) {
          clearInterval(interval);
        }

        iteration += 1 / (maxIterations / 3);
      }, speed);
    };

    const timeout = setTimeout(startDecryption, delay * 1000);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [isInView, text, speed, maxIterations, delay, isDecrypting]);

  return (
    <span ref={ref} className={className}>
      {displayText || text.replace(/./g, '█')}
    </span>
  );
}
