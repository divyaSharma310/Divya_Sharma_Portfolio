"use client";
import { motion } from "framer-motion";
import Link from "next/link";

// GitHub Icon
const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

// LinkedIn Icon
const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

const Navbar = () => {
  const navLinks = [
    { name: "About", href: "/#about" },
    { name: "Projects", href: "/#projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-9999 flex justify-between items-center px-6 md:px-16 py-7 backdrop-blur-md bg-black/40 border-b border-white/5"
    >
      {/* Left Side: Logo */}
      <Link href="/" className="text-2xl font-black tracking-tighter text-white group">
        DS<span className="text-purple-500 group-hover:text-white transition-colors">.</span>
      </Link>
      
      {/* Center: Navigation Links */}
      <div className="hidden md:flex gap-10 items-center">
        {navLinks.map((link) => (
          <Link 
            key={link.name} 
            href={link.href}
            className="relative text-xs uppercase tracking-[0.2em] font-bold text-white/60 hover:text-white transition-colors group"
          >
            {link.name}
            <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        ))}
      </div>

      {/* Right Side: Social Logos */}
      <div className="flex gap-6 items-center text-white/50">
        <a 
          href="https://github.com/divyaSharma310" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-purple-500 hover:scale-110 transition-all duration-300"
          title="GitHub"
        >
          <GithubIcon />
        </a>
        <a 
          href="https://www.linkedin.com/in/divya-sharma-324a72329" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-purple-500 hover:scale-110 transition-all duration-300"
          title="LinkedIn"
        >
          <LinkedinIcon />
        </a>
      </div>
    </motion.nav>
  );
};

export default Navbar;