import { useRef, useEffect } from 'react';
import { personalInfo, education, achievements } from '../data/portfolioData';
import { FiGithub, FiLinkedin, FiMapPin, FiCpu } from 'react-icons/fi';

const StatCard = ({ value, label }) => (
  <div className="cyber-card rounded-xl p-4 text-center group">
    <div className="font-orbitron font-black text-3xl gradient-text mb-1 group-hover:glow-text transition-all">{value}</div>
    <div className="text-slate-400 text-xs font-mono tracking-wider">{label}</div>
  </div>
);

const AboutSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const fadeEls = sectionRef.current?.querySelectorAll('.section-fade');
    fadeEls?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-28 px-6 overflow-hidden" style={{ background: 'linear-gradient(to bottom, #020617, #0f172a)' }}>
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-cyan/30 to-transparent" />
      <div className="absolute inset-0 cyber-grid-bg opacity-30" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 section-fade">
          <p className="section-tag mb-3">Get to know me</p>
          <h2 className="section-title">
            <span className="text-white">About </span>
            <span className="gradient-text">Me</span>
          </h2>
          <div className="mt-4 mx-auto w-24 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-blue rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Avatar + Stats */}
          <div className="section-fade">
            {/* Avatar */}
            <div className="relative mx-auto w-64 h-64 mb-8 float-anim">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-cyber-cyan/30 animate-spin" style={{ animationDuration: '20s' }} />
              <div className="absolute inset-2 rounded-full border border-cyber-blue/20 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />

              {/* Avatar container */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-dark-slate to-dark-navy border-2 border-cyber-cyan/40 flex items-center justify-center overflow-hidden">
                <div className="text-8xl font-orbitron font-black gradient-text">N</div>
              </div>

              {/* Corner decorators */}
              {[0, 90, 180, 270].map(deg => (
                <div
                  key={deg}
                  className="absolute w-4 h-4"
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: `rotate(${deg}deg) translate(120px) rotate(-${deg}deg) translate(-50%, -50%)`
                  }}
                >
                  <div className="w-2 h-2 bg-cyber-cyan rounded-full shadow-neon-glow animate-pulse" />
                </div>
              ))}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <StatCard value="2+" label="Projects Built" />
              <StatCard value="1+" label="Years Learning" />
              <StatCard value="8+" label="Tech Skills" />
              <StatCard value="1" label="Publication" />
            </div>

            {/* Social links */}
            <div className="mt-6 flex gap-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 cyber-card rounded-xl text-slate-400 hover:text-cyber-cyan transition-colors cursor-none border border-cyber-cyan/10 hover:border-cyber-cyan/30"
              >
                <FiGithub size={18} />
                <span className="font-mono text-sm">GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 cyber-card rounded-xl text-slate-400 hover:text-cyber-cyan transition-colors cursor-none border border-cyber-cyan/10 hover:border-cyber-cyan/30"
              >
                <FiLinkedin size={18} />
                <span className="font-mono text-sm">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right: Bio + Education */}
          <div className="space-y-8 section-fade">
            {/* Bio */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <FiCpu className="text-cyber-cyan" size={20} />
                <span className="font-mono text-cyber-cyan text-sm tracking-widest">ABOUT_ME.txt</span>
              </div>
              <div className="cyber-card rounded-xl p-6">
                <p className="text-slate-300 leading-relaxed mb-4">{personalInfo.bio}</p>
                <p className="text-slate-400 leading-relaxed text-sm">{personalInfo.bio2}</p>
                <div className="mt-4 pt-4 border-t border-cyber-cyan/10 flex items-center gap-2 text-slate-500 text-sm">
                  <FiMapPin size={14} className="text-cyber-cyan" />
                  <span>{personalInfo.location}</span>
                </div>
              </div>
            </div>

            {/* Education Timeline */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-cyber-cyan text-lg">🎓</span>
                <span className="font-mono text-cyber-cyan text-sm tracking-widest">EDUCATION</span>
              </div>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <div key={i} className="relative pl-8">
                    {i < education.length - 1 && (
                      <div className="timeline-line" />
                    )}
                    <div className="timeline-dot absolute left-0 top-1" />
                    <div className="cyber-card rounded-xl p-4">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <h3 className="font-orbitron font-bold text-white text-sm">{edu.degree}</h3>
                        {edu.duration && (
                          <span className="font-mono text-cyber-cyan text-xs bg-cyber-cyan/10 px-2 py-1 rounded whitespace-nowrap">{edu.duration}</span>
                        )}
                      </div>
                      <p className="text-cyber-blue text-sm font-medium mb-1">{edu.institution}</p>
                      <p className="text-slate-400 text-xs mb-2">{edu.grade}</p>
                      <div className="flex flex-wrap gap-2">
                        {edu.highlights.map((h, j) => (
                          <span key={j} className="text-xs font-mono bg-cyber-cyan/10 text-cyber-cyan px-2 py-0.5 rounded">
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-cyber-cyan text-lg">⚡</span>
                <span className="font-mono text-cyber-cyan text-sm tracking-widest">ACHIEVEMENTS</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {achievements.map((a, i) => (
                  <div key={i} className="cyber-card rounded-xl p-3 flex items-start gap-3">
                    <span className="text-2xl">{a.icon}</span>
                    <div>
                      <div className="text-white text-xs font-semibold mb-0.5">{a.title}</div>
                      <div className="text-slate-400 text-xs leading-tight">{a.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
