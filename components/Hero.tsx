"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 md:px-20 overflow-hidden bg-background">
      {/* Background Animated Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-purple-600/10 rounded-full blur-[120px] -z-10" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-7xl">
        

        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left order-2 lg:order-1"
        >
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-purple-500 font-bold tracking-[0.3em] uppercase text-xs mb-4"
          >
            Available for Work
          </motion.p>
          
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-6 italic text-white">
            AI & Full Stack <br /> 
            <span className="text-white/30 italic font-light">Developer</span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-xl mb-10 leading-relaxed font-light italic">
            Hi, I'm <span className="text-white font-medium">Divya Sharma</span>. I architect intelligent web solutions using LLMs, Computer Vision, and modern Full-Stack technologies.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
            <Link 
              href="/#projects" 
              className="px-10 py-4 bg-white text-black font-bold rounded-full hover:bg-purple-600 hover:text-white transition-all duration-300 text-center shadow-xl shadow-white/5"
            >
              Explore Works
            </Link>
            <Link 
              href="/contact" 
              className="px-10 py-4 border border-white/10 rounded-full font-bold hover:bg-white/5 transition-all text-center text-white"
            >
              Contact Me
            </Link>
          </div>
        </motion.div>

      
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex justify-center lg:justify-end order-1 lg:order-2"
        >
          <div className="relative w-64 h-64 md:w-96 md:h-96">
            {/* Outer Animated Ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-2 border-dashed border-purple-500/30 rounded-full"
            />
            
            {/* Image Container*/}
            <div className="absolute inset-4 rounded-full overflow-hidden border-4 border-white/5 shadow-2xl bg-gray-900">
              <img 
                src="/dibu .jpeg" 
                alt="Divya Sharma"
                className="w-full h-full object-cover transition-all duration-700 scale-110" 
              />
            </div>
            
            {/* Floating Interaction Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-2 -right-2 bg-gray-900/80 border border-white/10 px-6 py-2 rounded-2xl shadow-xl backdrop-blur-md"
            >
              <p className="text-[10px] font-bold text-white tracking-widest uppercase">
                Coding with ☕ & AI
              </p>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;