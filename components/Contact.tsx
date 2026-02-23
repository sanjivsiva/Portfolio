
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto glass p-12 md:p-20 rounded-[3rem] text-center relative">
        <div className="absolute top-[-100px] left-[-100px] w-64 h-64 bg-purple-600/20 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-[-100px] right-[-100px] w-64 h-64 bg-pink-600/20 blur-[100px] rounded-full"></div>
        
        <h2 className="reveal text-4xl md:text-5xl font-extrabold mb-8 tracking-tighter">
          Ready to build the <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">future?</span>
        </h2>
        
        <p className="reveal text-gray-400 mb-12 max-w-xl mx-auto text-lg leading-relaxed">
          I'm currently looking for opportunities to contribute to impactful software and data engineering projects. Let's connect and discuss how I can add value.
        </p>
        
        <div className="reveal flex flex-wrap items-center justify-center gap-6">
          <a href="mailto:sanjivkumar02062005@gmail.com" className="px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 transition-all flex items-center gap-3">
            <i className="fa-solid fa-envelope"></i> Email Me
          </a>
          <a href="https://github.com/sanjivsiva" target="_blank" className="px-8 py-4 glass border border-white/20 font-bold rounded-2xl hover:bg-white/10 transition-all flex items-center gap-3">
            <i className="fa-brands fa-github text-xl"></i> GitHub
          </a>
          <a href="https://www.linkedin.com/in/sanjivkumar-j-b7aa7733a" target="_blank" className="px-8 py-4 glass border border-white/20 font-bold rounded-2xl hover:bg-white/10 transition-all flex items-center gap-3">
            <i className="fa-brands fa-linkedin text-xl text-blue-400"></i> LinkedIn
          </a>
        </div>
        
        <div className="reveal mt-12 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-center gap-8 text-gray-500 text-sm">
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-phone text-purple-400"></i>
            +91 9626573627
          </div>
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-location-dot text-pink-400"></i>
            Karur, Tamil Nadu
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
