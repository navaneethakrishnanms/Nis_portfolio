import { useRef, useEffect, useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { FiSend, FiGithub, FiLinkedin, FiMail, FiMapPin, FiCheckCircle, FiPhone, FiExternalLink } from 'react-icons/fi';

const ContactSection = () => {
  const sectionRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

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

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSending(true);

    // Open mailto with form contents
    const subject = encodeURIComponent(form.subject || `Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`, '_blank');

    await new Promise(res => setTimeout(res, 800));
    setSending(false);
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const contactInfo = [
    { icon: <FiPhone size={20} />, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s/g, '')}` },
    { icon: <FiMail size={20} />, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: <FiLinkedin size={20} />, label: "LinkedIn", value: "nishanth-periyasamy", href: personalInfo.linkedin },
    { icon: <FiGithub size={20} />, label: "GitHub", value: "nishanthperiyasamy", href: personalInfo.github },
    { icon: <FiMapPin size={20} />, label: "Location", value: personalInfo.location, href: null },
  ];

  return (
    <section id="contact" ref={sectionRef} className="relative py-28 px-6 overflow-hidden" style={{ background: 'linear-gradient(to bottom, #020617, #0f172a)' }}>
      <div className="absolute inset-0 cyber-grid-bg opacity-20" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-cyan/30 to-transparent" />

      {/* Decorative orb */}
      <div className="absolute bottom-20 right-10 w-72 h-72 rounded-full blur-3xl opacity-10" style={{ background: 'radial-gradient(circle, #0066ff, transparent)' }} />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 section-fade">
          <p className="section-tag mb-3">Let's work together</p>
          <h2 className="section-title">
            <span className="text-white">Get In </span>
            <span className="gradient-text">Touch</span>
          </h2>
          <div className="mt-4 mx-auto w-24 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-blue rounded-full" />
          <p className="mt-6 text-slate-400 max-w-lg mx-auto">
            Open to internships, collaborations, and exciting projects. Drop me a message!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6 section-fade">
            {/* Info cards */}
            {contactInfo.map((item, i) => {
              const CardWrapper = item.href ? 'a' : 'div';
              const linkProps = item.href
                ? {
                    href: item.href,
                    target: item.href.startsWith('http') ? '_blank' : undefined,
                    rel: item.href.startsWith('http') ? 'noopener noreferrer' : undefined,
                  }
                : {};
              return (
                <CardWrapper
                  key={i}
                  {...linkProps}
                  className={`cyber-card rounded-xl p-4 flex items-center gap-4 group transition-all duration-300 ${item.href ? 'hover:border-cyber-cyan/50 hover:shadow-cyan-glow cursor-none' : ''}`}
                >
                  <div className="w-12 h-12 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/20 flex items-center justify-center text-cyber-cyan group-hover:bg-cyber-cyan/20 transition-colors flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-slate-500 text-xs font-mono mb-1 tracking-wider">{item.label}</div>
                    <div className="text-white text-sm font-medium group-hover:text-cyber-cyan transition-colors truncate">
                      {item.value}
                    </div>
                  </div>
                  {item.href && item.href.startsWith('http') && (
                    <FiExternalLink size={14} className="text-slate-600 group-hover:text-cyber-cyan transition-colors flex-shrink-0" />
                  )}
                </CardWrapper>
              );
            })}

            {/* Availability Badge */}
            <div className="cyber-card rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-sm font-mono font-semibold">Available for Work</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Looking for internship opportunities and project collaborations. Response time: within 24 hours.
              </p>
            </div>

            {/* Quick Social */}
            <div className="flex gap-3">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
                className="flex-1 py-3 cyber-card rounded-xl flex items-center justify-center text-slate-400 hover:text-cyber-cyan border border-cyber-cyan/10 hover:border-cyber-cyan/30 transition-all cursor-none">
                <FiGithub size={20} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
                className="flex-1 py-3 cyber-card rounded-xl flex items-center justify-center text-slate-400 hover:text-cyber-cyan border border-cyber-cyan/10 hover:border-cyber-cyan/30 transition-all cursor-none">
                <FiLinkedin size={20} />
              </a>
              <a href={`mailto:${personalInfo.email}`}
                className="flex-1 py-3 cyber-card rounded-xl flex items-center justify-center text-slate-400 hover:text-cyber-cyan border border-cyber-cyan/10 hover:border-cyber-cyan/30 transition-all cursor-none">
                <FiMail size={20} />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 section-fade">
            <div className="cyber-card rounded-2xl p-8">
              <div className="font-mono text-cyber-cyan text-xs tracking-widest mb-6 flex items-center gap-2">
                <FiSend size={14} />
                SEND_MESSAGE.exe
              </div>

              {sent ? (
                <div className="flex flex-col items-center justify-center h-72 gap-4">
                  <FiCheckCircle className="text-green-400" size={48} />
                  <h3 className="font-orbitron font-bold text-white text-xl">Message Sent!</h3>
                  <p className="text-slate-400 text-center">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-2 tracking-wider">YOUR NAME *</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={`cyber-input rounded-lg ${errors.name ? 'border-red-500/50' : ''}`}
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1 font-mono">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-2 tracking-wider">EMAIL ADDRESS *</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className={`cyber-input rounded-lg ${errors.email ? 'border-red-500/50' : ''}`}
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1 font-mono">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-2 tracking-wider">SUBJECT</label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Internship Opportunity / Project Collaboration"
                      className="cyber-input rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-2 tracking-wider">MESSAGE *</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Hi Nishanth, I'd like to discuss..."
                      className={`cyber-input rounded-lg resize-none ${errors.message ? 'border-red-500/50' : ''}`}
                    />
                    {errors.message && <p className="text-red-400 text-xs mt-1 font-mono">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full btn-cyber-filled flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    id="submit-contact"
                  >
                    {sending ? (
                      <>
                        <div className="cyber-spinner w-5 h-5 border-2" />
                        Transmitting...
                      </>
                    ) : (
                      <>
                        <FiSend size={16} />
                        Send Message
                      </>
                    )}
                  </button>

                  <p className="text-slate-600 text-xs font-mono text-center">
                    📧 Clicking send will open your email client with the message pre-filled.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
