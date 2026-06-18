import { notFound } from "next/navigation";
import { newsArticles } from "@/data/newsArticles";
import FooterSection from "@/components/sections/FooterSection";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return newsArticles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = newsArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="w-full min-h-screen bg-[#07080D] selection:bg-[#1B6FE8]/30">
      {/* Hero Section */}
      <section className="relative w-full pt-40 pb-20 md:pt-56 md:pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(27,111,232,0.15)_0%,transparent_60%)] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/news" className="inline-flex items-center gap-2 text-[#1B6FE8] font-mono text-sm uppercase tracking-widest hover:text-white transition-colors mb-12">
            <ArrowLeft size={16} /> Back to News
          </Link>
          
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <span className="px-3 py-1 rounded-full bg-[#1B6FE8]/10 border border-[#1B6FE8]/30 text-[#1B6FE8] font-mono text-xs uppercase tracking-widest">
              Press Release
            </span>
            <span className="text-gray-400 font-mono text-sm">{article.date}</span>
            {article.location && (
              <span className="text-gray-400 font-mono text-sm flex items-center gap-2 before:content-[''] before:block before:w-1 before:h-1 before:bg-gray-600 before:rounded-full">
                {article.location}
              </span>
            )}
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-16">
            {article.title}
          </h1>

          {/* Featured Image */}
          <div className="w-full h-[400px] md:h-[500px] relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 p-8 flex items-center justify-center">
            <Image 
              src={article.image} 
              alt={article.title}
              fill
              className="object-contain p-8 drop-shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07080D] to-transparent opacity-40 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="w-full py-12 px-6">
        <div 
          className="max-w-3xl mx-auto prose prose-invert prose-lg prose-p:text-gray-300 prose-p:leading-relaxed prose-p:font-light prose-a:text-[#1B6FE8] hover:prose-a:text-[#1B6FE8]/80 prose-strong:text-white prose-blockquote:border-[#1B6FE8] prose-blockquote:bg-[#1B6FE8]/5 prose-blockquote:p-6 prose-blockquote:rounded-r-xl"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </section>

      {/* PR Footer Contact info */}
      <section className="w-full py-20 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto bg-white/[0.02] border border-white/10 rounded-3xl p-10 flex flex-col md:flex-row gap-10 justify-between items-center">
          <div>
            <h3 className="text-white font-bold text-xl mb-2">Media Contact</h3>
            <p className="text-gray-400 font-light">Susan An, CEO</p>
            <p className="text-[#1B6FE8] font-mono text-sm mt-1">susan@sokat.com</p>
          </div>
          <div className="text-right">
            <h3 className="text-white font-bold text-xl mb-2">Trusted AI Partner for Government</h3>
            <p className="text-gray-400 font-light">SBA 8(a) Certified | WOSB | EDWOSB</p>
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
