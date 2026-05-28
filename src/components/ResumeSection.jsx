import { useRef, useEffect } from 'react';
import { personalInfo, education, skills, achievements } from '../data/portfolioData';
import { FiDownload, FiExternalLink } from 'react-icons/fi';

const ResumeSection = () => {
  const sectionRef = useRef(null);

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

  const coreSkills = skills.technical.slice(0, 8);

  return (
    <section id="resume" ref={sectionRef} className="relative py-28 px-6 overflow-hidden" style={{ background: 'linear-gradient(to bottom, #0f172a, #020617)' }}>
      <div className="absolute inset-0 cyber-grid-bg opacity-20" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-blue/30 to-transparent" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 section-fade">
          <p className="section-tag mb-3">My credentials</p>
          <h2 className="section-title">
            <span className="text-white">Resume</span>
          </h2>
          <div className="mt-4 mx-auto w-24 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-blue rounded-full" />
        </div>

        {/* Resume Preview Card */}
        <div className="cyber-card rounded-2xl overflow-hidden section-fade glow-border">
          {/* Resume Header */}
          <div className="relative bg-gradient-to-r from-dark-navy via-dark-slate to-dark-navy p-8 border-b border-cyber-cyan/20">
            <div className="absolute inset-0 cyber-grid-bg opacity-30" />
            <div className="relative flex flex-wrap items-center justify-between gap-6">
              <div>
                <div className="font-mono text-cyber-cyan text-xs tracking-widest mb-2">CURRICULUM VITAE</div>
                <h2 className="font-orbitron font-black text-3xl md:text-4xl gradient-text mb-2">{personalInfo.name}</h2>
                <p className="text-slate-400 font-mono text-sm">{personalInfo.title}</p>
                <div className="flex flex-wrap gap-4 mt-3 text-xs font-mono text-slate-500">
                  <span>📧 {personalInfo.email}</span>
                  <span>📱 {personalInfo.phone}</span>
                  <span>📍 {personalInfo.location}</span>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <a
                  href={personalInfo.resume}
                  download="Nishanth_Periyasamy_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyber-filled flex items-center gap-2 cursor-none"
                >
                  <FiDownload size={16} />
                  Download Resume
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyber flex items-center gap-2 text-center justify-center cursor-none"
                >
                  <FiExternalLink size={14} />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Resume Body */}
          <div className="p-8 grid md:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="md:col-span-1 space-y-6">
              {/* Education */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded bg-cyber-cyan/20 flex items-center justify-center">
                    <span className="text-cyber-cyan text-sm">🎓</span>
                  </div>
                  <h3 className="font-orbitron font-bold text-white text-sm tracking-wider">EDUCATION</h3>
                </div>
                <div className="space-y-4">
                  {education.map((edu, i) => (
                    <div key={i} className="pl-3 border-l-2 border-cyber-cyan/30">
                      <div className="text-white text-xs font-semibold leading-tight mb-1">{edu.degree}</div>
                      <div className="text-cyber-cyan text-xs font-mono">{edu.institution}</div>
                      <div className="text-slate-500 text-xs mt-0.5">{edu.duration} · {edu.grade}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Skills */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded bg-cyber-cyan/20 flex items-center justify-center">
                    <span className="text-cyber-cyan text-sm">⚙️</span>
                  </div>
                  <h3 className="font-orbitron font-bold text-white text-sm tracking-wider">SKILLS</h3>
                </div>
                <div className="space-y-2">
                  {coreSkills.map((skill, i) => (
                    <div key={i} className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 text-xs">{skill.name}</span>
                      <div className="flex gap-1">
                        {[1,2,3,4,5].map(dot => (
                          <div
                            key={dot}
                            className={`w-1.5 h-1.5 rounded-full ${dot <= Math.round(skill.level / 20) ? 'bg-cyber-cyan' : 'bg-slate-700'}`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded bg-cyber-cyan/20 flex items-center justify-center">
                    <span className="text-cyber-cyan text-sm">🏆</span>
                  </div>
                  <h3 className="font-orbitron font-bold text-white text-sm tracking-wider">AWARDS</h3>
                </div>
                <div className="space-y-3">
                  {achievements.map((a, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-base mt-0.5">{a.icon}</span>
                      <div>
                        <div className="text-white text-xs font-semibold">{a.title}</div>
                        <div className="text-slate-500 text-xs">{a.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="md:col-span-2 space-y-6">
              {/* Profile */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded bg-cyber-cyan/20 flex items-center justify-center">
                    <span className="text-cyber-cyan text-sm">👤</span>
                  </div>
                  <h3 className="font-orbitron font-bold text-white text-sm tracking-wider">PROFILE</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed border-l-2 border-cyber-cyan/30 pl-3">{personalInfo.bio}</p>
              </div>

              {/* Projects */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded bg-cyber-cyan/20 flex items-center justify-center">
                    <span className="text-cyber-cyan text-sm">🔬</span>
                  </div>
                  <h3 className="font-orbitron font-bold text-white text-sm tracking-wider">KEY PROJECTS</h3>
                </div>
                <div className="space-y-4">
                  {[
                    { title: "Smart Home Automation System", desc: "ESP32-based IoT system with MQTT, real-time monitoring and mobile app integration.", tech: ["ESP32", "Python", "MQTT"] },
                    { title: "ECG Signal Classifier (ML)", desc: "CNN-based arrhythmia detection achieving 94% accuracy on MIT-BIH database.", tech: ["TensorFlow", "Python", "DSP"] },
                    { title: "FPGA Digital Filter (VHDL)", desc: "Real-time FIR/IIR filter on Xilinx FPGA with DMA pipeline and UART interface.", tech: ["VHDL", "Vivado", "FPGA"] },
                    { title: "Autonomous Line Follower Robot", desc: "PID-controlled robot with ultrasonic obstacle avoidance and Bluetooth telemetry.", tech: ["Arduino", "C++", "PID"] },
                  ].map((proj, i) => (
                    <div key={i} className="pl-3 border-l-2 border-cyber-blue/30">
                      <div className="text-white text-xs font-semibold mb-1">{proj.title}</div>
                      <div className="text-slate-400 text-xs mb-2 leading-relaxed">{proj.desc}</div>
                      <div className="flex flex-wrap gap-1.5">
                        {proj.tech.map(t => (
                          <span key={t} className="text-xs font-mono bg-dark-navy border border-cyber-cyan/15 text-cyber-cyan px-2 py-0.5 rounded">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Domain Expertise */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded bg-cyber-cyan/20 flex items-center justify-center">
                    <span className="text-cyber-cyan text-sm">💡</span>
                  </div>
                  <h3 className="font-orbitron font-bold text-white text-sm tracking-wider">DOMAINS</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Embedded Systems", "AI/ML", "Signal Processing", "IoT", "VLSI Design", "Robotics", "PCB Design", "Control Systems"].map(d => (
                    <span key={d} className="text-xs font-mono bg-cyber-cyan/10 border border-cyber-cyan/20 text-cyber-cyan px-3 py-1 rounded-full">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* View Resume CTA */}
        <div className="mt-8 text-center section-fade">
          <div className="inline-flex flex-wrap items-center justify-center gap-4 cyber-card rounded-xl px-8 py-5">
            <span className="text-3xl">📄</span>
            <div className="text-left">
              <div className="text-white text-sm font-semibold">Nishanth_Periyasamy_Resume.pdf</div>
              <div className="text-slate-400 text-xs font-mono">Ready to download · Updated 2026</div>
            </div>
            <a
              href="/NISKY RESUME.pdf"
              download="Nishanth_Periyasamy_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cyber-filled flex items-center gap-2 cursor-none text-sm"
            >
              <FiDownload size={14} />
              Download Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
