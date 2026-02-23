
import React from 'react';

const ProjectCard = ({ title, role, description, stack, features, github, duration }: any) => (
  <div className="reveal perspective-card glass p-8 rounded-[2rem] border border-white/10 group flex flex-col h-full">
    <div className="flex justify-between items-start mb-6">
      <div className="p-4 bg-white/5 rounded-2xl">
        <i className={`fa-solid ${title.includes('Rover') ? 'fa-robot' : 'fa-wallet'} text-3xl text-purple-400`}></i>
      </div>
      <span className="text-xs font-bold text-gray-500 uppercase tracking-tighter bg-white/5 px-3 py-1 rounded-full">
        {duration}
      </span>
    </div>
    
    <h3 className="text-2xl font-bold mb-2 group-hover:text-purple-400 transition-colors">{title}</h3>
    <p className="text-purple-400 text-sm font-bold mb-4 uppercase tracking-widest">{role}</p>
    
    <p className="text-gray-400 text-sm leading-relaxed mb-6">
      {description}
    </p>
    
    <div className="mb-6 flex-grow">
      <h4 className="text-xs font-bold text-gray-500 uppercase mb-3">Key Highlights</h4>
      <ul className="space-y-2">
        {features.map((f: string, i: number) => (
          <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-pink-500 mt-1.5 shrink-0"></span>
            {f}
          </li>
        ))}
      </ul>
    </div>
    
    <div className="flex flex-wrap gap-2 mb-8">
      {stack.map((s: string) => (
        <span key={s} className="text-[10px] px-2 py-1 rounded bg-white/5 text-gray-400 font-bold border border-white/5 uppercase">
          {s}
        </span>
      ))}
    </div>
    
    {github && (
      <a href={github} target="_blank" className="mt-auto w-full py-4 glass border border-white/10 rounded-xl flex items-center justify-center gap-2 font-bold hover:bg-white/10 transition-all">
        <i className="fa-brands fa-github"></i> Source Repository
      </a>
    )}
  </div>
);

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <h2 className="underline-draw text-4xl font-bold inline-block">Featured Work</h2>
          <p className="text-gray-500 max-w-md mt-4 md:mt-0 text-sm">
            Bridging hardware and software through innovative engineering projects focused on real-world utility.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-10">
          <ProjectCard 
            title="Arduino Rover: Mine Safety"
            role="Front-End Developer"
            duration="Mar 2025 – Jun 2025"
            description="A real-time safety monitoring system designed to detect methane and smoke in underground mining environments using an Arduino-based rover."
            stack={['Arduino', 'Sensors', 'Wireless Comm', 'UI Design']}
            features={[
              'Real-time gas and smoke sensing',
              'Wireless data transmission',
              'Remote monitoring interface',
              'Early alert generation'
            ]}
          />
          
          <ProjectCard 
            title="Digital Wallet System"
            role="Lead Developer"
            duration="Academic Project"
            github="https://github.com/sanjivsiva/digital-wallet-system"
            description="A secure digital wallet application developed to manage user authentication, balance handling and financial transactions with an emphasis on data integrity."
            stack={['Java', 'DBMS', 'OOP', 'SQL']}
            features={[
              'Secure user authentication',
              'Balance management logic',
              'Transaction processing',
              'Security validation mechanisms'
            ]}
          />
        </div>
      </div>
    </section>
  );
};

export default Projects;
