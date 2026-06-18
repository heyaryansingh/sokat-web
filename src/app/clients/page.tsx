"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, Cloud, Database, Network, ShieldCheck, Briefcase, Quote } from "lucide-react";

const governmentClients = [
  {
    id: "occ-lab",
    agency: "OCC",
    logo: "/images/seals/spotlight-occgov-seal-for-reuse.avif",
    description: "SoKat is proud to help OCC stand up their first AI Solutions Lab.",
    link: "https://orangeslices.ai/ai-ml-leader-sokat-scores-treasury-dept-occ-ocfo-solutions-lab-support-services-contract-win/"
  },
  {
    id: "va-advisor",
    agency: "Department of Veterans Affairs",
    logo: "/images/clients/VA.png",
    description: "SoKat is proud to serve as an AI Advisor, providing AI governance and strategy consulting and technical support in building AI prototypes and solutions.",
    link: "https://department.va.gov/ai/wp-content/uploads/sites/26/2024/07/VA-AI-Inventory.pdf"
  },
  {
    id: "va-emacs",
    agency: "Department of Veterans Affairs",
    logo: "/images/clients/VA.png",
    description: "SoKat is proud to support Deloitte on VA EMACS win with our AI/ML technical capabilities.",
    link: "https://orangeslices.ai/contract-award-119m-va-enterprise-measurement-and-configuration-services-emacs/"
  },
  {
    id: "va-suicide",
    agency: "Department of Veterans Affairs",
    logo: "/images/clients/VA.png",
    description: "SoKat award 8(a) sole source contract to build AI model to predict suicide ideation in Veteran population.",
    link: null
  },
  {
    id: "irs-prototype",
    agency: "IRS",
    logo: "/images/clients/irs-logo.jpg",
    description: "SoKat receives award from IRS to develop a prototype for AI-based application to improve taxpayer experience.",
    link: "https://app.g2xchange.com/fedciv/posts/treasury-awards-pilot-irs-edcmo-augmented-reality-contracts"
  },
  {
    id: "hhs-insight",
    agency: "HHS",
    logo: "/images/clients/HHS.png",
    description: "SoKat wins multiple Federal innovation awards for Recipient Data Insight solution, which uses AI for risk management and identification of fraud, waste and abuse.",
    link: "https://home.grantsolutions.gov/home/recipient-insight/"
  },
  {
    id: "hhs-sow",
    agency: "HHS",
    logo: "/images/clients/HHS.png",
    description: "SoKat designs and develops first AI model to analyze Statements of Work and personnel data to identify cost savings.",
    link: null
  },
  {
    id: "cms",
    agency: "CMS",
    logo: "/images/clients/CMS.png",
    description: "SoKat serves as a trusted AI advisor to the Centers for Medicare & Medicaid Services (CMS) to foster internal AI capabilities and modernize healthcare services.",
    link: null
  },
  {
    id: "world-bank",
    agency: "World Bank Group",
    logo: "/images/clients/World Bank.png",
    description: "SoKat President, Dr. Jim Liew, hosts seminar at The World Bank Group - Controllers Knowledge Forum: The Future of FinTech Work",
    link: null
  }
];

const commercialClients = [
  {
    id: "asset-mgmt",
    title: "$60B Asset Management Company",
    description: "SoKat developed and deployed an AI-based solution for identifying investment opportunities and risks for a growth-oriented $60 billion asset management company based in Arlington, Virginia.",
    icon: Briefcase
  },
  {
    id: "nyc-institutional",
    title: "Institutional Asset Manager",
    description: "SoKat customized research publication for an institutional asset manager that provides creative solutions for those seeking capital in special situations located in New York City. Publication was considered opus from grant observer.",
    icon: Database
  },
  {
    id: "aws",
    title: "AWS Marketplace",
    description: "SoKat created and deployed single secured corporate bond price series based on the information from FINRA TRACE dataset. Currently available in the AWS marketplace.",
    icon: Cloud,
    link: "https://aws.amazon.com/marketplace"
  }
];

const partners = [
  { 
    name: "SoKat + Windsurf", 
    description: "SoKat is proud to partner with Windsurf, the groundbreaking AI-powered software development platform. Together, we are empowering federal agencies with next-generation generative AI coding software that accelerates software deployment, improves code quality, and enhances operational efficiency.",
    logo: "/images/clients/windsurf.png" 
  },
  { 
    name: "SparkKat and Google Cloud", 
    description: "SoKat, through the SparkKat joint venture with Sparksoft, has partnered with Google Cloud to transform traditional mainframe modernization. Using advanced generative AI powered by Google Gemini, we accelerate code modernization by rewriting legacy applications to targeted modern architectures.",
    logo: "/images/clients/google cloud.png"
  },
  { 
    name: "EJEN", 
    description: "EJEN’s mission is to tokenize the real estate industry. EJEN will issue an institutional-grade security token backed by real estate assets to disrupt the capital financial markets by making tokenized real estate safer and more liquid.",
    logo: "/images/clients/EJEN.png" 
  },
  { 
    name: "Quandl", 
    description: "Quandl’s mission is to extract value from the world’s data. Quandl believes that data is one of the most important resources of the 21st century. Quandl wants to inspire customers to make new discoveries and incorporate them into trading strategies.",
    logo: "/images/seals/quandl.jpeg"
  },
  { 
    name: "ACT-IAC", 
    description: "ACT-IAC represents how government and industry can effectively work together. ACT-IAC provide an objective and vendor-neutral forum trusted by both government and industry to create a more effective and efficient government.",
    logo: "/images/seals/act_iac_logo.jpeg"
  }
];

