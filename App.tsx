
import React, { useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal, .underline-draw');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-purple-500/30">
      {/* Dynamic Background */}
      <div className="blob top-[-10%] left-[-10%] opacity-40"></div>
      <div className="blob bottom-[10%] right-[-10%] bg-pink-500/20 opacity-30" style={{ animationDelay: '-5s' }}></div>
      <div className="blob top-[40%] right-[20%] bg-blue-500/10 opacity-20" style={{ animationDelay: '-10s' }}></div>

      <nav className="fixed top-0 left-0 w-full z-50 glass px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500 tracking-tighter">
            NEBULA.PRISM
          </div>
          <div className="hidden md:flex space-x-8 font-medium text-sm tracking-wide">
            <a href="#about" className="hover:text-purple-400 transition-colors">ABOUT</a>
            <a href="#skills" className="hover:text-purple-400 transition-colors">SKILLS</a>
            <a href="#projects" className="hover:text-purple-400 transition-colors">PROJECTS</a>
            <a href="#education" className="hover:text-purple-400 transition-colors">ACADEMICS</a>
            <a href="#contact" className="hover:text-purple-400 transition-colors">CONTACT</a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
