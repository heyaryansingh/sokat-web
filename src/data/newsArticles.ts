import { ReactNode } from "react";

export interface NewsArticle {
  slug: string;
  title: string;
  date: string;
  location?: string;
  category: string;
  image: string;
  summary: string;
  content: string; // HTML or Markdown content
}

export const newsArticles: NewsArticle[] = [
  {
    slug: "treasury-ocio-award",
    title: "SoKat Awarded U.S. Department of the Treasury Contract to Deliver Next-Generation AI Tools",
    date: "September 30, 2025",
    category: "Press Release",
    image: "/images/seals/US-Dept-of-Treasury_edited_edited.avif",
    summary: "AI Tools Award accelerates secure AI adoption across Treasury bureaus, demonstrating federal government's evolution from AI proof of concepts to AI deployment, at scale.",
    content: `
      <p class="mb-4"><strong>Baltimore, MD – September 30, 2025.</strong> SoKat has been awarded a prime contract under the U.S. Department of the Treasury’s AI Tools for Treasury program, a flagship vehicle to modernize operations with secure, production-ready artificial intelligence tools. The award affirms SoKat’s standing as a uniquely positioned AI software company - one that not only builds advanced AI systems, but also implements them inside federal environments where security, compliance, and measurable outcomes are non-negotiable.</p>
      
      <p class="mb-4">Under this contract, SoKat will provide two state-of-the-art AI capabilities across Treasury. The first is a next-generation AI chat tool that enables the acceleration of research, policy review, drafting, and knowledge retrieval. The second is an AI coding tool that helps federal engineers and analysts write, review, and maintain software faster while enforcing enterprise-grade guardrails. Both tools are engineered for government use from the ground up: deployed in FedRAMP-authorized environments, aligned to NIST risk management practices, designed for zero-trust access, and instrumented with audit-ready logging, data residency controls, and role-based governance.</p>
      
      <p class="mb-4">“As AI development increases exponentially, almost from week to week, Federal teams don’t need demos and 300 page reports - they need outcomes,” said Susan An, CEO of SoKat. “This contract is about moving beyond powerpoints to operational AI: systems that are secure by design, respectful of data, and capable of delivering productivity lift on day one. Treasury’s leadership sets a high bar, and we’re both excited and proud to help them leverage AI at the very frontier of AI innovation."</p>
      
      <p class="mb-4">For agency stakeholders, the deployment focuses on mission impact: faster turnarounds on policy and procurement artifacts; higher-quality technical work with traceability; and improved stewardship of sensitive information.</p>
      
      <p class="mb-4">This Treasury award also serves as a template for broader government adoption. SoKat’s architecture emphasizes modularity and control: agencies can turn on retrieval from approved sources, apply bureau-specific guardrails, and configure retention and audit policies to match their governance posture. SoKat’s delivery approach pairs commercial-grade software with disciplined enablement, meaning targeted onboarding, playbooks for responsible use, and measurable KPIs that tie AI assistance to tangible productivity and risk-management.</p>
      
      <h3 class="text-xl font-bold mt-8 mb-4">About SoKat</h3>
      <p class="mb-4">SoKat is an AI software company specializing in secure, state-of-the-art platforms for the public sector and highly regulated industries. Our products bring advanced language and coding capabilities to mission environments - for FedRAMP-authorized clouds, aligned to NIST frameworks, and designed for rapid, measurable operational impact. Learn more at www.sokat.com.</p>
    `
  },
  {
    slug: "dod-cdao-boa",
    title: "Artificial Intelligence Talent 2.0 Basic Ordering Agreement (BOA) for Chief Digital and Artificial Intelligence Office (CDAO)",
    date: "April 2024",
    category: "Press Release",
    image: "/images/seals/CDAO_edited.avif",
    summary: "SoKat awarded a prime spot on the Department of Defense CDAO's AI Talent 2.0 BOA to provide the future of DoD AI Workforce.",
    content: `
      <p class="mb-4"><strong>Woodstock, MD – April 2024.</strong> SoKat, a recognized thought leader in AI across academia and federal government, with a proven track record of delivering cutting-edge AI solutions for federal agencies, is proud to announce its selection for the Department of Defense's (DoD) AI Talent 2.0 Basic Ordering Agreement (BOA). This strategic partnership underscores SoKat's proven expertise and strengthens its role in supporting the DoD’s mission to rapidly integrate specialized AI capabilities and advance cybersecurity.</p>
      
      <p class="mb-4">The AI Talent BOA is designed to accelerate the acquisition and integration of critical AI contractor expertise within the DoD, addressing procurement challenges and bolstering workforce capabilities. By streamlining access to highly skilled AI talent, this initiative positions the Department to effectively compete with private sector innovation and remain at the forefront of technological advancement.</p>
      
      <p class="mb-4">"We are honored to have been selected as a partner on this pivotal initiative," said Susan An, CEO. "Our inclusion underscores our commitment to delivering high-quality AI solutions tailored to the unique requirements of national defense. We're dedicated to empowering the DoD workforce through strategic talent deployment, innovative solutions, and compliance-driven performance metrics."</p>
      
      <p class="mb-4">SoKat is uniquely positioned to provide industry-leading AI engineers and researchers due to its academic roots and consistent success in identifying, training, and mentoring exceptional AI talent. Leveraging partnerships with top academic institutions and AI research organizations, SoKat continuously cultivates a pipeline of talented AI professionals ready to tackle complex challenges in national security and cybersecurity.</p>
      
      <p class="mb-4">Through this BOA, SoKat will provide critical expertise aligned with the Chief Digital and Artificial Intelligence Office's (CDAO) specialized requirements, ensuring streamlined, compliant, and cost-effective access to AI specialists. This agreement further reinforces SoKat’s growing reputation as a trusted AI partner for government agencies looking to leverage cutting-edge technology for mission success.</p>
      
      <h3 class="text-xl font-bold mt-8 mb-4">Contract Details</h3>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Contract Number:</strong> W519TC-25-G-0050</li>
        <li><strong>Period of Performance:</strong> April 2024 - May 5, 2028</li>
        <li><strong>NAICS:</strong> 541715</li>
      </ul>
    `
  },
  {
    slug: "cdao-bpa-award",
    title: "$249M Blanket Purchase Agreement for Chief Digital and Artificial Intelligence Office (CDAO), Testing & Evaluation",
    date: "January 2022",
    category: "Press Release",
    image: "/images/awards/CDAO.avif",
    summary: "SoKat wins the Blanket Purchase Agreement award from the Department of Defense's CDAO to accelerate the delivery of AI capabilities.",
    content: `
      <p class="mb-4"><strong>January 2022, Woodstock, MD –</strong> SoKat has been awarded a spot on a five-year, $249 million Blanket Purchase Agreement (BPA) from the Department of Defense’s CDAO to provide Artificial Intelligence (AI) Test & Evaluation (T&E) products and services. Through this BPA, SoKat is excited to provide new and innovative AI test tools, capabilities, and services that will enable the DoD to rapidly test and validate AI capabilities developed for DoD operations and missions. Furthermore, this BPA will strengthen and accelerate the DoD’s development of emerging technologies such as machine learning, deep learning, neural networks, natural language processing and human-machine interfaces, which are all areas in which SoKat is uniquely qualified to support, as the premiere research-focused, technologically-innovative, award-winning small business making waves in the federal government. Jane Pinelis, JAIC’s head of AI testing and evaluation, said the BPA’s focus on enterprise-level use will be a key factor in the Pentagon’s goal to scale the use of AI. Dana Deasy, Former DoD Chief Information Officer, sees the JAIC as the go-to place for all of the military’s AI needs.</p>

      <p class="mb-4">SoKat’s CEO, Susan An said, “As a woman and minority-owned small business, SoKat is honored to have this opportunity to work closely with the JAIC in supporting their mission of accelerating the delivery and adoption of AI to achieve mission impact at scale. We are committed to building, testing and deploying the most advanced, scalable and ethical AI tools and services that will power the next generation of DoD technologies for the warfighter. The unique value we bring to the JAIC and DoD is 1) our academic powerhouse of talent, 2) our track record of continuous innovation and 3) our unwavering focus on ethical and responsible AI.”</p>

      <h3 class="text-xl font-bold mt-8 mb-4">The BPA will focus on the following emerging technology areas:</h3>
      <ul class="list-disc pl-6 mb-4 space-y-2 text-white/80">
        <li>Task 1: AI T&E Solutions</li>
        <li>Task 2: T&E Independent Verification and Validation (IV&V) Services</li>
        <li>Task 3: Other Technologies</li>
        <li>Task 4: Alignment/Integration with the Joint Common Foundation (JCF)</li>
      </ul>

      <p class="mb-4">
        More Details on CDAO website: <a href="https://www.tradewindai.com/cdao-vehicles/test-and-evaluation-services-blanket-purchase-agreement-bpa" target="_blank" class="text-[#1B6FE8] hover:underline">TradeWind AI</a>
      </p>
    `
  },
  {
    slug: "occ-solutions-lab",
    title: "SoKat Awarded 8(a) Sole Source Contract for AI Solutions Lab at The Office of the Comptroller of the Currency",
    date: "June 25, 2024",
    category: "Press Release",
    image: "/images/seals/spotlight-occgov-seal-for-reuse.avif",
    summary: "SoKat Wins Solutions Lab Contract with Department of the Treasury - Office of the Comptroller of the Currency (OCC).",
    content: `
      <p class="mb-4"><strong>Baltimore, MD – June 25, 2024.</strong> SoKat, a local, woman-owned AI company with a deep track record of awards and accolades for its niche ability to harness academic rigor to power impactful, AI solutions for government and businesses, is excited to share news of their 8(a) sole-source contract award at the Department of the Treasury's OCC. With this award, SoKat becomes the first vendor to support OCC’s Solutions Lab in enhancing operational capabilities and decision-making processes through the most advanced AI technologies.</p>
      
      <p class="mb-4">Through this contract, SoKat will provide comprehensive technical, management, supervision, and labor support to develop AI solutions that address specific business challenges and enhance the operational capacity of OCC.</p>
      
      <p class="mb-4">"We are primarily excited to embark on this journey with OCC because, at this critical early stage of government’s AI adoption, it’s crucial that agencies start with AI advisors who can empower their own staff," said Susan An, CEO of SoKat. "Government should always keep in mind that they hold the most valuable resource in building effective AI solutions: Data. The first question that every agency needs to answer, therefore, in developing their AI strategy is: ‘How do we manage and leverage this asset internally?’"</p>
      
      <p class="mb-4">“When agencies invest in an internal AI solutions lab, these tools will align more closely with agency needs, ensure the utmost control over data privacy and security and compliance with applicable regulations, prevent vendor lock-in and keep AI expertise within the agency, which will enable long-term self-sufficiency and innovation.</p>
      
      <p class="mb-4">SoKat’s win at OCC comes on the heels of their becoming one of the first trusted AI advisors at Centers of Medicare and Medicaid (CMS). These wins reflect SoKat’s continuing mission to provide their expertise to the government for fostering internal AI capabilities, so that agencies retain valuable expertise and insights. When agencies build AI competencies in-house, supported by a trusted expert, they achieve more tailored, sustainable, and impactful solutions.</p>
    `
  },
  {
    slug: "va-naii-tech-sprint",
    title: "VA’s Artificial Intelligence Tech Sprint, 1st Place for Patient Experience & 2nd Place Overall",
    date: "July 2021",
    category: "Press Release",
    image: "/images/seals/VA MIssion Daybreak Suicide Challenge.avif",
    summary: "SoKat awarded 1st Place in Patient Experience and 2nd Place Overall in the Department of Veteran's Affairs National Artificial Intelligence Institute Tech Sprint.",
    content: `
      <p class="mb-4"><strong>July 2021, Woodstock, Maryland</strong> – The Department of Veteran’s Affairs (VA) National Artificial Intelligence Institute (NAII) concluded their 2020-2021 AI Tech Sprint and awarded SoKat 2nd Place in the competition, overall, and a 1st Place win in the Patient Experience category. The Tech Sprint began in November 2020, with applications submitted from 60 companies, of all sizes, from industry and academia across the U.S.; only 44 were chosen.</p>
      
      <p class="mb-4">SoKat’s award-winning Artificial Intelligence technology solution is a cutting-edge, sophisticated Machine Learning chatbot with mobile capability to enhance Veteran patient comprehension of their healthcare. In addition to the ML engine, the chatbot leverages Natural Language Processing, Sentiment Analysis technology and features a mobile phone application. As a result of SoKat’s success from the rigorous 12-week Tech Sprint competition and the opportunity to collaborate with supportive VA SMEs and mentors, SoKat is presently working to continue to develop innovative technology solutions in service of our veterans.</p>
      
      <p class="mb-4">“Mentoring and participating in the AI Tech Sprint was very exciting,” said Janet Chrosniak, from the VA’s Office of Health Informatics. “It was rewarding to witness first-hand the ‘Art of Possibilities’ with AI and how [efforts] through the VA NAII can bring to bear technologies to support the Veteran and provider healthcare experience.”</p>
      
      <p class="mb-4">SoKat is especially proud to be the only woman-owned small business to be an award recipient in this year’s AI Tech Sprint, an achievement that was supported by their two female high school interns, who will be studying Computer Science at Harvard University and Carnegie Mellon University. SoKat’s CEO, Susan An, explains how her company’s tremendous win aligns with their long-term goals for social impact: “A vital tenet of SoKat’s mission is to educate the next generation of AI leaders, particularly females and underrepresented minorities, who are still participating at disproportionately low levels in the technology economy We are, therefore, especially excited that we can support passionate, driven individuals, like our interns, to apply their talents to serving our deeply valued veterans. SoKat intends to make its mark on the world, not solely by building the most innovative AI tools, but more importantly, by creating opportunities for everyone to engage with AI in a meaningful and ethical way.”</p>
    `
  },
  {
    slug: "gsa-eula-challenge",
    title: "3rd Place in GSA’s Artificial Intelligence and Machine Learning EULA Challenge",
    date: "December 2020",
    category: "Press Release",
    image: "/images/awards/gsa-logo-png-transparent.avif",
    summary: "SoKat awarded 3rd Place in GSA’s Artificial Intelligence and Machine Learning Challenge to review end-user license agreements.",
    content: `
      <p class="mb-4"><strong>December 2020, Woodstock, Maryland</strong> – SoKat has been awarded 3rd Place in GSA’s Artificial Intelligence and Machine Learning Challenge to review end-user license agreements (EULA) for terms and conditions that are unacceptable to the government.</p>
      
      <p class="mb-4">“The EULA challenge exposed how industry could provide IT solutions leveraging AI/ML capabilities within the acquisition business process. Together we can potentially accelerate the process to be more effective and efficient by leveraging these emerging technologies,” said Keith K. Nakasone, Deputy Assistant Commissioner for Acquisition, GSA.</p>
      
      <p class="mb-4">GSA asked solvers to develop a solution that used AI and/or ML to improve the manual process of reviewing EULAs, which currently takes 7-14 days. The solutions were to include a user interface that GSA would use to process documents and identify unacceptable clauses or terms in the EULAs. GSA’s goal was to decrease the time spent manually reviewing EULAs, free up resources to focus on other aspects of the acquisition process and improve the accuracy and consistency of the review process.</p>
      
      <p class="mb-4">“Exploring the art of the possible for emerging technologies such as AI/ML to automate business processes for low level tasks can lead to innovative IT solutions — paving the way for the government to be more collaborative with industry and adopt commercial best practices,” said Nakasone.</p>
    `
  },
  {
    slug: "act-iac-transformer",
    title: "ACT-IAC Igniting Innovation Transformer Winner for GrantSolution’s Recipient Data Insight",
    date: "December 2020",
    category: "Press Release",
    image: "/images/clients/CMS.png",
    summary: "SoKat’s AI-powered engine for GrantSolution’s Recipient Insight has won ACT-IAC’s 2020 Igniting Innovation Transformer award.",
    content: `
      <p class="mb-4">SoKat’s AI-powered engine that enables GrantSolution’s Recipient Insight to predict audit risk for all federal government grants has won ACT-IAC’s 2020 Igniting Innovation Transformer award.</p>
      
      <p class="mb-4">Our AI engine reduces grant review processing times from weeks to mere minutes, resulting in $30 million of estimated cost savings. In addition, this solution is entirely scalable in the cloud and incorporates both internal and external data sources. Currently, Recipient Insight is fully deployed across 750,000 organizations to provide risk management services to reduce fraud, waste and abuse to safeguard Federal investments.</p>
    `
  }
];
