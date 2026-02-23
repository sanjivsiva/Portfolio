
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="underline-draw text-4xl font-bold mb-12 inline-block">My Story</h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="reveal glass p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl group-hover:bg-purple-500/20 transition-all"></div>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              I am an engineering student with a deep-seated passion for the intersection of data and decision-making. My journey began with a fascination for analytical problem solving, which led me to specialize in Computer Science and Engineering at M. Kumarasamy College of Engineering.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              With a solid foundation in Python and Java, combined with an eager interest in DBMS and machine learning, I have spent my academic years building systems that range from real-time monitoring rovers to secure digital financial tools. I believe that data is the ultimate driver of innovation, and I am driven to apply my software engineering skills to solve real-world complexities.
            </p>
          </div>
          
          <div className="reveal grid grid-cols-2 gap-4">
            <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-bold text-purple-400 mb-1">7.2</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Current CGPA</span>
            </div>
            <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-bold text-pink-500 mb-1">2027</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Graduation</span>
            </div>
            <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-bold text-blue-500 mb-1">5+</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Key Technologies</span>
            </div>
            <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-bold text-green-500 mb-1">2</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Core Projects</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
