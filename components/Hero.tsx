
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-4xl text-center">
        <div className="reveal inline-block px-4 py-1 rounded-full glass text-xs font-semibold tracking-widest text-purple-400 mb-6 border border-purple-500/20">
          ENGINEERING PORTFOLIO 2023-2027
        </div>
        
        <h1 className="reveal text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 tracking-tight leading-tight">
          Sanjivkumar <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500">J</span>
        </h1>
        
        <p className="reveal text-lg md:text-xl text-gray-400 font-medium mb-10 max-w-2xl mx-auto leading-relaxed">
          Engineering Student | Aspiring Software & Data Engineer
          <span className="block mt-2 text-sm text-gray-500 font-normal italic">
            "Transforming complex analytical problems into elegant digital solutions."
          </span>
        </p>
        
        <div className="reveal flex flex-col md:flex-row items-center justify-center gap-6">
          <a href="#projects" className="relative group px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-white overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]">
            <span className="relative z-10 flex items-center gap-2">
              View My Projects <i className="fa-solid fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
            </span>
          </a>
          
          <a href="#" className="glass px-8 py-4 rounded-xl font-bold text-gray-300 transition-all hover:bg-white/10 border border-white/10 hover:border-white/20">
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
