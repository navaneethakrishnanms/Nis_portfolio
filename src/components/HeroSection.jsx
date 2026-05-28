import { useEffect, useRef, useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi';
import { TypeAnimation } from 'react-type-animation';

const HeroSection = () => {
  const canvasRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Animated particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const NUM_PARTICLES = 80;

    for (let i = 0; i < NUM_PARTICLES; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.5,
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5,
        alpha: Math.random() * 0.5 + 0.2,
      });
    }

    let animId;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 245, 255, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 245, 255, ${p.alpha})`;
        ctx.fill();

        // Move
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient cyber-grid-bg">
      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      {/* Glow orbs */}
      <div
        className="absolute w-96 h-96 rounded-full opacity-20 pointer-events-none z-0 transition-all duration-200 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #0066ff, transparent)',
          left: mousePos.x - 192 + 'px',
          top: mousePos.y - 192 + 'px',
        }}
      />
      <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full opacity-10 blur-3xl" style={{ background: 'radial-gradient(circle, #00f5ff, transparent)' }} />

      {/* Circuit line decorations */}
      <div className="absolute bottom-1/3 left-0 right-0 h-px circuit-line" style={{ animationDelay: '0s' }} />
      <div className="absolute top-1/3 left-0 right-0 h-px circuit-line" style={{ animationDelay: '2s' }} />

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/5 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="font-mono text-xs text-cyber-cyan tracking-widest">AVAILABLE FOR OPPORTUNITIES</span>
        </div>

        {/* Name */}
        <div className="mb-6">
          <p className="section-tag mb-3">Hello, I'm</p>
          <h1
            className="font-orbitron font-black text-5xl md:text-7xl lg:text-8xl mb-2 glitch-text"
            data-text={personalInfo.name.split(' ')[0]}
          >
            <span className="gradient-text">{personalInfo.name.split(' ')[0]}</span>
          </h1>
          <h1 className="font-orbitron font-black text-5xl md:text-7xl lg:text-8xl text-white/90">
            {personalInfo.name.split(' ')[1]}
          </h1>
        </div>

        {/* Typewriter */}
        <div className="h-12 mb-8 flex items-center justify-center">
          <span className="text-xl md:text-2xl text-slate-400 font-mono mr-2">{'>'}</span>
          <TypeAnimation
            sequence={personalInfo.taglines.flatMap(t => [t, 2000])}
            wrapper="span"
            speed={50}
            deletionSpeed={60}
            repeat={Infinity}
            className="text-xl md:text-2xl font-mono text-cyber-cyan"
          />
        </div>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-slate-400 text-lg leading-relaxed mb-10">
          Crafting solutions at the intersection of{' '}
          <span className="text-cyber-cyan font-semibold">hardware</span> and{' '}
          <span className="text-cyber-cyan font-semibold">software</span> — from embedded circuits to intelligent systems.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-cyber-filled"
          >
            View Projects
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-cyber"
          >
            Get In Touch
          </button>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-6 mb-4">
          {[
            { icon: <FiGithub size={22} />, href: personalInfo.github, label: "GitHub" },
            { icon: <FiLinkedin size={22} />, href: personalInfo.linkedin, label: "LinkedIn" },
            { icon: <FiMail size={22} />, href: `mailto:${personalInfo.email}`, label: "Email" },
          ].map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="group relative p-3 rounded-xl border border-cyber-cyan/20 bg-cyber-cyan/5 text-slate-400 hover:text-cyber-cyan hover:border-cyber-cyan/50 transition-all duration-300 hover:shadow-cyan-glow cursor-none"
            >
              {icon}
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-mono text-cyber-cyan bg-dark-navy/90 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {label}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-slate-500 hover:text-cyber-cyan transition-colors cursor-none group"
      >
        <span className="font-mono text-xs tracking-widest">SCROLL</span>
        <div className="relative w-5 h-8 rounded-full border border-slate-600 group-hover:border-cyber-cyan transition-colors flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-cyber-cyan rounded-full animate-bounce" />
        </div>
        <FiArrowDown size={14} className="animate-bounce" />
      </button>
    </section>
  );
};

export default HeroSection;
