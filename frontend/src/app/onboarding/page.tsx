'use client';

import React, { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Box, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

export default function OnboardingPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    workspaceName: '',
    domain: '',
    adminEmail: '',
    adminPassword: '',
    firstName: '',
    lastName: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:49132';
      await axios.post(`${apiUrl}/public/v1/onboarding/register`, form);
      router.push('/login?registered=true');
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response) {
         setError(err.response.data || 'Provisioning logic failed.');
      } else {
         setError('Anomaly: Sentinel rejected provisioning action.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F9F8] text-[#212121] font-sans scroll-smooth overflow-x-hidden selection:bg-[#B87333]/20 py-12 md:py-24 relative">
      
      {/* Background Engineering Gradients */}
      <div className="fixed inset-0 pointer-events-none flex flex-col justify-center items-center opacity-40 z-0">
          <div className="w-[1000px] h-px bg-gradient-to-r from-transparent via-[#212121] to-transparent mb-12"></div>
          <div className="w-[800px] h-px bg-gradient-to-r from-transparent via-[#B87333] to-transparent"></div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        
        <header className="flex justify-between items-center mb-20 border-b border-[#212121]/10 pb-6">
          <div className="flex gap-6 items-center">
            <Link href="/" className="inline-flex w-10 h-10 rounded-sm bg-[#212121] items-center justify-center text-[#D4AF37] font-bold text-xl shadow-[0_0_15px_rgba(212,175,55,0.15)] hover:scale-105 transition-transform border border-[#D4AF37]/50">
              E
            </Link>
            <Link href="/" className="text-xs uppercase tracking-[0.2em] font-bold text-[#666] hover:text-[#B87333] border-b border-transparent hover:border-[#B87333]/50 pb-0.5 transition-all">
              Home
            </Link>
          </div>
          <div className="flex gap-8 items-center">
            <span className="text-[10px] font-bold text-[#666] tracking-[0.3em] hidden sm:block">STATUS: FORGE READY</span>
            <Link href="/login" className="text-xs uppercase tracking-[0.2em] font-bold text-[#B87333] hover:text-[#212121] transition-colors border border-[#B87333] px-6 py-3 rounded-sm hover:bg-white inset-shadow">
               Access Secure Terminal
            </Link>
          </div>
        </header>

        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Engineering Title */}
          <div className="flex items-center gap-4 mb-6">
             <Cpu className="w-8 h-8 text-[#B87333]" />
             <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-[#212121] leading-tight uppercase">
               Workspace<br/>
               <span className="text-[#B87333]">Integrity Forge</span>
             </h1>
          </div>
          
          <p className="text-lg text-[#666] max-w-2xl font-medium leading-relaxed mb-16 tracking-widest uppercase text-xs">
            Initiate logical provisioning matrix. Ensure root access bounds are correctly strictly defined below to authorize dedicated database schema allocation.
          </p>

          <form onSubmit={handleSubmit} className="bg-white border border-[#B87333]/20 rounded-sm p-10 md:p-16 shadow-[0_0_50px_rgba(0,0,0,0.05)] relative">
            
            {/* Machined Metal Accents on Form */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37] m-1" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37] m-1" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#212121] m-1" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#212121] m-1" />

            {error && (
              <div className="mb-10 bg-[#111] border border-[#D4AF37]/50 text-[#F9F9F8] p-4 rounded-sm text-xs uppercase tracking-widest font-bold text-center flex justify-center items-center gap-3">
                <span className="w-2 h-2 bg-red-500 rounded-sm animate-ping"></span>
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
              
              <div className="md:col-span-2">
                 <div className="flex justify-between items-end border-b border-[#212121]/10 pb-4 mb-8">
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-[#F9F9F8] border border-[#212121]/20 flex items-center justify-center text-[#B87333]">
                          <Box className="w-4 h-4" />
                       </div>
                       <h3 className="text-xl font-bold tracking-widest uppercase text-[#212121]">Organization Profile</h3>
                    </div>
                    <span className="text-[10px] text-[#D4AF37] tracking-[0.2em] font-bold">{'/// SECTOR_1'}</span>
                 </div>
              </div>

              <div className="space-y-4 relative">
                <label className="block text-[10px] font-bold text-[#666] tracking-[0.2em] uppercase ml-1">Logical Workspace ID</label>
                <input 
                   name="workspaceName" 
                   required 
                   value={form.workspaceName} 
                   onChange={handleChange} 
                   className="w-full bg-[#F9F9F8] border-b-2 border-transparent border-[#212121]/10 px-6 py-5 focus:outline-none focus:border-[#B87333] transition-all text-[#212121] font-bold shadow-inner" 
                />
              </div>

              <div className="space-y-4">
                <label className="block text-[10px] font-bold text-[#666] tracking-[0.2em] uppercase ml-1">Routing Sub-Domain</label>
                <div className="flex focus-within:ring-1 focus-within:ring-[#B87333] shadow-inner bg-[#F9F9F8] border-b-2 border-[#212121]/10 transition-all">
                  <input 
                     name="domain" 
                     required 
                     value={form.domain} 
                     onChange={handleChange} 
                     className="flex-1 bg-transparent px-6 py-5 text-[#212121] font-bold focus:outline-none" 
                  />
                  <div className="border-l border-[#212121]/10 px-6 py-5 text-[#666] font-bold text-[10px] flex items-center tracking-widest">
                    .EGIS.NET
                  </div>
                </div>
              </div>

              <div className="md:col-span-2 pt-6">
                 <div className="flex justify-between items-end border-b border-[#212121]/10 pb-4 mb-8">
                    <h3 className="text-xl font-bold tracking-widest uppercase text-[#212121]">Admin Credentials Matrix</h3>
                    <span className="text-[10px] text-[#B87333] tracking-[0.2em] font-bold">{'/// SECTOR_2'}</span>
                 </div>
              </div>

              <div className="space-y-4">
                 <label className="block text-[10px] font-bold text-[#666] tracking-[0.2em] uppercase ml-1">Root User First Name</label>
                 <input 
                    name="firstName" 
                    required 
                    value={form.firstName} 
                    onChange={handleChange} 
                    className="w-full bg-[#F9F9F8] border-b-2 border-transparent border-[#212121]/10 px-6 py-5 focus:outline-none focus:border-[#B87333] transition-all text-[#212121] font-bold shadow-inner" 
                 />
              </div>

              <div className="space-y-4">
                 <label className="block text-[10px] font-bold text-[#666] tracking-[0.2em] uppercase ml-1">Root User Last Name</label>
                 <input 
                    name="lastName" 
                    required 
                    value={form.lastName} 
                    onChange={handleChange} 
                    className="w-full bg-[#F9F9F8] border-b-2 border-transparent border-[#212121]/10 px-6 py-5 focus:outline-none focus:border-[#B87333] transition-all text-[#212121] font-bold shadow-inner" 
                 />
              </div>

              <div className="space-y-4 md:col-span-2">
                <label className="block text-[10px] font-bold text-[#666] tracking-[0.2em] uppercase ml-1">Authentication Identity (Email)</label>
                <input 
                   name="adminEmail" 
                   type="email" 
                   required 
                   value={form.adminEmail} 
                   onChange={handleChange} 
                   className="w-full bg-[#F9F9F8] border-b-2 border-transparent border-[#212121]/10 px-6 py-5 focus:outline-none focus:border-[#B87333] transition-all text-[#212121] font-bold shadow-inner" 
                />
              </div>

              <div className="space-y-4 md:col-span-2 relative">
                <label className="block text-[10px] font-bold text-[#666] tracking-[0.2em] uppercase ml-1">Password</label>
                <input 
                   name="adminPassword" 
                   type="password" 
                   required 
                   value={form.adminPassword} 
                   onChange={handleChange} 
                   className="w-full bg-[#F9F9F8] border-b-2 border-transparent border-[#212121]/10 px-6 py-5 focus:outline-none focus:border-[#B87333] transition-all tracking-[0.5em] text-[#212121] font-bold shadow-inner" 
                />
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-[#212121]/10 flex flex-col md:flex-row items-center justify-between gap-6 relative">
               
               <div className="flex items-center gap-3">
                 <div className="w-1.5 h-1.5 bg-green-600 rounded-full animate-pulse shadow-[0_0_8px_rgba(22,163,74,0.6)]"></div>
                 <p className="text-[#666] font-bold text-[10px] uppercase tracking-widest max-w-[250px]">
                    System integrity verified. Awaiting deployment instruction.
                 </p>
               </div>
               
               <button 
                 disabled={loading} 
                 type="submit" 
                 className="w-full md:w-auto px-10 py-5 bg-[#212121] border border-[#D4AF37]/50 text-[#F9F9F8] rounded-sm text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#111] transition-all shadow-[0_0_20px_rgba(212,175,55,0.15)] hover:shadow-[0_0_30px_rgba(212,175,55,0.25)] flex items-center justify-center gap-4 disabled:opacity-50 group hover:-translate-y-0.5"
               >
                 {loading ? 'Provisioning...' : 'Provision Workspace'}
                 {!loading && <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />}
               </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