// clientReviews moved to /clients/reviews/page.tsx
export default function ClientsPage() {
  return (
    <main className="min-h-screen bg-[#07080D] pt-32 pb-20 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] rounded-full bg-[#1B6FE8]/5 blur-[150px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-[#C5A028]/5 blur-[120px]" />
      </div>

      <div className="max-w-[100rem] mx-auto px-6 md:px-20 relative z-10">
        
        {/* Header */}
        <div className="mb-20 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-10 bg-[#1B6FE8] block" />
              <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm">Trusted By</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none mb-8">
              Clients &<br />Partners<span className="text-[#1B6FE8]">.</span>
            </h1>
            <p className="text-xl text-white/50 font-light leading-relaxed">
              We empower government agencies and leading commercial enterprises with 
              secure, mission-critical AI solutions.
            </p>
          </motion.div>
        </div>

        {/* Button to Client Reviews */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-32"
        >
          <Link
            href="/clients/reviews"
            className="group relative inline-flex items-center gap-4 bg-gradient-to-r from-white/[0.05] to-transparent border border-white/10 hover:border-[#1B6FE8]/50 px-8 py-6 rounded-2xl transition-all duration-500 overflow-hidden w-full max-w-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#1B6FE8]/0 via-[#1B6FE8]/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            
            <div className="w-12 h-12 rounded-full bg-[#1B6FE8]/10 flex items-center justify-center shrink-0">
              <Quote className="w-6 h-6 text-[#1B6FE8]" />
            </div>
            
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#1B6FE8] transition-colors">Read Client Reviews</h3>
              <p className="text-sm text-white/50">See what our government and commercial partners have to say.</p>
            </div>
            
            <ArrowRight className="w-6 h-6 text-white/30 group-hover:text-white group-hover:translate-x-2 transition-all duration-300" />
          </Link>
        </motion.div>

        {/* Government Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-32"
        >
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl font-bold text-white">Government</h2>
            <div className="h-px bg-white/10 flex-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {governmentClients.map((client, idx) => (
              <motion.div 
                key={client.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative flex flex-col bg-gradient-to-br from-white/[0.03] to-transparent border border-white/[0.05] hover:border-[#1B6FE8]/30 rounded-2xl p-8 hover:shadow-[0_0_30px_rgba(27,111,232,0.1)] transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#1B6FE8]/5 rounded-bl-[100px] transition-all duration-500 group-hover:bg-[#1B6FE8]/10" />
                
                <div className="h-16 mb-6 flex items-center relative z-10">
                  {client.logo ? (
                    <div className="relative w-16 h-16 rounded-full overflow-hidden border border-white/10 bg-white p-2">
                      <Image 
                        src={client.logo} 
                        alt={client.agency} 
                        fill 
                        className="object-contain p-1"
                      />
                    </div>
                  ) : (client as any).icon ? (
                    <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#1B6FE8]">
                      {(client as any).icon({ size: 28 })}
                    </div>
                  ) : null}
                </div>

                <div className="flex-1 relative z-10 flex flex-col">
                  <h3 className="text-lg font-bold text-white mb-4">{client.agency}</h3>
                  <p className="text-sm text-white/50 leading-relaxed mb-8 flex-1">
                    {client.description}
                  </p>
                  
                  {client.link ? (
                    <Link 
                      href={client.link}
                      className="inline-flex items-center gap-2 text-xs font-mono text-[#1B6FE8] uppercase tracking-widest hover:text-white transition-colors mt-auto w-max"
                    >
                      More details <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ) : (
                    <div className="h-[18px] mt-auto" />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Commercial Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-32"
        >
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl font-bold text-white">Commercial</h2>
            <div className="h-px bg-white/10 flex-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {commercialClients.map((client, idx) => (
              <motion.div 
                key={client.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group flex flex-col bg-gradient-to-br from-[#C5A028]/[0.03] to-transparent border border-[#C5A028]/10 hover:border-[#C5A028]/30 rounded-2xl p-8 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-xl bg-[#C5A028]/10 text-[#C5A028] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <client.icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-4">{client.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed mb-6 flex-1">
                  {client.description}
                </p>
                {client.link && (
                  <Link 
                    href={client.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono text-[#C5A028] uppercase tracking-widest hover:text-white transition-colors mt-auto w-max"
                  >
                    View Project <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Partners Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl font-bold text-white">Partners</h2>
            <div className="h-px bg-white/10 flex-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {partners.map((partner, idx) => (
              <motion.div 
                key={partner.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group flex flex-col bg-white/[0.02] border border-white/10 hover:border-white/30 rounded-2xl p-8 transition-all duration-500 hover:bg-white/[0.04]"
              >
                <div className="flex items-center gap-4 mb-6">
                  {partner.logo ? (
                    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shrink-0 border border-white/10 overflow-hidden relative">
                      <Image src={partner.logo} alt={partner.name} fill className="object-contain p-2" />
                    </div>
                  ) : (partner as any).icon ? (
                    <div className="w-12 h-12 rounded-full bg-[#1B6FE8]/10 text-[#1B6FE8] flex items-center justify-center shrink-0">
                      {(partner as any).icon({ size: 24 })}
                    </div>
                  ) : null}
                  <h3 className="text-xl font-bold text-white">{partner.name}</h3>
                </div>
                <p className="text-sm text-white/50 leading-relaxed">
                  {partner.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </main>
  );
}
