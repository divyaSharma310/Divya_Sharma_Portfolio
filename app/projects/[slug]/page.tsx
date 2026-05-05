"use client";
import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import { projects, Project } from "@/constants/projectData";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Cpu, Layers, Zap, Eye, Mic, ShoppingCart, Database } from "lucide-react";

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

export default function ProjectDetail() {
  const params = useParams();
  const router = useRouter();
  const project = projects.find((p: Project) => p.slug === params.slug);

  if (!project) return <div className="text-white text-center pt-40 font-mono">Project Not Found</div>;

  return (
    <main className="bg-background min-h-screen text-white pb-20">
      <Navbar />
      <div className="pt-32 px-6 md:px-20 max-w-6xl mx-auto font-sans">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-500 hover:text-white mb-10 transition-colors group">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Works
        </button>

        <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} 
                   className="text-4xl md:text-7xl font-bold mb-8 italic bg-linear-to-b from-white to-gray-500 bg-clip-text text-transparent leading-tight">
          {project.title}
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                       className="rounded-4xl overflow-hidden border border-white/10 bg-gray-900 shadow-2xl h-fit">
            <img src={project.img} className="w-full h-full object-cover" alt={project.title} 
                 onError={(e) => (e.currentTarget.src = "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800")}/>
          </motion.div>
          
          <div className="space-y-10">
            <div>
              <div className="flex items-center gap-2 mb-4 text-purple-500">
                <Layers size={20} />
                <h3 className="font-bold uppercase tracking-widest text-xs">Description</h3>
              </div>
              <p className="text-gray-300 leading-relaxed text-lg font-light italic">"{project.fullDescription}"</p>
            </div>

            {/* Architecture Box: Dynamic based on Project Slug */}
            {project.slug === "echo-vision" && (
              <div className="p-6 bg-purple-500/5 rounded-3xl border border-purple-500/10 space-y-4">
                <div className="flex items-center gap-2 text-purple-400">
                   <Zap size={18} /><span className="text-sm font-bold uppercase tracking-tighter">AI Edge Architecture</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs">
                   <div><p className="text-gray-500 mb-1 flex items-center gap-1"><Eye size={12}/> Vision</p><p className="text-white">TensorFlow.js</p></div>
                   <div><p className="text-gray-500 mb-1 flex items-center gap-1"><Mic size={12}/> Voice</p><p className="text-white">Web Speech API</p></div>
                   <div><p className="text-gray-500 mb-1">Processing</p><p className="text-white">On-Device Edge</p></div>
                   <div><p className="text-gray-500 mb-1">UX</p><p className="text-white">Framer Motion</p></div>
                </div>
              </div>
            )}

            {project.slug === "documind-ai" && (
              <div className="p-6 bg-blue-500/5 rounded-3xl border border-blue-500/10 space-y-4">
                <div className="flex items-center gap-2 text-blue-400">
                   <Cpu size={18} /><span className="text-sm font-bold uppercase tracking-tighter">RAG Architecture</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs">
                   <div><p className="text-gray-500 mb-1">Model</p><p className="text-white">Groq (Llama 3.3)</p></div>
                   <div><p className="text-gray-500 mb-1">Backend</p><p className="text-white">FastAPI (Python)</p></div>
                   <div><p className="text-gray-500 mb-1">Vector DB</p><p className="text-white">FAISS</p></div>
                   <div><p className="text-gray-500 mb-1">Pipeline</p><p className="text-white">LangChain</p></div>
                </div>
              </div>
            )}

            {project.slug === "ai-ecommerce" && (
              <div className="p-6 bg-emerald-500/5 rounded-3xl border border-emerald-500/10 space-y-4">
                <div className="flex items-center gap-2 text-emerald-400">
                   <ShoppingCart size={18} /><span className="text-sm font-bold uppercase tracking-tighter">E-commerce Engine</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs">
                   <div><p className="text-gray-500 mb-1 flex items-center gap-1"><Database size={12}/> Database</p><p className="text-white">PostgreSQL</p></div>
                   <div><p className="text-gray-500 mb-1">Search AI</p><p className="text-white">NLP Query Parsing</p></div>
                   <div><p className="text-gray-500 mb-1">Backend</p><p className="text-white">Node.js + Express</p></div>
                   <div><p className="text-gray-500 mb-1">State</p><p className="text-white">Redux / Context API</p></div>
                </div>
              </div>
            )}

            <div>
              <h3 className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mb-4">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t: string) => (
                  <span key={t} className="px-4 py-1.5 bg-white/5 rounded-full border border-white/10 text-[11px] font-medium text-gray-300 italic">{t}</span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <a href={project.live} target="_blank" className="flex-1 bg-white text-black py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-purple-600 hover:text-white transition-all duration-300">
                Launch Application <ExternalLink size={18}/>
              </a>
              <a href={project.github} target="_blank" className="px-8 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-gray-900 transition-colors shadow-xl">
                <GithubIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}