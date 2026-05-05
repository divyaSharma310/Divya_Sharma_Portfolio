import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import CustomCursor from "../components/CustomCursor";

export default function Home() {
  return (
    <main className="relative bg-background min-h-screen overflow-x-hidden text-white">
      <CustomCursor />
      <Navbar />
      
      {/* Sections */}
      <div id="hero"><Hero /></div>
      <div id="about"><About /></div>
      <div id="projects"><Projects /></div>
      
      {/* Footer */}
      <footer className="py-10 text-center text-gray-600 border-t border-gray-900/50">
        <p className="text-sm tracking-widest uppercase italic">
          © 2026 Divya Sharma • AI & Full Stack Developer
        </p>
      </footer>
    </main>
  );
}