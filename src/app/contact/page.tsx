'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import FooterSection from '@/components/sections/FooterSection';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="w-full min-h-screen bg-[#07080D] overflow-x-hidden selection:bg-[#1B6FE8]/30">
      <div className="pt-40 pb-24 px-6 md:px-20 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-[#1B6FE8] block" />
            <span className="font-mono text-xs tracking-widest uppercase text-[#1B6FE8]">Get In Touch</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-6 leading-none">
            Contact<span className="text-[#1B6FE8]">.</span>
          </h1>
          <p className="text-white/50 text-xl max-w-2xl leading-relaxed font-light mb-16">
            Ready to bring AI to your agency? We work with federal clients through direct awards, 8(a) sole-source, and GWAC vehicles.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact info */}
            <div className="space-y-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#1B6FE8]/10 border border-[#1B6FE8]/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <Mail className="w-4 h-4 text-[#1B6FE8]" />
                </div>
                <div>
                  <p className="text-white/30 font-mono text-[10px] uppercase tracking-widest mb-1">Email</p>
                  <a href="mailto:info@sokat.com" className="text-white text-lg hover:text-[#1B6FE8] transition-colors">
                    info@sokat.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#1B6FE8]/10 border border-[#1B6FE8]/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <MapPin className="w-4 h-4 text-[#1B6FE8]" />
                </div>
                <div>
                  <p className="text-white/30 font-mono text-[10px] uppercase tracking-widest mb-1">Address</p>
                  <p className="text-white text-lg leading-relaxed">
                    100 International Drive, Suite 2301<br />
                    Baltimore, MD 21202
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#1B6FE8]/10 border border-[#1B6FE8]/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <Phone className="w-4 h-4 text-[#1B6FE8]" />
                </div>
                <div>
                  <p className="text-white/30 font-mono text-[10px] uppercase tracking-widest mb-1">Contract Vehicles</p>
                  <p className="text-white/70 text-sm leading-relaxed">
                    SBA 8(a) Certified &middot; WOSB &middot; EDWOSB<br />
                    GSA MAS &middot; SEWP V &middot; CIO-SP3 SB
                  </p>
                </div>
              </div>

              <div className="border border-white/[0.07] rounded-2xl p-6 bg-white/[0.02]">
                <p className="text-white/30 font-mono text-[10px] uppercase tracking-widest mb-3">Johns Hopkins Affiliation</p>
                <p className="text-white/60 text-sm leading-relaxed">
                  SoKat is affiliated with Johns Hopkins Technology Ventures and the Johns Hopkins Carey Business School Innovation Factory. Our research-to-production pipeline is uniquely positioned to bring academic rigor to federal AI deployments.
                </p>
              </div>
            </div>

            {/* Contact form */}
            <div>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="border border-[#1B6FE8]/30 rounded-2xl p-12 bg-[#1B6FE8]/5 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-[#1B6FE8]/20 border border-[#1B6FE8]/40 flex items-center justify-center mx-auto mb-6">
                    <Mail className="w-6 h-6 text-[#1B6FE8]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Message Sent</h3>
                  <p className="text-white/50 text-sm">We will be in touch shortly.</p>
                </motion.div>
              ) : (
                <form
                  onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-white/40 font-mono text-[10px] uppercase tracking-widest">First Name</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#1B6FE8]/40 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-white/40 font-mono text-[10px] uppercase tracking-widest">Last Name</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#1B6FE8]/40 transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-white/40 font-mono text-[10px] uppercase tracking-widest">Agency / Organization</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#1B6FE8]/40 transition-colors text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-white/40 font-mono text-[10px] uppercase tracking-widest">Email</label>
                    <input
                      type="email"
                      required
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#1B6FE8]/40 transition-colors text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-white/40 font-mono text-[10px] uppercase tracking-widest">Message</label>
                    <textarea
                      rows={5}
                      required
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#1B6FE8]/40 transition-colors text-sm resize-none"
                      placeholder="Tell us about your project or procurement need..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#1B6FE8] text-white font-semibold text-sm tracking-widest uppercase rounded-xl hover:bg-white hover:text-black transition-all duration-300"
                  >
                    Send Message
                  </button>

                  <p className="text-white/20 text-[10px] font-mono text-center">
                    Or email us directly at info@sokat.com
                  </p>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
      <FooterSection />
    </div>
  );
}
