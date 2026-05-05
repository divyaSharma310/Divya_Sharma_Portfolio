"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/constants/projectData";
import { Cpu, MessageSquare, ShoppingCart } from "lucide-react";


const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 max-w-350 mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-linear-to-r from-white via-gray-400 to-white bg-clip-text text-transparent italic">
          Featured Works
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg italic grow">
          Click on any project to see detailed case studies and technical breakdown.
        </p>
      </motion.div>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <Link href={`/projects/${project.slug}`} key={project.slug}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-background border border-gray-800 rounded-3xl overflow-hidden hover:border-purple-500/50 transition-all duration-500 shadow-2xl flex flex-col h-full cursor-pointer"
            >
              {/* Image Section */}
              <div className="relative h-52 w-full bg-gray-900 overflow-hidden">
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition duration-700"
                  onError={(e) => (e.currentTarget.src = "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800")}
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="px-6 py-2 bg-white text-black rounded-full font-bold text-sm shadow-xl">
                    View Details
                  </span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 flex flex-col grow">
                <div className="flex items-center gap-3 mb-3">
                  {project.slug === "echo-vision" && <Cpu className="text-purple-500" size={20} />}
                  {project.slug === "documind-ai" && <MessageSquare className="text-blue-500" size={20} />}
                  {project.slug === "ai-ecommerce" && <ShoppingCart className="text-emerald-500" size={20} />}
                  <h3 className="text-xl font-bold group-hover:text-white transition">
                    {project.title}
                  </h3>
                </div>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-6 grow line-clamp-2 italic">
                  "{project.description}"
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.slice(0, 3).map((t) => (
                    <span key={t} className="text-[9px] font-bold uppercase tracking-widest px-3 py-1 bg-gray-900 border border-gray-800 rounded-full text-gray-500">
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="text-[9px] text-gray-600 font-bold uppercase py-1">
                      +{project.tech.length - 3} More
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Projects;