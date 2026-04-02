'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { ArrowRight, Fingerprint } from 'lucide-react';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [form, setForm] = useState({
    workspaceName: '',
    email: '',
    password: ''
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
      const payload = {
        email: form.email,
        password: form.password,
        tenantId: form.workspaceName
      };
      const res = await axios.post(`${apiUrl}/api/v1/auth/login`, payload);
      
      const { accessToken } = res.data;
      if (accessToken) {
        setAuth(accessToken, form.workspaceName, form.email);
        router.push('/dashboard');
      } else {
        setError('Authentication error: Identity mapping failed.');
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response) {
         setError(err.response.data || 'Invalid credentials or unprovisioned tenant.');
      } else {
         setError('Network error: Unable to connect to authentication server.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F9F8] flex items-center justify-center font-sans overflow-hidden">
      
      {/* Machined engineering lines */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden opacity-20">
        <div className="w-[800px] h-[800px] border border-[#212121]/30 rounded-sm absolute right-[-200px] bottom-[-200px] border-dashed"></div>
        <div className="w-[600px] h-[600px] border border-[#B87333]/20 rounded-sm absolute left-[-100px] top-[-100px] rotate-45"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[440px] px-6 relative z-10"
      >
        <div className="text-center mb-10 flex flex-col items-center">
          <Link href="/" className="inline-flex w-12 h-12 bg-[#212121] items-center justify-center text-[#D4AF37] font-bold text-2xl mb-4 hover:scale-105 transition-transform border border-[#D4AF37]/50 shadow-[0_0_20px_rgba(212,175,55,0.15)] rounded-sm">
            E
          </Link>
          <Link href="/" className="text-xs uppercase tracking-widest font-bold text-[#666] hover:text-[#B87333] transition-colors mb-8 border-b border-transparent hover:border-[#B87333]/50 pb-0.5">
            Back to Home
          </Link>
          <div className="flex items-center gap-2 mb-3">
             <Fingerprint className="w-5 h-5 text-[#B87333]" />
             <h2 className="text-2xl font-bold tracking-tight text-[#212121] uppercase">PLATFORM SIGN IN</h2>
          </div>
          <p className="text-[#666] font-medium tracking-widest text-xs uppercase">Enterprise Access Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-sm shadow-[0_0_40px_rgba(0,0,0,0.05)] border border-[#212121]/10 relative">
          
          {/* Engineering graphic corners */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#B87333] m-1" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#B87333] m-1" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#212121]/30 m-1" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#212121]/30 m-1" />

          {error && (
             <div className="mb-6 p-4 rounded-sm bg-[#212121] text-[#D4AF37] text-xs font-mono font-medium text-center border border-[#D4AF37]/50 uppercase tracking-widest flex items-center justify-center gap-2">
                <span className="w-2 h-2 bg-[#B87333] rounded-sm animate-pulse"></span>
                {error}
             </div>
          )}

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[10px] font-bold text-[#666] uppercase tracking-widest ml-1">Logical Workspace ID</label>
              <input 
                type="text" 
                name="workspaceName" 
                required 
                value={form.workspaceName} 
                onChange={handleChange} 
                className="w-full bg-[#F9F9F8] border-b-2 border-transparent border-[#212121]/10 rounded-sm px-5 py-4 focus:ring-0 focus:outline-none focus:border-[#B87333] focus:bg-white text-[#212121] font-bold transition-all shadow-inner"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-bold text-[#666] uppercase tracking-widest ml-1">Admin Email Profile</label>
              <input 
                type="email" 
                name="email" 
                required 
                value={form.email} 
                onChange={handleChange} 
                className="w-full bg-[#F9F9F8] border-b-2 border-transparent border-[#212121]/10 rounded-sm px-5 py-4 focus:ring-0 focus:outline-none focus:border-[#B87333] focus:bg-white text-[#212121] font-bold transition-all shadow-inner"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-bold text-[#666] uppercase tracking-widest ml-1">Password</label>
              <input 
                type="password" 
                name="password" 
                required 
                value={form.password} 
                onChange={handleChange} 
                className="w-full bg-[#F9F9F8] border-b-2 border-transparent border-[#212121]/10 rounded-sm px-5 py-4 focus:ring-0 focus:outline-none focus:border-[#B87333] focus:bg-white text-[#212121] font-bold transition-all tracking-[0.5em] shadow-inner"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            className="w-full mt-10 py-5 bg-[#212121] hover:bg-[#111] text-[#F9F9F8] border border-[#212121] rounded-sm font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-3 transition-all hover:border-[#D4AF37]/50 hover:shadow-[0_0_20px_rgba(212,175,55,0.15)] group"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
            {!loading && <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1.5 transition-transform" /> }
          </button>

          <div className="mt-8 pt-6 border-t border-[#212121]/10 text-center flex items-center justify-center gap-2">
             <div className="w-1.5 h-1.5 bg-[#B87333]"></div>
             <p className="text-[#666] text-[10px] font-bold uppercase tracking-widest">
               No tenant workspace? <Link href="/onboarding" className="text-[#B87333] hover:text-[#212121] transition-colors ml-1 border-b border-[#B87333]/30">Provision One</Link>
             </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
