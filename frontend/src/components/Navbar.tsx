'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#F9F9F8]/90 backdrop-blur-md border-b border-[#212121]/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" onClick={(e) => { e.preventDefault(); scrollTo('home'); }} className="flex items-center gap-3 group cursor-pointer">
          <div className="w-8 h-8 rounded-sm bg-[#212121] flex items-center justify-center text-[#D4AF37] font-bold text-lg leading-none shadow-[0_0_15px_rgba(212,175,55,0.2)] group-hover:scale-105 transition-transform border border-[#D4AF37]/50">
            E
          </div>
          <span className="font-bold text-xl tracking-widest text-[#212121] uppercase">EGIS</span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-10">
          <Link href="/" className="text-xs uppercase tracking-widest font-bold text-[#666] hover:text-[#B87333] transition-colors">
            Home
          </Link>
        </div>

        <div className="flex items-center space-x-6">
          <Link 
            href="/login" 
            className="text-xs uppercase tracking-widest font-bold text-[#212121] hover:text-[#B87333] transition-colors"
          >
            Platform Login
          </Link>
          <Link 
            href="/onboarding" 
            className="px-6 py-2.5 bg-[#212121] text-[#D4AF37] border border-[#D4AF37]/50 rounded-sm text-xs uppercase tracking-widest font-bold shadow-[0_0_15px_rgba(212,175,55,0.1)] hover:bg-[#111] hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:-translate-y-0.5 transition-all"
          >
            Provision Workspace
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}