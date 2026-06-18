"use client";

import { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";

// Dynamically import Globe to avoid SSR issues with react-globe.gl
const Globe = dynamic(() => import("react-globe.gl"), { ssr: false });

export default function FederalGlobe() {
  const [globeReady, setGlobeReady] = useState(false);
  const globeRef = useRef<any>(null);
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    return () => { isMounted.current = false; };
  }, []);

  const HQ = { lat: 39.2904, lng: -76.6122, name: "SoKat HQ", location: "Baltimore, MD", color: '#1B6FE8' };

  const partners = [
    { lat: 38.9002, lng: -77.0413, name: "Department of Veterans Affairs", location: "Washington, D.C.", color: '#1B6FE8' },
    { lat: 39.3000, lng: -76.7500, name: "Centers for Medicare & Medicaid Services", location: "Baltimore, MD", color: '#1B6FE8' },
    { lat: 38.8920, lng: -77.0300, name: "Internal Revenue Service", location: "Washington, D.C.", color: '#1B6FE8' },
    { lat: 38.8850, lng: -77.0200, name: "Office of the Comptroller of the Currency", location: "Washington, D.C.", color: '#1B6FE8' },
    { lat: 38.8870, lng: -77.0150, name: "Health and Human Services", location: "Washington, D.C.", color: '#1B6FE8' },
    { lat: 38.8950, lng: -77.0400, name: "General Services Administration", location: "Washington, D.C.", color: '#1B6FE8' },
    { lat: 38.8720, lng: -77.0562, name: "Pentagon — CDAO", location: "Arlington, VA", color: '#1B6FE8' },
    { lat: 38.8988, lng: -77.0423, name: "World Bank Group", location: "Washington, D.C.", color: '#C5A028' },
    { lat: 38.8462, lng: -77.3064, name: "ACT-IAC", location: "Fairfax, VA", color: '#C5A028' },
    { lat: 40.7128, lng: -74.0060, name: "EJEN", location: "New York, NY", color: '#C5A028' },
    { lat: 43.6510, lng: -79.3470, name: "Quandl", location: "Toronto, Canada", color: '#C5A028' },
    { lat: 47.6062, lng: -122.3321, name: "AWS", location: "Seattle, WA", color: '#C5A028' },
    { lat: 37.3688, lng: -122.0363, name: "Google Cloud", location: "Mountain View, CA", color: '#C5A028' },
    { lat: 37.3382, lng: -121.8863, name: "Windsurf", location: "San Jose, CA", color: '#C5A028' },
    { lat: 30.2672, lng: -97.7431, name: "Army Futures Command", location: "Austin, TX", color: '#1B6FE8' }
  ];

  // Map partners to arcs radiating from HQ
  const arcsData = partners.map(p => ({
    startLat: HQ.lat,
    startLng: HQ.lng,
    endLat: p.lat,
    endLng: p.lng,
    color: p.color
  }));

  const pointsData = [
    { lat: HQ.lat, lng: HQ.lng, size: 0.15, color: HQ.color, org: HQ.name, place: HQ.location },
    ...partners.map(p => ({ lat: p.lat, lng: p.lng, size: 0.07, color: p.color, org: p.name, place: p.location }))
  ];

  // Generate pulsing ring for HQ
  const ringsData = [{ lat: HQ.lat, lng: HQ.lng }];

  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (globeRef.current && globeReady) {
      globeRef.current.controls().enableZoom = false;
      
      globeRef.current.pointOfView({ lat: 39.8283, lng: -98.5795, altitude: 1.0 }, prefersReducedMotion ? 0 : 2000);
      
      globeRef.current.controls().autoRotate = false;
      setTimeout(() => {
        if (isMounted.current && globeRef.current) {
          if (!prefersReducedMotion) {
            globeRef.current.pointOfView({ lat: 39.8283, lng: -98.5795, altitude: 1.5 }, 2000);
          }
          globeRef.current.controls().autoRotate = true;
          globeRef.current.controls().autoRotateSpeed = -0.5;
        }
      }, 3000);
    }
  }, [globeReady, prefersReducedMotion]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
      className="w-full h-full opacity-90 z-10 cursor-grab active:cursor-grabbing"
    >
      <Globe
        ref={globeRef}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl="/textures/earth-night.jpg"
        arcsData={arcsData}
        arcColor="color"
        arcDashLength={0.4}
        arcDashGap={0.2}
        arcDashAnimateTime={2000}
        pointsData={pointsData}
        pointColor="color"
        pointAltitude="size"
        pointRadius={0.5}
        pointLabel={(d: any) => `
          <div style="background: rgba(7, 8, 13, 0.95); padding: 12px 16px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 4px 20px rgba(0,0,0,0.5); font-family: ui-sans-serif, system-ui, sans-serif;">
            <div style="color: ${d.color}; font-weight: 700; font-size: 15px; margin-bottom: 4px;">${d.org}</div>
            <div style="color: rgba(255,255,255,0.7); font-size: 12px; font-family: monospace; text-transform: uppercase; letter-spacing: 0.05em;">${d.place}</div>
          </div>
        `}
        ringsData={ringsData}
        ringColor={() => '#1B6FE8'}
        ringMaxRadius={3}
        ringPropagationSpeed={1}
        ringRepeatPeriod={1000}
        onGlobeReady={() => { if (isMounted.current) setGlobeReady(true); }}
        showAtmosphere={false}
      />
    </motion.div>
  );
}
