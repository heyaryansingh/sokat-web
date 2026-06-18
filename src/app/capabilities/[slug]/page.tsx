import FooterSection from '@/components/sections/FooterSection';
import Link from 'next/link';
import { capabilities } from '@/data/capabilities';
import { notFound } from 'next/navigation';
import { FileText, Download, CheckCircle, ChevronRight, Smartphone, Database, Brain, MessageSquare, Heart, Settings, HeartPulse, Target, FileStack, Languages, GraduationCap, Coins, Shield, Layers } from 'lucide-react';

export function generateStaticParams() {
  return [
    { slug: 'artificial-intelligence' },
    { slug: 'ai-education' },
    { slug: 'blockchain' },
    { slug: 'data-science' },
    { slug: 'cloud-infrastructure' },
  ];
}

const slugToId: Record<string, string> = {
  'artificial-intelligence': 'ai',
  'ai-education': 'education',
  'blockchain': 'blockchain',
  'data-science': 'data-science',
  'cloud-infrastructure': 'cloud-infrastructure',
};

export default async function CapabilitySubpage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const capId = slugToId[slug];
  const cap = capabilities.find(c => c.id === capId);

  if (!cap) {
    notFound();
  }

  const solutions = cap.subServices || [];

  return (
    <div className="w-full min-h-screen bg-[#07080D] overflow-x-clip selection:bg-[#1B6FE8]/30">

      {/* Hero */}
      <div className="relative pt-40 px-6 md:px-20 max-w-7xl mx-auto mb-16">
        <Link
          href="/capabilities"
          className="text-[#1B6FE8] hover:text-white transition-colors mb-8 inline-block font-mono text-sm tracking-widest uppercase"
        >
          &larr; Back to Capabilities
        </Link>
        <div className="flex items-center gap-4 mb-6">
          <span className="h-[2px] w-12 bg-[#1B6FE8] block" />
          <span className="font-mono tracking-widest uppercase text-sm text-[#1B6FE8]">{cap.title}</span>
        </div>
        
        {slug === 'artificial-intelligence' ? (
          <>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-4 leading-tight max-w-4xl">
              Artificial Intelligence (AI)
            </h1>
            <h2 className="text-4xl md:text-6xl font-black text-[#1B6FE8] tracking-tighter mb-8 leading-tight max-w-4xl">
              Artificial Intelligence:<br />Our Core Capability,<br />Your Strategic Advantage
            </h2>
            <p className="text-white/55 text-xl leading-relaxed max-w-3xl font-light">
              At SoKat, Artificial Intelligence isn’t just the end product - it’s the foundation of everything we do. As a trusted AI partner to the Department of Veterans Affairs, the Centers for Medicare & Medicaid Services, and other mission-driven federal agencies, we develop AI solutions that improve lives and drive operational excellence. From suicide ideation detection models to personalized AI healthcare chatbots and streamlining operations for optimal efficiency, our solutions are purpose-built to tackle the government’s most pressing challenges. With a proven record of innovation, trust, and measurable outcomes, SoKat stands at the forefront of explainable, impactful and cost effective AI for public service.
            </p>
          </>
        ) : (
          <>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 leading-tight max-w-4xl">
              {slug === 'ai-education' ? 'AI Education & Training' : cap.title}
            </h1>
            {slug === 'cloud-infrastructure' && (
              <p className="text-white/55 text-xl leading-relaxed max-w-3xl font-light">
                {cap.description}
              </p>
            )}
          </>
        )}
      </div>

      {/* Content */}
      <div className="px-6 md:px-20 max-w-7xl mx-auto pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div className="text-white/70 leading-relaxed space-y-6 text-lg font-light">
            
            {/* AI Custom Blocks */}
            {slug === 'artificial-intelligence' && (
              <div className="space-y-12">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-8 border-b border-white/10 pb-4">AI Tools We Use Include:</h3>
                  <div className="space-y-8">
                    
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#1B6FE8]/10 text-[#1B6FE8] flex items-center justify-center shrink-0">
                        <Smartphone size={24} />
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-white mb-2">Image, Object and Text Recognition</h4>
                        <ul className="list-disc pl-5 space-y-2 text-white/60 text-sm">
                          <li>Automates identification of key elements in scanned forms, images, and documents</li>
                          <li>Enhances accessibility by converting handwritten or printed text to machine-readable formats</li>
                          <li>Supports document triage and classification in high-volume federal workflows</li>
                        </ul>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#1B6FE8]/10 text-[#1B6FE8] flex items-center justify-center shrink-0">
                        <Database size={24} />
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-white mb-2">Customized data processing protocols</h4>
                        <ul className="list-disc pl-5 space-y-2 text-white/60 text-sm">
                          <li>Tailored AI pipelines built to meet specific agency requirements and data governance policies</li>
                          <li>Supports secure data handling, PII protection, and compliance with federal standards</li>
                          <li>Integrates with legacy systems and cloud-native architectures for operational scalability</li>
                        </ul>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#1B6FE8]/10 text-[#1B6FE8] flex items-center justify-center shrink-0">
                        <Brain size={24} />
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-white mb-2">Machine Learning and Deep Learning</h4>
                        <ul className="list-disc pl-5 space-y-2 text-white/60 text-sm">
                          <li>Supervised modeling for prediction and forecasting (e.g., risk scoring, workload optimization)</li>
                          <li>Unsupervised modeling for segmentation and anomaly detection</li>
                          <li>Continuously improves through retraining and feedback loops from user input</li>
                        </ul>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#1B6FE8]/10 text-[#1B6FE8] flex items-center justify-center shrink-0">
                        <MessageSquare size={24} />
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-white mb-2">Natural Language Processing</h4>
                        <ul className="list-disc pl-5 space-y-2 text-white/60 text-sm">
                          <li>Extracts meaning and context from federal documents, emails, surveys, and records</li>
                          <li>Powers intelligent virtual assistants and AI chatbots for public-facing services</li>
                          <li>Enables advanced text analytics, classification, and summarization</li>
                        </ul>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#1B6FE8]/10 text-[#1B6FE8] flex items-center justify-center shrink-0">
                        <Heart size={24} />
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-white mb-2">Sentiment Analysis</h4>
                        <ul className="list-disc pl-5 space-y-2 text-white/60 text-sm">
                          <li>Detects emotional tone in open-text feedback, surveys, and communication</li>
                          <li>Used to enhance Veteran experience monitoring and customer satisfaction efforts</li>
                          <li>Flags urgent communications needing human intervention (e.g., distress detection)</li>
                        </ul>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            )}

            {slug === 'ai-education' && (
              <>
                <p>
                  SoKat's AI education and training for federal agencies programs combine deep technical expertise with proven instructional excellence, led by faculty from The Johns Hopkins University.
                </p>
                <div className="mt-8 space-y-4">
                  <h3 className="text-xl text-white font-semibold mb-4">Download for more information of SoKat's AI Education and Training for Federal Government:</h3>
                  <a href="https://drive.google.com/file/d/1zWz0aInlDkiHy-pu_K-b1UgjBVc0Iuzj/view?usp=sharing" target="_blank" rel="noreferrer" className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#1B6FE8]/50 transition-colors group">
                    <FileText className="text-[#1B6FE8]" />
                    <span className="text-white group-hover:text-[#1B6FE8] transition-colors">AI Education and Training for Federal Government</span>
                    <Download className="ml-auto w-4 h-4 text-white/30 group-hover:text-[#1B6FE8]" />
                  </a>
                  <a href="https://www.sokat.com/_files/ugd/77bfa4_23627519607a4083969d3a440084322c.pdf" target="_blank" rel="noreferrer" className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#1B6FE8]/50 transition-colors group">
                    <FileText className="text-[#1B6FE8]" />
                    <span className="text-white group-hover:text-[#1B6FE8] transition-colors">AI for Federal Acquisition Staff - Brochure</span>
                    <Download className="ml-auto w-4 h-4 text-white/30 group-hover:text-[#1B6FE8]" />
                  </a>
                  <a href="https://www.sokat.com/_files/ugd/77bfa4_da4d732377254f88a3861a8003aa7908.pdf" target="_blank" rel="noreferrer" className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#1B6FE8]/50 transition-colors group">
                    <FileText className="text-[#1B6FE8]" />
                    <span className="text-white group-hover:text-[#1B6FE8] transition-colors">AI for Federal Acquisition Staff Program</span>
                    <Download className="ml-auto w-4 h-4 text-white/30 group-hover:text-[#1B6FE8]" />
                  </a>
                  <a href="https://www.sokat.com/_files/ugd/77bfa4_c02c947290044832a3f59ae7dee773c5.pdf" target="_blank" rel="noreferrer" className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#1B6FE8]/50 transition-colors group">
                    <FileText className="text-[#1B6FE8]" />
                    <span className="text-white group-hover:text-[#1B6FE8] transition-colors">Fundamentals of AI - past course customized for VA's Veteran Experience Office</span>
                    <Download className="ml-auto w-4 h-4 text-white/30 group-hover:text-[#1B6FE8]" />
                  </a>
                </div>
              </>
            )}

            {slug === 'blockchain' && (
              <>
                <h3 className="text-2xl text-white font-bold mb-4">Blockchain Technology</h3>
                <p>
                  In December 2018, SoKat produced and deployed the first blockchain in the Federal government, as documented by Booz Allen & Hamilton, in a report by the Data Foundation, <span className="italic">Bringing Blockchain into Government: A path forward for creating federal blockchain initiatives.</span>
                </p>
                <div className="mt-6 p-6 bg-white/[0.02] border border-white/10 rounded-xl space-y-4">
                  <p className="text-white font-medium mb-4">Additional beneficial features of this blockchain application include:</p>
                  <ul className="space-y-4 text-sm text-white/60">
                    <li className="flex items-center gap-3"><Coins className="w-5 h-5 text-[#1B6FE8]" /> Lightweight, permission blockchain</li>
                    <li className="flex items-center gap-3"><Shield className="w-5 h-5 text-[#1B6FE8]" /> Secure, yet open, data</li>
                    <li className="flex items-center gap-3"><Layers className="w-5 h-5 text-[#1B6FE8]" /> Controlled, scalable approach</li>
                  </ul>
                </div>
                
                <div className="mt-12 pt-8 border-t border-white/10">
                  <h3 className="text-2xl text-white font-bold mb-6">Distributed Ledger Technology: DEFI Project</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white/[0.02] border border-white/10 p-6 rounded-xl hover:border-[#1B6FE8]/30 transition-colors">
                      <h4 className="text-[#1B6FE8] font-mono tracking-widest text-xs uppercase mb-4">Our Goal</h4>
                      <p className="text-sm text-white/70 leading-relaxed">The DEFI project we are building is a decentralized exchange like Uniswap. But unlike all the existing decentralized exchanges which only have pools for cryptocurrencies, our project is planning to bring real equity assets into the DEFI ecosystem.</p>
                    </div>
                    <div className="bg-white/[0.02] border border-white/10 p-6 rounded-xl hover:border-[#1B6FE8]/30 transition-colors">
                      <h4 className="text-[#1B6FE8] font-mono tracking-widest text-xs uppercase mb-4">The "SoKat" Token</h4>
                      <p className="text-sm text-white/70 leading-relaxed">We will issue our “Sokat” token as a reward to the participants in our DEFI App as an incentive. We also plan to do an Initial Coin Offering(ICO) to raise money from the blockchain investors for the project. The Sokat token will be able to exchange for real dollars once listed in another external crypto exchange like Coinbase.</p>
                    </div>
                    <div className="bg-white/[0.02] border border-white/10 p-6 rounded-xl hover:border-[#1B6FE8]/30 transition-colors md:col-span-3 lg:col-span-1">
                      <h4 className="text-[#1B6FE8] font-mono tracking-widest text-xs uppercase mb-4">Our Project</h4>
                      <p className="text-sm text-white/70 leading-relaxed">It is almost a common understanding that it is hard for regulatory authorities to agree to bring cryptocurrencies into mainstream stock exchanges. We are doing the other way around. Our DEFI project will serve as the third party to allow users to collateralize their stocks and we will issue a corresponding ERC20 token for the collateralized equity. When a token is returned to us, one unit of collateralized stock will be unlocked and given back, and the token will be burned.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/10">
                  <p className="mb-4">
                    SoKat's GrantSolutions Grants Blockchain was built on the Hyperledger Fabric platform. GrantSolutions, as a shared service for grant administration fun by the Administration for Children and Families in the U.S. Department of Health and Human Services, supports 26 major federal agencies to help manage the full lifecycle of grants.
                  </p>
                  <p className="mb-4">
                    The total amount of grants that these agencies issue every year is more than a staggering $750 billion – yet many grant-makers have limited or no access to information about related grants made by other related agencies. In response to this problem, GrantSolutions’ blockchain solution captures standardized grant information so that both grant-making entities and grant recipients have access to information; in other words, the blockchain enables access to information that is not otherwise available. This results in a significant reduction in the overall administrative burden on grant reviewers and the application and reporting burden on grantees.
                  </p>
                  <p>
                    The effectiveness and efficiency of this blockchain arise from recognizing that the grant process operates like a business supply chain, where individuals can provide their inputs at different stages to enhance the available information and use the data as a shared resource.
                  </p>
                </div>
              </>
            )}

            {slug === 'cloud-infrastructure' && (
              <>
                <p>
                  Cloud computing is the practice of using a batch of remote servers, physical or virtual, to store, manage, and process data, rather than a local server (on-premise) or a personal computer. The advantage of cloud computing is its ability to rapidly scale in or out within minutes, which is often referred to as “elasticity”; development and deployment is attained, therefore, at minimum cost. The whole software application development process is also shaped to fit the requirements of cloud development. All these beneficial features of cloud computing have compelled increasingly more agencies to migrate their on-premise services to cloud.
                </p>
                <p>
                  SoKat has developed and deployed cloud-ready enterprise-grade applications and adhered to all best practices in both software development and Agile project management. For example, in building and putting Recipient Insight, an automated decision engine, into production in the federal government, we used a fully cloud-native (IaaS) model. In another example, in developing an optical character recognition model to read electronic health records for a private client, we used IaaS and SaaS models.
                </p>
              </>
            )}

            {slug === 'data-science' && (
              <>
                <p>
                  SoKat is an optimal partner for your agency’s journey into using emerging technologies to support your agency’s mission, especially when you don’t know where and how to start this journey. Our team has deep experience with clients who have a tremendous amount of data and need a partner in helping them to understand how to extract value from their data. And that’s where we come in – ready and more than able to analyze all manner of data and deliver actionable insights. Specifically, for government agencies, we convert your data into customized-insights that enhance your ability to meet your mission objectives.
                </p>
                
                <div className="mt-12 space-y-8">
                  <div className="bg-[#1B6FE8]/5 border-l-4 border-[#1B6FE8] p-8 rounded-r-xl shadow-lg hover:shadow-[#1B6FE8]/10 transition-shadow">
                    <h4 className="text-[#1B6FE8] font-bold text-xl mb-3 flex items-center gap-3">
                      <span className="bg-[#1B6FE8]/20 w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span> 
                      The Problem
                    </h4>
                    <p className="text-white/80 leading-relaxed">The client wanted to start using AI tools, for the first time, to effectively capture their qualitative ideas and put them into a quantitative model that can be used by investment managers and analysts.</p>
                  </div>
                  <div className="bg-[#1B6FE8]/5 border-l-4 border-[#1B6FE8] p-8 rounded-r-xl shadow-lg hover:shadow-[#1B6FE8]/10 transition-shadow">
                    <h4 className="text-[#1B6FE8] font-bold text-xl mb-3 flex items-center gap-3">
                      <span className="bg-[#1B6FE8]/20 w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span> 
                      The Solution
                    </h4>
                    <p className="text-white/80 leading-relaxed">Our team performed the initial data assessment and analysis to gauge the usability of the dataset, then custom-built models based on the data. The entire process, from data acquisition to model deployment, was fully automated. Agile SCRUM was used to deliver consistent, iterative improvements. In the end, we provided all network services, data/records management, testing, engineering, architecting, and both front and back-end development for the system.</p>
                  </div>
                  <div className="bg-[#1B6FE8]/5 border-l-4 border-[#1B6FE8] p-8 rounded-r-xl shadow-lg hover:shadow-[#1B6FE8]/10 transition-shadow">
                    <h4 className="text-[#1B6FE8] font-bold text-xl mb-3 flex items-center gap-3">
                      <span className="bg-[#1B6FE8]/20 w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span> 
                      Lessons Learned
                    </h4>
                    <p className="text-white/80 leading-relaxed">The front-end interface is a critical component of helping client end-users to engage in a full and meaningful way with our AI models.</p>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Solutions & Tools (Right Column) */}
          <div className="flex flex-col gap-8">
            
            {slug === 'artificial-intelligence' ? (
              <div className="border border-[#1B6FE8]/20 rounded-2xl p-8 bg-gradient-to-br from-[#1B6FE8]/5 to-transparent">
                <h3 className="text-2xl font-bold text-white mb-6">SoKat's AI Solutions</h3>
                <div className="space-y-6">
                  
                  <Link href="/news/act-iac-transformer" className="group flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-white/50 flex items-center justify-center shrink-0 group-hover:text-[#1B6FE8] transition-colors">
                      <Settings size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-lg group-hover:text-[#1B6FE8] transition-colors mb-2">Intelligent Automation</h4>
                      <p className="text-white/60 text-sm">SoKat has successfully built and deployed Intelligent Automation to federal grants management In sifting through a massive amount of data using Machine Learning...</p>
                    </div>
                  </Link>

                  <Link href="/news/va-naii-tech-sprint" className="group flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-white/50 flex items-center justify-center shrink-0 group-hover:text-[#1B6FE8] transition-colors">
                      <HeartPulse size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-lg group-hover:text-[#1B6FE8] transition-colors mb-2">Electronic Healthcare Records</h4>
                      <p className="text-white/60 text-sm">SoKat has worked on multiple projects where we used a subset of Natural Language Processing tools, called Optical Character Recogni...</p>
                    </div>
                  </Link>

                  <Link href="/capabilities/data-science" className="group flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-white/50 flex items-center justify-center shrink-0 group-hover:text-[#1B6FE8] transition-colors">
                      <Target size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-lg group-hover:text-[#1B6FE8] transition-colors mb-2">Actionable AI: New Insights & Risk Mitigation</h4>
                      <p className="text-white/60 text-sm">AI can be used to derive new, valuable, and most importantly, actionable insights from data. Specifically, we use algorithms...</p>
                    </div>
                  </Link>

                  <Link href="/news/gsa-eula-challenge" className="group flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-white/50 flex items-center justify-center shrink-0 group-hover:text-[#1B6FE8] transition-colors">
                      <FileStack size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-lg group-hover:text-[#1B6FE8] transition-colors mb-2">Automated Document Intake System</h4>
                      <p className="text-white/60 text-sm">Document intake and review is a critical task for most government agencies, especially when there is a high risk potential for improper...</p>
                    </div>
                  </Link>

                  <Link href="/news/treasury-ocio-award" className="group flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-white/50 flex items-center justify-center shrink-0 group-hover:text-[#1B6FE8] transition-colors">
                      <Languages size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-lg group-hover:text-[#1B6FE8] transition-colors mb-2">Natural Langauge Processing</h4>
                      <p className="text-white/60 text-sm">SoKat uses the most cutting-edge Natural Language Processing algorithms to ingest all varieties of data and pre-train the models for...</p>
                    </div>
                  </Link>

                  <Link href="/capabilities/ai-education" className="group flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-white/50 flex items-center justify-center shrink-0 group-hover:text-[#1B6FE8] transition-colors">
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-lg group-hover:text-[#1B6FE8] transition-colors mb-2">AI-Training Workshop</h4>
                      <p className="text-white/60 text-sm">SoKat provides customized AI education and training through workshop formats. The curriculum is based off of the original course curriculum taught by our team m..</p>
                    </div>
                  </Link>

                </div>
              </div>
            ) : (
              solutions.length > 0 && (
                <div className="border border-white/[0.07] rounded-2xl p-8 bg-white/[0.02]">
                  <p className="text-[#1B6FE8] font-mono text-[10px] uppercase tracking-widest mb-6">Explore</p>
                  <ul className="space-y-4">
                    {solutions.map((s, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1B6FE8] flex-shrink-0 mt-2" />
                        <Link 
                          href={s.href}
                          className="text-white/65 hover:text-white text-sm leading-relaxed transition-colors group flex items-center gap-2"
                        >
                          {s.label}
                          <ChevronRight className="w-4 h-4 text-[#1B6FE8] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 md:px-20 max-w-7xl mx-auto pb-32">
        <div className="border border-[#1B6FE8]/20 rounded-3xl p-12 md:p-16 bg-gradient-to-br from-[#1B6FE8]/5 to-transparent text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tighter mb-4">
            Ready to deploy {cap.title}<span className="text-[#1B6FE8]">?</span>
          </h2>
          <p className="text-white/45 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
            We work through 8(a) sole-source, GWAC task orders, and competitive awards. Let us know what your agency needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#1B6FE8] text-white font-semibold text-sm tracking-widest uppercase rounded-full hover:bg-white hover:text-black transition-all duration-300"
            >
              Get In Touch
            </Link>
            <Link
              href="/capabilities"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white/60 font-semibold text-sm tracking-widest uppercase rounded-full hover:border-white/50 hover:text-white transition-all duration-300"
            >
              All Capabilities
            </Link>
          </div>
        </div>
      </div>

      <FooterSection />
    </div>
  );
}
