'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Database, LayoutGrid, CheckCircle2, Cog, Fingerprint, Network } from 'lucide-react';
import Navbar from '@/components/Navbar';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="min-h-screen bg-[#F9F9F8] text-[#212121] font-sans selection:bg-[#B87333]/20 selection:text-[#212121] scroll-smooth overflow-x-hidden">
      <Navbar />

      {/* HOME SECTION with ARCHITECTURE SCHEMATIC */}
      <section id="home" className="relative pt-44 pb-32 flex flex-col items-center justify-center min-h-[95vh] max-w-[1600px] mx-auto px-6 z-10">
        
        {/* Engineering Grid / Console Background lines */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
           <div className="absolute top-0 bottom-0 left-12 w-px bg-gradient-to-b from-transparent via-[#212121] to-transparent"></div>
           <div className="absolute top-0 bottom-0 right-12 w-px bg-gradient-to-b from-transparent via-[#212121] to-transparent"></div>
           <div className="absolute inset-0 bg-[linear-gradient(to_right,#212121_1px,transparent_1px),linear-gradient(to_bottom,#212121_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,#000_10%,transparent_100%)] opacity-30"></div>
        </div>

        <div className="flex flex-col xl:flex-row items-center w-full gap-16 relative z-20">
          
          {/* LEFT SIDE UI PANELS & HERO COPY */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="w-full xl:w-5/12 flex flex-col">
            

            <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold tracking-tighter text-[#212121] leading-[0.9] mb-8 uppercase">
              ENTERPRISE<br/>MULTI-TENANT<br/>
              <span className="text-[#B87333]">SAAS PLATFORM</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg text-[#666] mb-12 font-medium leading-relaxed max-w-xl">
               An industry-grade architecture for precise, high-tech database isolation. Deploy logical workspaces with strict data boundaries, rapid virtual threads, and declarative routing parameters.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 w-full">
              <Link
                href="/onboarding"
                className="group relative flex items-center justify-center gap-3 px-8 py-5 w-full sm:w-auto bg-[#212121] text-[#F9F9F8] border border-[#D4AF37]/50 rounded-sm font-bold text-xs shadow-[0_0_20px_rgba(212,175,55,0.15)] hover:shadow-[0_0_30px_rgba(212,175,55,0.25)] hover:bg-[#111] transition-all uppercase tracking-[0.2em]"
              >
                Provision Workspace
                <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1.5 transition-transform" />
              </Link>
              <Link
                href="/login"
                className="flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-5 bg-white text-[#212121] hover:text-[#B87333] border border-[#212121]/10 hover:border-[#B87333]/50 rounded-sm font-bold text-xs transition-all uppercase tracking-[0.2em] shadow-sm"
              >
                Platform Login
              </Link>
            </motion.div>
          </motion.div>


          {/* RIGHT SIDE HOLOGRAPHIC DIAGRAM / SCHEMATICS */}
          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
             className="w-full xl:w-7/12 relative h-[700px]"
          >
             <div className="absolute inset-0 bg-[#212121] rounded-sm shadow-2xl overflow-hidden border border-[#D4AF37]/30 flex flex-col p-8 font-mono text-xs">
                
                {/* Console header */}
                <div className="flex justify-between items-center border-b border-[#333] pb-4 mb-8">
                   <div className="flex gap-2">
                     <span className="text-[#D4AF37]">SYS_MAPPING</span>
                     <span className="text-[#666]">/</span>
                     <span className="text-[#F9F9F8]">DATA_FLOW_PROTOCOL.sch</span>
                   </div>
                   <div className="flex gap-2.5">
                     <div className="w-2 h-2 rounded-sm bg-[#333]"></div>
                     <div className="w-2 h-2 rounded-sm bg-[#555]"></div>
                     <div className="w-2 h-2 rounded-sm bg-[#B87333] shadow-[0_0_10px_rgba(184,115,51,0.8)]"></div>
                   </div>
                </div>

                {/* THE DIAGRAM */}
                <div className="flex-1 relative flex flex-col justify-between items-center z-10 py-6">
                   
                   {/* NODE 1: CLIENT REQUEST */}
                   <div className="w-full border border-[#444] bg-[#1A1A1A] p-4 flex items-center justify-between relative shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 border border-[#B87333]/30 bg-[#2A2A2A] flex justify-center items-center text-[#B87333]">
                           <LayoutGrid className="w-5 h-5" />
                        </div>
                        <div>
                           <div className="text-[#F9F9F8] font-bold tracking-widest uppercase mb-1">Client Action (UI Forms)</div>
                           <div className="text-[#666] text-[10px]">Payload: <span className="text-[#D4AF37]">{`{ workspaceName, adminEmail }`}</span></div>
                        </div>
                      </div>
                      <div className="text-right text-[#555] text-[10px]">INBOUND TCP/IP</div>
                   </div>

                   {/* Data link */}
                   <div className="flex flex-col items-center">
                     <div className="h-10 w-px bg-gradient-to-b from-[#444] to-[#B87333] relative">
                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[#B87333] rotate-45 border border-[#111]"></div>
                     </div>
                   </div>

                   {/* NODE 2: MICROSERVICE / SPRING BOOT */}
                   <div className="w-full border border-[#D4AF37]/50 bg-[#1A1A1A] shadow-[0_0_40px_rgba(212,175,55,0.1)] p-4 flex items-center justify-between relative">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 border border-[#D4AF37] bg-[#2A1A00] flex justify-center items-center text-[#D4AF37]">
                           <Cog className="w-5 h-5 animate-spin-slow" />
                        </div>
                        <div>
                           <div className="text-[#F9F9F8] font-bold tracking-widest uppercase mb-1">EGIS Microservice</div>
                           <div className="text-[#B87333] text-[10px] flex items-center gap-2">
                             <Fingerprint className="w-3 h-3" />
                             TenantEntityCallback Isolation Logic
                           </div>
                        </div>
                      </div>
                      
                      <div className="hidden md:flex flex-col items-end text-[#555] text-[10px] text-right">
                         <div>Java 21 JVM + V-Threads</div>
                         <div className="text-[#666] mt-1 border-t border-[#333] pt-1">`$ filter(workspaceName)`</div>
                      </div>
                   </div>

                   {/* Routing fork lines */}
                   <div className="relative w-full h-12 flex justify-center mt-2">
                      <div className="w-px h-full bg-[#B87333]"></div>
                      <div className="absolute bottom-1/2 w-1/2 border-b border-[#B87333]"></div>
                      <div className="absolute bottom-0 w-1/2 flex justify-between h-1/2">
                         <div className="w-px h-full bg-[#B87333] ml-[-1px]"></div>
                         <div className="w-px h-full bg-[#B87333]"></div>
                      </div>
                   </div>

                   {/* NODE 3: ATLAS */}
                   <div className="w-full border border-[#444] bg-gradient-to-br from-[#1F1F1F] to-[#121212] p-5 shadow-[0_0_30px_rgba(0,0,0,0.8)] relative">
                      
                      <div className="flex justify-between items-center border-b border-[#333] pb-4 mb-4">
                         <div className="flex items-center gap-2">
                            <Database className="w-4 h-4 text-[#F9F9F8]" />
                            <span className="text-[#F9F9F8] font-bold tracking-widest uppercase">MongoDB Atlas (M0+)</span>
                         </div>
                         <div className="text-[#555] text-[10px] tracking-widest">Shard Cluster RS0</div>
                      </div>
                      
                      <div className="flex gap-4">
                         {/* Tenants Coll */}
                         <div className="flex-1 border border-[#333] bg-[#161616] p-3 text-[10px]">
                            <div className="text-[#F9F9F8] mb-2 font-bold flex justify-between">
                              [Collection: tenants] <CheckCircle2 className="w-3 h-3 text-[#D4AF37]" />
                            </div>
                            <div className="text-[#666] mb-1">Global registry of infrastructure.</div>
                            <div className="text-[#B87333]">&gt; INSERT (workspaceName, config)</div>
                         </div>
                         {/* Users Coll */}
                         <div className="flex-1 border border-[#333] bg-[#161616] p-3 text-[10px]">
                            <div className="text-[#F9F9F8] mb-2 font-bold flex justify-between">
                              [Collection: users] <CheckCircle2 className="w-3 h-3 text-[#D4AF37]" />
                            </div>
                            <div className="text-[#666] mb-1">Strict Isolation: Auth bounds</div>
                            <div className="text-[#B87333]">&gt; INSERT (adminEmail, hashed_pwd)<br/>&gt; + Indexed by [tenant_id]</div>
                         </div>
                      </div>
                      
                      {/* Data Guarantee Note */}
                       <div className="mt-4 pt-4 border-t border-[#333] flex justify-between items-center text-[9px] text-[#555]">
                          <span className="tracking-widest uppercase text-[#B87333] flex items-center gap-2">
                             <Network className="w-3 h-3" /> Data Guarantee Logic Validated
                          </span>
                          <span className="bg-[#111] px-2 py-1 border border-[#333] text-[#D4AF37]">
                             ∀x ∈ Users: x.tenantId == CurrentContext.tenantId()
                          </span>
                       </div>

                   </div>

                </div>

             </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
}
