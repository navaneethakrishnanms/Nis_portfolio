import { useRef, useEffect, useState } from 'react';
import { projects } from '../data/portfolioData';
import { FiGithub, FiExternalLink, FiCode } from 'react-icons/fi';

const categoryColors = {
  IoT: 'from-cyan-500 to-blue-600',
  'AI/ML': 'from-purple-500 to-cyan-500',
  VLSI: 'from-blue-500 to-indigo-600',
  Robotics: 'from-yellow-400 to-orange-500',
  Embedded: 'from-cyan-400 to-blue-500',
};

const categoryBg = {
  IoT: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  'AI/ML': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  VLSI: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Robotics: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  Embedded: 'bg-cyan-400/10 text-cyan-300 border-cyan-400/20',
};

const ProjectCard = ({ project, index }) => {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            if (ref.current) ref.current.classList.add('visible');
          }, index * 100);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className="cyber-card rounded-2xl overflow-hidden section-fade group hover-target"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Card Header */}
      <div className={`relative h-40 bg-gradient-to-br ${project.color} flex items-center justify-center overflow-hidden`}>
        {/* Grid overlay */}
        <div className="absolute inset-0 cyber-grid-bg opacity-30" />
        {/* Glow on hover */}
        <div className={`absolute inset-0 bg-black/30 transition-opacity duration-300 ${hovered ? 'opacity-0' : 'opacity-20'}`} />

        {/* Icon */}
        <div className="relative z-10 text-6xl transform group-hover:scale-110 transition-transform duration-500">
          {project.icon}
        </div>

        {/* Category badge */}
        <div className="absolute top-4 right-4">
          <span className={`text-xs font-mono px-3 py-1 rounded-full border ${categoryBg[project.category]} bg-dark-navy/60 backdrop-blur-sm`}>
            {project.category}
          </span>
        </div>

        {/* Number */}
        <div className="absolute bottom-4 left-4 font-orbitron font-black text-white/10 text-5xl select-none">
          {String(index + 1).padStart(2, '0')}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6">
        <h3 className="font-orbitron font-bold text-white text-base mb-1 group-hover:text-cyber-cyan transition-colors">
          {project.title}
        </h3>
        <p className="text-xs font-mono text-cyber-cyan/70 mb-3">{project.subtitle}</p>
        <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">{project.description}</p>

        {/* Highlights */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.highlights.map((h, i) => (
            <span key={i} className="text-xs font-mono bg-cyber-cyan/5 border border-cyber-cyan/15 text-slate-300 px-2 py-0.5 rounded">
              ✓ {h}
            </span>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((t, i) => (
            <span key={i} className="text-xs font-mono bg-dark-navy text-cyber-blue px-2 py-0.5 rounded border border-cyber-blue/20">
              {t}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-cyber-cyan/20 to-transparent mb-4" />

        {/* Links */}
        <div className="flex items-center gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-400 hover:text-cyber-cyan transition-colors text-sm font-mono cursor-none group/link"
          >
            <FiGithub size={16} />
            <span>Code</span>
            <FiExternalLink size={12} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-400 hover:text-cyber-cyan transition-colors text-sm font-mono cursor-none"
            >
              <FiExternalLink size={16} />
              <span>Demo</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="relative py-28 px-6 overflow-hidden" style={{ background: 'linear-gradient(to bottom, #020617, #0f172a)' }}>
      <div className="absolute inset-0 cyber-grid-bg opacity-20" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-cyan/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-tag mb-3">What I've built</p>
          <h2 className="section-title">
            <span className="text-white">Featured </span>
            <span className="gradient-text">Projects</span>
          </h2>
          <div className="mt-4 mx-auto w-24 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-blue rounded-full" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 font-mono text-sm rounded-lg transition-all duration-300 cursor-none ${
                filter === cat
                  ? 'bg-cyber-cyan text-dark-navy font-bold shadow-cyan-glow'
                  : 'border border-cyber-cyan/20 text-slate-400 hover:border-cyber-cyan/50 hover:text-cyber-cyan'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="mt-16 text-center">
          <div className="cyber-card inline-block rounded-2xl p-8 max-w-lg">
            <FiCode className="mx-auto mb-3 text-cyber-cyan" size={32} />
            <h3 className="font-orbitron font-bold text-white text-lg mb-2">More on GitHub</h3>
            <p className="text-slate-400 text-sm mb-5">Explore all my projects, experiments, and open-source contributions.</p>
            <a
              href="https://github.com/nishanthperiyasamy"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cyber inline-flex items-center gap-2 cursor-none"
            >
              <FiGithub size={16} />
              View All Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
