import { useEffect, useState } from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

// Loading screen
const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [dots, setDots] = useState('');

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          setTimeout(onComplete, 300);
          return 100;
        }
        return prev + Math.random() * 12;
      });
    }, 80);

    const dotsTimer = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 400);

    return () => {
      clearInterval(progressTimer);
      clearInterval(dotsTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-dark-navy flex flex-col items-center justify-center">
      <div className="absolute inset-0 cyber-grid-bg opacity-30" />

      {/* Logo */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-2xl border-2 border-cyber-cyan/40 flex items-center justify-center relative">
          <div className="absolute inset-0 rounded-2xl border-2 border-cyber-cyan animate-ping opacity-20" />
          <span className="font-orbitron font-black text-5xl gradient-text">N</span>
        </div>
      </div>

      <p className="font-orbitron font-bold text-white text-xl mb-2">NISHANTH PERIYASAMY</p>
      <p className="font-mono text-cyber-cyan text-sm mb-10 tracking-widest">
        INITIALIZING{dots}
      </p>

      {/* Progress bar */}
      <div className="w-64 mb-3">
        <div className="h-1 bg-dark-slate rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyber-cyan to-cyber-blue rounded-full transition-all duration-100"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      </div>
      <p className="font-mono text-slate-500 text-xs">{Math.min(Math.round(progress), 100)}% LOADED</p>
    </div>
  );
};

// Scroll progress bar
const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress((window.scrollY / total) * 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-0.5 z-[100]">
      <div
        className="h-full bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-cyan transition-all duration-100"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

function App() {
  const [loading, setLoading] = useState(true);
  const [fadeIn, setFadeIn] = useState(false);

  const handleLoadComplete = () => {
    setLoading(false);
    setTimeout(() => setFadeIn(true), 50);
  };

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadComplete} />}
      <div
        className={`transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}
        style={{ display: loading ? 'none' : 'block' }}
      >
        <CustomCursor />
        <ScrollProgress />
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ResumeSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
