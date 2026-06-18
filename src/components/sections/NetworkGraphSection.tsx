"use client";

import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { motion, AnimatePresence } from 'framer-motion';

// --- Data ---
const nodesData = [
  { id: 'SoKat', group: 0, radius: 45, logo: '/images/sokat-logo.png', label: 'SoKat' },
  { id: 'VA', group: 1, radius: 35, value: '$25M+', desc: 'Veteran Suicide Ideation Detection (SSIE)', year: '2020', logo: '/images/clients/va.jpg', label: 'VA' },
  { id: 'Treasury', group: 1, radius: 40, value: '$50M', desc: 'Enterprise AI Coding & Chat Tools (IDIQ)', year: '2025', logo: null, label: 'Treasury' },
  { id: 'OCC', group: 1, radius: 35, value: '8(a) Sole', desc: 'AI Solutions Lab', year: '2024', logo: '/images/clients/occ.jpg', label: 'OCC' },
  { id: 'IRS', group: 1, radius: 30, value: 'Phase 1', desc: 'AR IRS App Pilot', year: '2022', logo: '/images/clients/irs.png', label: 'IRS' },
  { id: 'HHS', group: 1, radius: 35, value: '$750B', desc: 'GrantSolutions AI Engine & First Fed Blockchain', year: '2018', logo: '/images/clients/hhs.png', label: 'HHS' },
  { id: 'GSA', group: 1, radius: 30, value: 'Challenge Winner', desc: 'AI Solicitation Generator', year: '2023', logo: '/images/clients/gsa.png', label: 'GSA' },
  { id: 'CDAO', group: 1, radius: 38, value: '$249M BPA', desc: 'DoD AI Talent & Testing', year: '2021', logo: null, label: 'DoD/CDAO' },
  { id: 'CMS', group: 1, radius: 30, value: 'AI Training', desc: 'Custom AI curriculum', year: '2022', logo: '/images/clients/cms.png', label: 'CMS' },
  { id: 'World Bank', group: 1, radius: 30, value: 'AI Advisory', desc: 'Global AI risk models', year: '2023', logo: null, label: 'World Bank' },
];

const linksData = nodesData.filter(n => n.id !== 'SoKat').map(n => ({
  source: 'SoKat',
  target: n.id,
  value: n.radius,
}));

// --- Component ---
export default function NetworkGraphSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoveredNode, setHoveredNode] = useState<any | null>(null);

  useEffect(() => {
    if (!containerRef.current || !svgRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height);

    svg.selectAll("*").remove();

    // Deep copy data because D3 mutates it
    const nodes = nodesData.map(d => Object.create(d));
    const links = linksData.map(d => Object.create(d));

    const simulation = d3.forceSimulation(nodes)
      .force("link", d3.forceLink(links).id((d: any) => d.id).distance(180))
      .force("charge", d3.forceManyBody().strength(-800))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collide", d3.forceCollide().radius((d: any) => d.radius + 15));

    const link = svg.append("g")
      .attr("stroke", "#1B6FE8")
      .attr("stroke-opacity", 0.3)
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke-width", (d: any) => Math.sqrt(d.value) * 0.3);

    const nodeGroup = svg.append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .call(drag(simulation) as any)
      .on("mouseenter", (event, d: any) => {
        if (d.id !== 'SoKat') setHoveredNode(d);
        d3.select(event.currentTarget).select("circle").attr("stroke", "#1B6FE8").attr("stroke-width", 3);
      })
      .on("mouseleave", (event, d) => {
        setHoveredNode(null);
        d3.select(event.currentTarget).select("circle").attr("stroke", d.group === 0 ? "#C5A028" : "rgba(255,255,255,0.2)").attr("stroke-width", d.group === 0 ? 2 : 1);
      });

    // Node circles
    nodeGroup.append("circle")
      .attr("r", (d: any) => d.radius)
      .attr("fill", (d: any) => d.group === 0 ? "#0A0A0A" : "#111")
      .attr("stroke", (d: any) => d.group === 0 ? "#C5A028" : "rgba(255,255,255,0.2)")
      .attr("stroke-width", (d: any) => d.group === 0 ? 2 : 1)
      .attr("class", "transition-all duration-300");

    // Clip paths for images
    nodeGroup.append("clipPath")
      .attr("id", (d: any) => `clip-${d.id.replace(/\s+/g, '-')}`)
      .append("circle")
      .attr("r", (d: any) => d.radius - 2);

    // Node images
    nodeGroup.append("image")
      .attr("href", (d: any) => d.logo || "")
      .attr("x", (d: any) => -d.radius + 2)
      .attr("y", (d: any) => -d.radius + 2)
      .attr("height", (d: any) => (d.radius - 2) * 2)
      .attr("width", (d: any) => (d.radius - 2) * 2)
      .attr("clip-path", (d: any) => `url(#clip-${d.id.replace(/\s+/g, '-')})`)
      .attr("preserveAspectRatio", "xMidYMid slice")
      .style("opacity", (d: any) => d.group === 0 ? 1 : 0.8)
      .style("mix-blend-mode", (d: any) => d.group === 0 ? "normal" : "screen");

    // Fallback text for nodes without logos
    nodeGroup.filter((d: any) => !d.logo)
      .append("text")
      .text((d: any) => d.label)
      .attr("text-anchor", "middle")
      .attr("dy", ".3em")
      .attr("fill", "#fff")
      .attr("font-family", "monospace")
      .attr("font-size", "10px")
      .style("pointer-events", "none");

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      nodeGroup
        .attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    return () => {
      simulation.stop();
    };
  }, []);

  const drag = (simulation: any) => {
    function dragstarted(event: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }
    function dragged(event: any) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }
    function dragended(event: any) {
      if (!event.active) simulation.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }
    return d3.drag()
      .on("start", dragstarted)
      .on("drag", dragged)
      .on("end", dragended);
  };

  return (
    <section className="w-full bg-[#07080D] py-32 border-t border-white/5 relative">
      <div className="max-w-[100rem] mx-auto px-6 md:px-20 mb-8 relative z-20">
        <div className="flex items-center gap-4 mb-4">
          <span className="h-[2px] w-12 bg-[#1B6FE8]"></span>
          <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm">Federal Network</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
          Trusted by the <span className="text-[#1B6FE8]">Institution.</span>
        </h2>
        <p className="text-gray-400 mt-4 max-w-2xl text-lg">
          Interact with our client network below to explore our enterprise scale and impact across the federal government.
        </p>
      </div>

      <div className="relative w-full h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(27,111,232,0.05)_0%,transparent_70%)]" ref={containerRef}>
        <svg ref={svgRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"></svg>
        
        {/* Hover Tooltip Overlay */}
        <AnimatePresence>
          {hoveredNode && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-[#0A0C12]/90 backdrop-blur-md border border-[#1B6FE8]/30 p-6 rounded-2xl shadow-2xl pointer-events-none min-w-[300px] z-30"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-white">{hoveredNode.label}</h3>
                <span className="text-[#C5A028] font-mono text-sm">{hoveredNode.year}</span>
              </div>
              <div className="text-[#1B6FE8] font-mono text-xs uppercase tracking-widest mb-3">
                {hoveredNode.value}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                {hoveredNode.desc}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
