"use client";

import { motion, Variants } from "framer-motion";
import { Quote, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const clientReviews = [
  {
    client: "Department of Veterans Affairs",
    reviews: [
      "They were completely open and receptive to input from the government and government subject matter experts and key stakeholders, conducted extensive research to get acclimated with the VA culture and sought to understand the problem deeply and produce a more salient and cohesive solution to the problem based upon input from experts in industry and government. Team SoKat was always cordial, cooperative, collaborative, and coherent. Their enthusiasm and positivity are contagious and refreshing. They always come to meetings prepared, polished and professional and strive for perfection in all their work efforts and communications.",
      "The models produced by team SoKat are unlike any other in all of VA with its ability to be platform agnostic and capable of ingesting data from any source internal or external to VA and with great precision. Their extensive research efforts and incorporation of predictive analytic outcome reporting has improved the ability for VA Practitioners to assess more timely the likelihood of Veteran Suicide or indicators or crisis or self-harm.",
      "The theme of team SoKat is consistent, cogent and cohesive and with great professionalism, enthusiasm (they care deeply about the problem and Veterans) and their solutions are produced with emphasis on trustworthy and ethical use of AI innovation to produce resources VA is able to use timely and with great confidence and provides resources not seen prior, which aid in decision support and direct patient care with VA's number one priority (Suicide)."
    ],
    logo: "/images/clients/va.jpg",
  },
  {
    client: "Department of Health and Human Services",
    reviews: ["SoKat provided excellent expertise and incredible work ethic to help us meet its objectives under the GrantSolutions contract."],
    logo: "/images/clients/hhs.png",
  },
  {
    client: "Sands Capital Management",
    reviews: ["Jim and team were fantastic to work with on a very difficult R&D project. We would highly recommend them."],
    logo: "https://logo.clearbit.com/sandscapital.com",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 }
  }
};

export default function ClientReviewsPage() {
  return (
    <main className="min-h-screen bg-[#07080D] pt-32 pb-20 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[800px] h-[800px] rounded-full bg-[#1B6FE8]/5 blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-[#C5A028]/5 blur-[120px]" />
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        
        <Link 
          href="/clients"
          className="inline-flex items-center gap-2 text-white/50 hover:text-white mb-12 transition-colors text-sm font-mono tracking-widest uppercase"
        >
          <ArrowLeft size={16} /> Back to Clients
        </Link>

        {/* Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-10 bg-[#1B6FE8] block" />
              <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm">Testimonials</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none mb-6">
              Client <span className="text-[#1B6FE8]">Reviews</span>
            </h1>
            <p className="text-xl text-white/50 font-light leading-relaxed max-w-2xl">
              Hear directly from our government and commercial partners about the impact of our AI solutions on their critical missions.
            </p>
          </motion.div>
        </div>

        {/* Reviews List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-16"
        >
          {clientReviews.map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative group"
            >
              {/* Card Container */}
              <div className="bg-white/[0.02] border border-white/5 group-hover:border-[#1B6FE8]/20 rounded-3xl p-8 md:p-12 transition-all duration-500 overflow-hidden relative">
                {/* Accent glow on hover */}
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#1B6FE8]/0 group-hover:bg-[#1B6FE8]/5 rounded-full blur-[80px] transition-all duration-700 pointer-events-none translate-x-1/2 -translate-y-1/2" />
                
                {/* Header: Logo and Agency */}
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-10 relative z-10">
                  {item.logo && (
                    <div className="relative w-20 h-20 shrink-0 bg-white rounded-full flex items-center justify-center border border-white/10 overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.logo} alt={item.client} className="w-12 h-12 object-contain" />
                    </div>
                  )}
                  <h3 className="text-2xl md:text-4xl font-bold text-white tracking-tight">{item.client}</h3>
                </div>
                
                {/* Quotes */}
                <div className="space-y-10 relative z-10 pl-4 md:pl-10 border-l-2 border-white/10">
                  {item.reviews.map((review, i) => (
                    <motion.div 
                      key={i} 
                      className="relative"
                      whileHover={{ x: 10 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <Quote className="absolute -left-12 md:-left-16 top-0 text-[#1B6FE8]/20 w-8 h-8 md:w-10 md:h-10 -z-10 transform -scale-x-100" />
                      <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed">
                        "{review}"
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
