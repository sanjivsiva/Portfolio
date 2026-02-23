
import React from 'react';

const Timeline: React.FC = () => {
  return (
    <section id="education" className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20">
          
          {/* Left Column: Internship & Education */}
          <div>
            <h2 className="underline-draw text-3xl font-bold mb-12 inline-block">Experience</h2>
            <div className="space-y-8">
              <div className="reveal glass p-6 rounded-2xl border-l-4 border-purple-500">
                <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">Internship</span>
                <h3 className="text-xl font-bold mt-2">Java Internship</h3>
                <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                  Focused on object-oriented programming, application development, logical debugging, and professional code maintenance practices.
                </p>
              </div>
              
              <h2 className="underline-draw text-3xl font-bold mb-8 mt-12 inline-block">Education</h2>
              <div className="reveal glass p-6 rounded-2xl border-l-4 border-pink-500">
                <span className="text-xs font-bold text-pink-400 uppercase tracking-widest">2023 — 2027</span>
                <h3 className="text-xl font-bold mt-2">B.E – Computer Science and Engineering</h3>
                <p className="text-gray-300 font-medium">M. Kumarasamy College of Engineering</p>
                <div className="mt-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded bg-pink-500/20 text-pink-400 text-xs font-bold">CGPA: 7.2</span>
                  <span className="text-xs text-gray-500">(Up to 5th Sem)</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column: Certifications & Interests */}
          <div>
            <h2 className="underline-draw text-3xl font-bold mb-12 inline-block">Certifications</h2>
            <div className="space-y-6">
              <div className="reveal glass p-6 rounded-2xl flex items-center gap-6 group hover:bg-white/5 transition-all">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-certificate text-blue-400"></i>
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-tight">Industry 4.0 & Industrial IoT</h4>
                  <p className="text-xs text-gray-500 mt-1 uppercase font-bold tracking-tighter">NPTEL | Score: 71%</p>
                </div>
              </div>
              
              <div className="reveal glass p-6 rounded-2xl flex items-center gap-6 group hover:bg-white/5 transition-all">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-shield-halved text-green-400"></i>
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-tight">Responsible & Safe AI Systems</h4>
                  <p className="text-xs text-gray-500 mt-1 uppercase font-bold tracking-tighter">NPTEL | Score: 60%</p>
                </div>
              </div>
            </div>
            
            <h2 className="underline-draw text-3xl font-bold mb-8 mt-12 inline-block">Areas of Interest</h2>
            <div className="flex flex-wrap gap-3">
              {['Software Engineering', 'Data Analysis', 'Full-Stack Development'].map(area => (
                <div key={area} className="reveal px-6 py-4 glass rounded-2xl border border-white/5 text-sm font-bold text-gray-300 hover:border-purple-500/30 transition-all cursor-default">
                  {area}
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Timeline;
