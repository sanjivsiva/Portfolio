
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500 tracking-tighter">
          NEBULA.PRISM
        </div>
        
        <div className="text-gray-500 text-xs font-medium uppercase tracking-[0.2em]">
          Designed & Built by Sanjivkumar J &copy; {new Date().getFullYear()}
        </div>
        
        <div className="flex gap-4">
          <a href="https://github.com/sanjivsiva" className="w-8 h-8 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-white transition-all"><i className="fa-brands fa-github"></i></a>
          <a href="https://www.linkedin.com/in/sanjivkumar-j-b7aa7733a" className="w-8 h-8 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-white transition-all"><i className="fa-brands fa-linkedin-in"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
