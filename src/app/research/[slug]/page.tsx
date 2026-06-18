import FooterSection from '@/components/sections/FooterSection';
import { publications } from '@/data/publications';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, BookOpen } from 'lucide-react';
import React from 'react';

export function generateStaticParams() {
  return publications.map(p => ({ slug: p.slug }));
}

export default async function ResearchPaperPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const paper = publications.find(p => p.slug === slug);

  if (!paper) notFound();

  return (
    <div className="w-full min-h-screen bg-[#07080D] overflow-x-hidden selection:bg-[#1B6FE8]/30">
      <div className="relative pt-40 px-10 md:px-20 max-w-4xl mx-auto mb-20 z-10">

        <Link href="/research" className="inline-flex items-center gap-2 text-white/40 hover:text-white font-mono text-xs uppercase tracking-widest mb-12 transition-colors">
          <ArrowLeft size={14} /> Back to Research Library
        </Link>

        <div className="flex items-center gap-4 mb-6">
          <span className="h-[2px] w-12 bg-[#1B6FE8]" />
          <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm">
            {paper.category} · {paper.year}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-6 leading-tight">
          {paper.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 mb-10 text-sm text-white/50 font-mono">
          <span className="flex items-center gap-2">
            <BookOpen size={14} className="text-[#1B6FE8]" />
            {paper.authorDetails}
          </span>
          {paper.dateWritten && (
            <span className="text-white/30">· {paper.dateWritten}</span>
          )}
        </div>

        {/* Primary CTA — external link */}
        <div className="flex flex-wrap gap-4 mb-16">
          <a
            href={paper.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#1B6FE8] text-white font-bold rounded-full hover:bg-[#1555C0] transition-colors text-sm"
          >
            {paper.ssrn ? 'View on SSRN' : 'Read Full Paper'} <ExternalLink size={14} />
          </a>
          <span className="inline-flex items-center px-6 py-4 border border-white/10 text-white/50 font-mono text-xs rounded-full tracking-widest uppercase">
            {paper.journal}
          </span>
        </div>

        {/* Abstract */}
        <div className="bg-white/[0.02] border border-white/[0.08] rounded-2xl p-8 md:p-12">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="h-[2px] w-6 bg-[#1B6FE8]" />
            Abstract
          </h2>
          <div className="space-y-5 text-white/65 leading-relaxed text-lg font-light">
            {paper.abstract.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-white/[0.08] flex flex-wrap gap-6">
            <div>
              <p className="text-white/30 font-mono text-xs uppercase tracking-widest mb-1">Authors</p>
              <p className="text-white/70 text-sm">{paper.authorDetails}</p>
            </div>
            {paper.dateWritten && (
              <div>
                <p className="text-white/30 font-mono text-xs uppercase tracking-widest mb-1">Published</p>
                <p className="text-white/70 text-sm">{paper.dateWritten}</p>
              </div>
            )}
            <div>
              <p className="text-white/30 font-mono text-xs uppercase tracking-widest mb-1">Journal</p>
              <p className="text-white/70 text-sm">{paper.journal}</p>
            </div>
          </div>
        </div>

        {/* Other Papers */}
        <div className="mt-16 border-t border-white/5 pt-12">
          <p className="text-white/30 font-mono text-xs uppercase tracking-widest mb-8">More Research</p>
          <div className="space-y-4">
            {publications
              .filter(p => p.slug !== slug)
              .slice(0, 3)
              .map(p => (
                <Link
                  key={p.slug}
                  href={`/research/${p.slug}`}
                  className="group flex items-start justify-between gap-6 py-4 border-b border-white/5 hover:border-[#1B6FE8]/30 transition-colors"
                >
                  <div>
                    <p className="text-white/80 font-semibold group-hover:text-white transition-colors leading-snug">{p.title}</p>
                    <p className="text-white/30 font-mono text-xs mt-1 uppercase tracking-wider">{p.year} · {p.category}</p>
                  </div>
                  <ArrowLeft size={16} className="rotate-180 text-white/20 group-hover:text-[#1B6FE8] shrink-0 mt-1 transition-colors" />
                </Link>
              ))}
          </div>
        </div>
      </div>

      <FooterSection />
    </div>
  );
}
