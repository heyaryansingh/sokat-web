'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import { Menu, X, ChevronDown } from 'lucide-react';

type NavItem = {
  name: string;
  path?: string;
  children?: { name: string; path: string }[];
};

const navLinks: NavItem[] = [
  { name: 'Home', path: '/' },
  { 
    name: 'About', 
    path: '/about',
    children: [
      { name: 'Our Team', path: '/team' },
      { name: 'White Papers', path: '/research' },
    ]
  },
  { name: 'Capabilities', path: '/capabilities' },
  { name: 'Awards', path: '/awards' },
  { 
    name: 'Contracting', 
    children: [
      { name: 'Contract Vehicles', path: '/contract-vehicles' },
      { name: 'Clients & Partners', path: '/clients' },
    ]
  },
];

function NavDropdown({ item, isActive }: { item: NavItem, isActive: boolean }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="relative group py-2"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <div className="flex items-center gap-1 cursor-pointer">
        {item.path ? (
          <Link href={item.path} className={`text-xs font-medium tracking-wide uppercase transition-colors duration-300 ${isActive ? 'text-white' : 'text-zinc-500 group-hover:text-white'}`}>
            {item.name}
          </Link>
        ) : (
          <span className={`text-xs font-medium tracking-wide uppercase transition-colors duration-300 ${isActive ? 'text-white' : 'text-zinc-500 group-hover:text-white'}`}>
            {item.name}
          </span>
        )}
        <ChevronDown size={14} className="text-zinc-500 group-hover:text-white transition-colors" />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 w-48 bg-[#0a0a0a] border border-white/10 rounded-xl shadow-xl overflow-hidden z-50 py-2"
          >
            {item.children?.map(child => (
              <Link 
                key={child.name} 
                href={child.path}
                className="block px-4 py-3 text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors uppercase tracking-wider font-mono text-xs"
              >
                {child.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isItemActive = (item: NavItem) => {
    if (pathname === item.path) return true;
    if (item.children && item.children.some(c => c.path === pathname)) return true;
    return false;
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 bg-black/90 backdrop-blur-md border-b border-white/5">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-3 z-50">
          <Image src="/images/sokat-logo-new.png" alt="SoKat" width={140} height={45} className="object-contain" />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <div key={item.name}>
              {item.children ? (
                <NavDropdown item={item} isActive={isItemActive(item)} />
              ) : (
                <Link
                  href={item.path || "#"}
                  className={`text-sm font-mono tracking-wider uppercase transition-colors duration-200 ${
                    isItemActive(item) ? "text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}
        </div>

        <Link
          href="/contact"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B6FE8] text-white font-semibold text-xs tracking-widest uppercase rounded-full hover:bg-white hover:text-black transition-all duration-300"
        >
          Contact
        </Link>
    
        {/* Mobile menu button */}
        <button
          className="md:hidden z-50 text-white/70 hover:text-white transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

    {/* Mobile Menu */}
    <AnimatePresence>
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-md border-b border-white/10 py-6 px-6 flex flex-col gap-4"
        >
          {navLinks.map((item) => (
            <div key={item.name}>
              {item.path && (
                <Link
                  href={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-sm font-mono tracking-wider uppercase py-2 transition-colors ${
                    pathname === item.path ? 'text-white' : 'text-white/50 hover:text-white'
                  }`}
                >
                  {item.name}
                </Link>
              )}
              {item.children?.map(child => (
                <Link
                  key={child.name}
                  href={child.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-xs font-mono tracking-widest uppercase py-2 pl-4 transition-colors ${
                    pathname === child.path ? 'text-white' : 'text-white/40 hover:text-white/80'
                  }`}
                >
                  {child.name}
                </Link>
              ))}
            </div>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1B6FE8] text-white font-semibold text-xs tracking-widest uppercase rounded-full hover:bg-white hover:text-black transition-all duration-300"
          >
            Contact
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  </nav>
);
}
