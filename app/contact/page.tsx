"use client";
import { motion } from "framer-motion";
import Navbar from "../../components/Navbar";
import { Mail, Phone, Code, ExternalLink } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="bg-background min-h-screen text-white">
      <Navbar />
      
      <section className="pt-40 pb-20 px-6 max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-6 italic bg-clip-text text-transparent bg-linear-to-b from-white to-gray-500">
            Let's Talk
          </h1>
          <p className="text-gray-400 text-lg">Available for new projects and collaborations.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left: Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <ContactCard 
              icon={<Mail className="text-purple-500" />} 
              label="Email Me" 
              value="divyasharma5205@gmail.com" 
              href="mailto:divyasharma5205@gmail.com"
            />
            <ContactCard 
              icon={<Phone className="text-emerald-500" />} 
              label="Call / WhatsApp" 
              value="+91 9306821409" 
              href="tel:+919306821409"
            />
            <ContactCard 
              icon={<Code className="text-orange-500" />} 
              label="LeetCode Profile" 
              value="divya_sharma422" 
              href="https://leetcode.com/u/divya_sharma422/"
            />
          </motion.div>

          {/* Right: Social Presence */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/5 border border-white/10 p-10 rounded-4xl flex flex-col justify-center text-center shadow-2xl"
          >
            <h3 className="text-2xl font-bold mb-4">LinkedIn</h3>
            <p className="text-gray-400 mb-8">Let's connect professionally and share ideas.</p>
            <a 
              href="https://www.linkedin.com/in/divya-sharma-324a72329" 
              target="_blank"
              className="py-4 bg-white text-black font-bold rounded-full hover:bg-purple-600 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              Visit Profile <ExternalLink size={18} />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

// Reusable component Contact Cards
function ContactCard({ icon, label, value, href }: any) {
  return (
    <a href={href} target="_blank" className="block group">
      <div className="bg-white/5 border border-white/10 p-6 rounded-3xl group-hover:border-purple-500/50 transition-all flex items-center gap-6">
        <div className="p-4 bg-white/5 rounded-2xl group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">{label}</p>
          <p className="text-lg font-medium">{value}</p>
        </div>
      </div>
    </a>
  );
}