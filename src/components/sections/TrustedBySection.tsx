"use client";

import React from 'react';
import Marquee from 'react-fast-marquee';

const logos = [
  { name: 'VA', src: '/images/clients/va.jpg' },
  { name: 'Treasury', src: '/images/treasury-building.jpg' },
  { name: 'IRS', src: '/images/clients/irs.png' },
  { name: 'OCC', src: '/images/clients/occ.jpg' },
  { name: 'CMS', src: '/images/clients/cms.png' },
  { name: 'HHS', src: '/images/clients/hhs.png' },
  { name: 'GSA', src: '/images/clients/gsa.png' },
  { name: 'CDAO', src: '/images/contracts/cdao.png' },
];

export default function TrustedBySection() {
  return (
    <section className="w-full py-12 bg-black border-b border-white/5 overflow-hidden">
      <div className="w-full mx-auto">
        <p className="text-center text-[#444] font-mono text-xs uppercase tracking-[0.25em] mb-10">
          Trusted By Leading Agencies
        </p>

        <Marquee
          gradient={true}
          gradientColor="#07080D"
          gradientWidth={100}
          speed={40}
          pauseOnHover={true}
          autoFill={true}
        >
          <div className="flex items-center gap-16 md:gap-24 px-8 md:px-12">
            {logos.map((logo, index) => (
              <div
                key={index}
                className="h-10 md:h-14 flex items-center justify-center opacity-40 grayscale hover:grayscale-0 hover:opacity-80 transition-all duration-500 cursor-pointer"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="max-h-full max-w-[120px] object-contain"
                />
              </div>
            ))}
          </div>
        </Marquee>
      </div>
    </section>
  );
}
