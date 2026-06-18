"use client";

import { motion } from "framer-motion";

export default function GlowDivider({ className = "my-20" }: { className?: string }) {
  return (
    <div className={`relative w-full h-px ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1B6FE8]/40 to-transparent" />
      <motion.div
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 left-0 w-1/4 h-full bg-gradient-to-r from-transparent via-[#1B6FE8]/80 to-transparent"
      />
    </div>
  );
}
