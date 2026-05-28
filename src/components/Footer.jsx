import { personalInfo } from '../data/portfolioData';
import { FiGithub, FiLinkedin, FiMail, FiHeart, FiCpu } from 'react-icons/fi';

const Footer = () => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-cyber-cyan/10 bg-dark-navy">
      {/* Top glow line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-cyan/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <button onClick={scrollToTop} className="group flex items-center gap-3 mb-4 cursor-none">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-cyber-cyan/20 rounded-lg rotate-45 group-hover:rotate-90 transition-transform duration-500" />
                <div className="absolute inset-0 flex items-center justify-center font-orbitron font-black text-cyber-cyan text-lg">N</div>
              </div>
              <span className="font-orbitron font-bold text-white text-sm tracking-widest">
                NISHANTH<span className="text-cyber-cyan">.</span>
              </span>
            </button>
            <p className="text-slate-500 text-xs leading-relaxed font-mono">
              Electronics & Computer Engineering student building intelligent hardware-software systems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-orbitron font-bold text-white text-xs tracking-widest mb-4 flex items-center gap-2">
              <FiCpu size={14} className="text-cyber-cyan" />
              NAVIGATION
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {['Home', 'About', 'Skills', 'Projects', 'Resume', 'Contact'].map(link => (
                <button
                  key={link}
                  onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-slate-500 hover:text-cyber-cyan text-xs font-mono text-left transition-colors cursor-none"
                >
                  <span className="text-cyber-cyan mr-1">{'>'}</span>{link}
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-orbitron font-bold text-white text-xs tracking-widest mb-4">CONNECT</h3>
            <div className="flex flex-col gap-3">
              {[
                { icon: <FiGithub size={16} />, label: 'github.com/nishanthperiyasamy', href: personalInfo.github },
                { icon: <FiLinkedin size={16} />, label: 'linkedin.com/in/nishanth', href: personalInfo.linkedin },
                { icon: <FiMail size={16} />, label: personalInfo.email, href: `mailto:${personalInfo.email}` },
              ].map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-500 hover:text-cyber-cyan transition-colors cursor-none text-xs font-mono"
                >
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-cyber-cyan/20 to-transparent mb-6" />

        {/* Bottom */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-slate-600 text-xs font-mono">
            © {year} <span className="text-cyber-cyan">{personalInfo.name}</span>. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs font-mono flex items-center gap-1">
            Built with <FiHeart size={12} className="text-cyber-cyan mx-1" /> using React + Vite + Tailwind
          </p>
          <button
            onClick={scrollToTop}
            className="group w-10 h-10 rounded-lg border border-cyber-cyan/20 flex items-center justify-center text-slate-500 hover:text-cyber-cyan hover:border-cyber-cyan/50 transition-all cursor-none"
            aria-label="Back to top"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:-translate-y-1 transition-transform">
              <path d="M7 12V2M7 2L2 7M7 2L12 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
