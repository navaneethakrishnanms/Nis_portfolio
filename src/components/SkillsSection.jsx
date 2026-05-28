import { useRef, useEffect, useState } from 'react';
import { skills } from '../data/portfolioData';

const SkillBar = ({ name, level, delay = 0 }) => {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => setWidth(level), delay);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level, delay]);

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="text-slate-300 text-sm font-medium group-hover:text-cyber-cyan transition-colors">{name}</span>
        <span className="font-mono text-cyber-cyan text-xs">{level}%</span>
      </div>
      <div className="skill-bar-track">
        <div className="skill-bar-fill" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
};

const DomainCard = ({ domain }) => (
  <div className="cyber-card rounded-2xl p-5 group text-center hover-target">
    <div className={`w-14 h-14 mx-auto mb-3 rounded-xl bg-gradient-to-br ${domain.color} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
      {domain.icon}
    </div>
    <h3 className="text-white font-semibold text-sm group-hover:text-cyber-cyan transition-colors">{domain.name}</h3>
  </div>
);

const ToolBadge = ({ tool }) => (
  <div className="cyber-card rounded-xl px-4 py-3 flex items-center gap-3 group hover-target">
    <span className="text-xl">{tool.icon}</span>
    <span className="text-slate-300 text-sm font-mono group-hover:text-cyber-cyan transition-colors">{tool.name}</span>
  </div>
);

const SkillsSection = () => {
  const sectionRef = useRef(null);
  const [activeTab, setActiveTab] = useState('technical');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.section-fade').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const tabs = [
    { id: 'technical', label: 'Technical Skills' },
    { id: 'domains', label: 'Domains' },
    { id: 'tools', label: 'Tools & Stack' },
  ];

  return (
    <section id="skills" ref={sectionRef} className="relative py-28 px-6 overflow-hidden" style={{ background: 'linear-gradient(to bottom, #0f172a, #020617)' }}>
      <div className="absolute inset-0 cyber-grid-bg opacity-20" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-blue/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 section-fade">
          <p className="section-tag mb-3">What I bring to the table</p>
          <h2 className="section-title">
            <span className="text-white">My </span>
            <span className="gradient-text">Skills</span>
          </h2>
          <div className="mt-4 mx-auto w-24 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-blue rounded-full" />
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 section-fade">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2.5 font-mono text-sm tracking-wider rounded-lg transition-all duration-300 cursor-none ${
                activeTab === tab.id
                  ? 'bg-cyber-cyan text-dark-navy font-bold shadow-cyan-glow'
                  : 'border border-cyber-cyan/20 text-slate-400 hover:border-cyber-cyan/50 hover:text-cyber-cyan'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="section-fade">
          {activeTab === 'technical' && (
            <div className="grid md:grid-cols-2 gap-6">
              {skills.technical.map((skill, i) => (
                <div key={skill.name} className="cyber-card rounded-xl p-5">
                  <SkillBar name={skill.name} level={skill.level} delay={i * 100} />
                  <div className="mt-2 text-right">
                    <span className="text-xs font-mono text-slate-600 bg-dark-navy/50 px-2 py-0.5 rounded">{skill.category}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'domains' && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {skills.domains.map((domain, i) => (
                <DomainCard key={i} domain={domain} />
              ))}
            </div>
          )}

          {activeTab === 'tools' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {skills.tools.map((tool, i) => (
                <ToolBadge key={i} tool={tool} />
              ))}
            </div>
          )}
        </div>

        {/* Proficiency Legend */}
        {activeTab === 'technical' && (
          <div className="mt-10 flex flex-wrap justify-center gap-6 section-fade">
            {[
              { label: 'Beginner', range: '< 60%', color: 'bg-slate-600' },
              { label: 'Intermediate', range: '60-79%', color: 'bg-blue-500' },
              { label: 'Advanced', range: '80-89%', color: 'bg-cyan-500' },
              { label: 'Expert', range: '≥ 90%', color: 'bg-cyber-cyan' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${item.color}`} />
                <span className="text-slate-400 text-xs font-mono">{item.label} ({item.range})</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SkillsSection;
