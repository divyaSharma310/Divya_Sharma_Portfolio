"use client";
import { motion } from "framer-motion";
import { MapPin, GraduationCap, Award, Sparkles } from "lucide-react";

const skills = [
  "HTML", "CSS", "JavaScript", "React", "Node.js", 
  "Express.js", "SQL", "Python", "C++", "DSA", 
  "Problem Solving"
];

const About = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Educational & Personal Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8 italic underline decoration-purple-500 underline-offset-8 text-white">
            About Me
          </h2>
          
          <div className="space-y-6 text-gray-400 text-lg leading-relaxed font-light">
            <p>
              I am a passionate <span className="text-white font-medium">AI & Full Stack Developer</span> based in 
              <span className="text-white font-medium inline-flex items-center gap-2 ml-1">
                <MapPin size={18} className="text-purple-500" /> Hisar, Haryana.
              </span>
            </p>

            {/* Education Box */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-3 shadow-inner">
              <div className="flex items-start gap-4">
                <GraduationCap className="text-purple-500 mt-1 shrink-0" size={24} />
                <div>
                  <p className="text-white font-semibold leading-tight text-sm md:text-base">B.Tech in Computer Science & Engineering</p>
                  <p className="text-sm">Om Sterling Global University (OSGU)</p>
                  <p className="text-[10px] text-gray-500 tracking-wider uppercase">Batch: 2022 - 2026</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 border-t border-white/5 pt-3">
                <Award className="text-purple-500 shrink-0" size={24} />
                <div>
                  <p className="text-white font-semibold text-sm">Specialization: Artificial Intelligence</p>
                </div>
              </div>
            </div>


            <div className="space-y-4 border-l-2 border-purple-500/30 pl-6 py-2">
              <p className="text-white/90 font-medium">
                My expertise spans across building <span className="text-purple-400">intelligent multimodal assistants</span> and <span className="text-purple-400">scalable web architectures</span>.
              </p>
              <p className="text-gray-400 italic">
                "I enjoy tackling complex algorithmic challenges and turning them into efficient, user-centric solutions."
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Technical Skills Grid */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/5 p-8 md:p-10 rounded-4xl border border-white/10 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-500/10 blur-3xl rounded-full" />
          
          <h3 className="text-sm font-bold mb-8 text-purple-400 tracking-widest uppercase flex items-center gap-2">
            <Sparkles size={16} /> Technical Stack
          </h3>
          
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ 
                  delay: index * 0.1, 
                  type: "spring", 
                  stiffness: 260, 
                  damping: 20 
                }}
                whileHover={{ 
                  scale: 1.1, 
                  backgroundColor: "#a855f7", 
                  color: "#fff",
                  boxShadow: "0px 0px 20px rgba(168, 85, 247, 0.3)" 
                }}
                className="px-5 py-2 bg-background border border-white/10 rounded-full text-sm text-gray-300 cursor-default transition-all duration-300"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;