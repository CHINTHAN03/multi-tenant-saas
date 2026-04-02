'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../../store/authStore';
import apiClient from '../../lib/api';
import Link from 'next/link';
import { LayoutGrid, ShieldAlert, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const router = useRouter();
  const { tenantId, userEmail, clearAuth } = useAuthStore();
  const [data, setData] = useState<{ message: string } | null>(null);
  const [error, setError] = useState('');

  const [mounted, setMounted] = useState(false);

  
  useEffect(() => {
    setMounted(true);
    if (!tenantId || !userEmail) {
      router.push('/login');
      return;
    }

    const fetchSecureData = async () => {
      try {
        const response = await apiClient.get('/secure/dashboard');
        setData(response.data);
      } catch {
        setError('Failed to fetch shielded data. Token may be expired or tenant context invalid.');
      }
    };

    fetchSecureData();
  }, [tenantId, userEmail, router]);

  const handleLogout = () => {
    clearAuth();
    router.push('/login');
  };

  if (!mounted || !tenantId) return null;

  return (
    <div className="min-h-screen bg-[#F9F9F8] text-[#212121] font-sans scroll-smooth overflow-x-hidden selection:bg-[#B87333]/20 relative">
      
      {/* Background Engineering Gradients */}
      <div className="fixed inset-0 pointer-events-none flex flex-col justify-center items-center opacity-40 z-0">
          <div className="w-[1000px] h-px bg-gradient-to-r from-transparent via-[#212121] to-transparent mb-12"></div>
          <div className="w-[800px] h-px bg-gradient-to-r from-transparent via-[#B87333] to-transparent"></div>
      </div>

      {/* Navbar overlay */}
      <header className="sticky top-0 left-0 right-0 z-50 bg-[#F9F9F8]/90 backdrop-blur-md border-b border-[#212121]/10 px-6 h-20 flex items-center justify-between">
         <div className="flex gap-6 items-center">
            <Link href="/" className="inline-flex w-10 h-10 rounded-sm bg-[#212121] items-center justify-center text-[#D4AF37] font-bold text-xl shadow-[0_0_15px_rgba(212,175,55,0.15)] hover:scale-105 transition-transform border border-[#D4AF37]/50">
              E
            </Link>
            <div className="h-6 w-px bg-[#212121]/20 hidden md:block"></div>
            <span className="font-bold text-xl uppercase tracking-[0.2em] text-[#B87333] hidden md:block">{tenantId} OS</span>
         </div>
         <div className="flex items-center gap-8 z-50 relative pointer-events-auto">
            <Link href="/" className="text-xs uppercase tracking-[0.2em] font-bold text-[#666] hover:text-[#B87333] border-b border-transparent hover:border-[#B87333]/50 pb-0.5 transition-all hidden sm:block">
              Home
            </Link>
            <span className="text-[10px] font-bold text-[#666] tracking-[0.2em] uppercase hidden md:block border border-[#212121]/10 px-3 py-1.5 rounded-sm bg-white shadow-inner">
              ID: {userEmail}
            </span>
            <button onClick={handleLogout} className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-bold text-[#F9F9F8] bg-[#212121] hover:bg-[#111] transition-colors border border-[#212121] px-4 sm:px-6 py-2.5 rounded-sm shadow-[0_0_15px_rgba(33,33,33,0.1)] hover:border-[#D4AF37]/50">
               Terminate Session
            </button>
         </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-6 py-12 md:py-24 relative z-10">
        
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-4 mb-4">
             <LayoutGrid className="w-8 h-8 text-[#B87333]" />
             <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-[#212121] uppercase">
               Workspace <span className="text-[#B87333]">Dashboard</span>
             </h1>
          </div>
          <p className="text-sm text-[#666] max-w-2xl font-bold leading-relaxed mb-12 tracking-widest uppercase">
            Authenticated root profile. You are currently operating inside a virtually isolated infrastructure perimeter.
          </p>

          <div className="bg-white border border-[#212121]/10 rounded-sm p-4 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.05)] relative">
            
            {/* Machined Metal Accents */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#D4AF37] m-1 hidden md:block" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#D4AF37] m-1 hidden md:block" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#212121] m-1 hidden md:block" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#212121] m-1 hidden md:block" />

            <div className="border border-dashed border-[#212121]/20 bg-[#F9F9F8] rounded-sm min-h-[300px] flex flex-col justify-center items-center p-6 md:p-12 text-center relative overflow-hidden shadow-inner">
                
                {/* Background CAD lines inside the box */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#212121 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-16 h-16 bg-white border border-[#B87333] rounded-sm flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(184,115,51,0.15)] relative">
                    <div className="absolute top-0 left-0 w-1 h-3 bg-[#B87333]" />
                    <ShieldCheck className="w-8 h-8 text-[#B87333]" />
                  </div>

                  <p className="text-xl md:text-2xl text-[#212121] font-bold tracking-tight mb-2 uppercase">
                    Secure traversal active for <span className="text-[#D4AF37] tracking-widest">{tenantId}</span> bounds.
                  </p>
                  
                  {error && (
                    <div className="mt-8 text-red-500 bg-[#111] border border-red-500/30 p-4 rounded-sm text-xs font-mono tracking-widest uppercase flex items-center gap-3">
                       <ShieldAlert className="w-5 h-5 text-red-500" />
                       {error}
                    </div>
                  )}
                  
                  {data && (
                    <div className="mt-8 border border-[#B87333]/50 bg-white p-6 rounded-sm shadow-[0_0_15px_rgba(212,175,55,0.05)] flex flex-col items-center">
                       <span className="text-[10px] text-[#B87333] font-bold uppercase tracking-[0.2em] mb-3">{`/// STATUS_200_OK`}</span>
                       <p className="text-sm font-mono text-[#212121] break-all font-bold">{data.message}</p>
                    </div>
                  )}

                  <p className="mt-12 text-[10px] text-[#666] uppercase font-bold tracking-[0.2em] max-w-2xl leading-relaxed border-t border-[#212121]/10 pt-8">
                    Because we implemented the <code className="text-[#B87333] bg-[#212121] px-2 py-1 rounded-sm border border-[#D4AF37]/30 tracking-widest mx-1 shadow-inner">TenantEntityCallback</code> in Spring Boot, any data written from this dashboard is mathematically guaranteed to only save into the MongoDB collection associated with {tenantId}.
                  </p>
                </div>
            </div>
          </div>
        </motion.div>

      </main>
    </div>
  );
}
