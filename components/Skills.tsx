
import React from 'react';

const SkillCard = ({ title, skills, color }: { title: string, skills: string[], color: string }) => (
  <div className="reveal glass p-8 rounded-3xl border-t-2 transition-all hover:scale-[1.02]" style={{ borderColor: color }}>
    <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
      <div className="w-2 h-8 rounded-full" style={{ backgroundColor: color }}></div>
      {title}
    </h3>
    <div className="flex flex-wrap gap-3">
      {skills.map((skill) => (
        <span key={skill} className="px-4 py-2 rounded-xl glass border border-white/5 text-sm font-medium hover:border-white/20 hover:bg-white/5 transition-all cursor-default">
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <h2 className="underline-draw text-4xl font-bold mb-16 inline-block">Skill Matrix</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <SkillCard 
            title="Software & Programming" 
            skills={['Java', 'Python', 'C Programming', 'Data Structures', 'DBMS']}
            color="#8b5cf6"
          />
          <SkillCard 
            title="Hardware & Systems" 
            skills={['Circuit Design', 'Arduino Integration', 'Sensor Systems', 'IoT Fundamentals']}
            color="#ec4899"
          />
          <SkillCard 
            title="Strategic Soft Skills" 
            skills={['Adaptability', 'Time Management', 'Leadership', 'Problem Solving']}
            color="#3b82f6"
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;
