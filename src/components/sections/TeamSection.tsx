"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { team, interns, alumniDestinations } from "@/data/team";
import Image from "next/image";

export default function TeamSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const muralRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Parallax for mural
      gsap.to(muralRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });

      // Cascading grid animation
      gsap.fromTo(
        ".team-card",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".team-grid",
            start: "top center+=100",
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full py-32 bg-[#07080D] overflow-hidden border-t border-white/5">
      
      {/* Background Mural Parallax */}
      <div className="absolute inset-0 w-full h-[130%] -top-[15%] z-0 overflow-hidden pointer-events-none">
        <div ref={muralRef} className="absolute inset-0 w-full h-full opacity-30 mix-blend-screen transition-opacity duration-1000">
          <Image 
            src="/images/team-mural.jpg" 
            alt="SoKat Office Mural" 
            fill
            className="object-cover object-center grayscale brightness-50 contrast-125"
            priority
          />
          {/* Gradient Overlays for smooth blending */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-[#020202]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020202] via-transparent to-[#020202]" />
          <div className="absolute inset-0 bg-[#1B6FE8]/10 mix-blend-overlay" />
        </div>
      </div>

      <div className="relative z-10 max-w-[100rem] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Section Header */}
        <div className="mb-24 md:w-1/2">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[2px] w-12 bg-white/50"></span>
            <span className="text-white/60 font-mono tracking-widest uppercase text-sm">The Architects</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-8 leading-none drop-shadow-xl">
            Built by Visionaries. <br />
            <span className="text-[#1B6FE8]">Powered by JHU.</span>
          </h2>
          <p className="text-gray-300 text-xl leading-relaxed max-w-2xl font-light drop-shadow-md">
            Our talent incubator draws exclusively from top-tier academic institutions, combining world-class research with relentless engineering execution.
          </p>
        </div>

        {/* Cascading Team Grid */}
        <div className="team-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 gap-y-16">
          {team.map((member, idx) => (
            <div key={idx} className={`team-card group relative ${idx % 2 === 1 ? 'xl:mt-16' : ''}`}>
              
              {/* Photo Container */}
              <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden mb-6 bg-white/5 border border-white/10 shadow-2xl">
                {/* Fallback pattern if image is missing/broken */}
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]" />
                
                <Image 
                  src={`/images/team/${member.id}.jpg`}
                  alt={member.name}
                  fill
                  className="object-cover object-center filter grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
                
                {/* High contrast overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080D]/90 via-[#07080D]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <p className="text-sm text-gray-300 font-mono leading-relaxed transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                    {member.description}
                  </p>
                </div>
              </div>

              {/* Text Info */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-white tracking-tight">{member.name}</h3>
                </div>
                <p className="text-[#1B6FE8] font-mono text-sm tracking-wide mb-1 uppercase">{member.role}</p>
                <p className="text-white/40 font-mono text-xs uppercase">{member.affiliation}</p>
              </div>
              
            </div>
          ))}
        </div>

        {/* JHU Pipeline Band */}
        <div className="mt-32 pt-16 flex flex-col lg:flex-row items-center gap-12 border-t border-white/10 relative z-10">
          <div className="lg:w-2/3">
            <div className="flex items-center gap-4 mb-4">
               <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm">ACADEMIC ENGINE</span>
            </div>
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed font-light">
              Our solutions are powered by Johns Hopkins University research. Every member of our executive team holds a faculty appointment at JHU. Our engineers are JHU graduates from Astronomy, Applied Mathematics, Computer Science, Finance, Law, and Statistics.
            </p>
          </div>
          <div className="lg:w-1/3 flex items-center gap-4 md:gap-8 justify-start lg:justify-end">
            <span className="text-xl font-bold text-white/50">JHU</span>
            <span className="text-[#1B6FE8]">→</span>
            <span className="text-xl font-bold text-white">SoKat</span>
            <span className="text-[#1B6FE8]">→</span>
            <span className="text-xl font-bold text-white">Gov</span>
          </div>
        </div>

      </div>
    </section>
  );
}
