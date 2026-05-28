// ================================
// PORTFOLIO DATA - Nishanth Periyasamy
// ================================

export const personalInfo = {
  name: "Nishanth Periyasamy",
  title: "ECE Engineer",
  taglines: [
    "Electronics & Computer Engineer",
    "Embedded Systems Developer",
    "Circuit Designer",
    "Problem Solver",
    "ECE Student",
  ],
  bio: `I'm a passionate Electronics and Computer Engineering student with a deep interest in building intelligent systems that bridge the gap between hardware and software. From designing circuits to developing embedded firmware, I thrive at the intersection of electronics and computation.`,
  bio2: `My work spans embedded systems, signal processing, and circuit design — always driven by curiosity and a desire to solve real-world problems through innovative engineering.`,
  email: "nishanthperiyasamy2@gmail.com",
  phone: "+91 9003744034",
  location: "India",
  linkedin: "https://www.linkedin.com/in/nishanth-periyasamy-831b44328/",
  github: "https://github.com/nishanthperiyasamy",
  resume: "/NISKY RESUME.pdf",
};

export const skills = {
  technical: [
    { name: "Embedded C / C++", level: 88, category: "Programming" },
    { name: "Python", level: 85, category: "Programming" },
    { name: "MATLAB / Simulink", level: 80, category: "Tools" },
    { name: "Arduino / Raspberry Pi", level: 90, category: "Embedded" },
    { name: "PCB Design (KiCad)", level: 72, category: "Hardware" },
    { name: "Signal Processing", level: 82, category: "DSP" },
    { name: "Linux / RTOS", level: 76, category: "OS" },
    { name: "Git & Version Control", level: 88, category: "Tools" },
  ],
  tools: [
    { name: "VS Code", icon: "💻" },
    { name: "Keil MDK", icon: "🔧" },
    { name: "Proteus", icon: "⚡" },
    { name: "KiCad", icon: "🔌" },
    { name: "MATLAB", icon: "📊" },
    { name: "Git", icon: "🌿" },
    { name: "Linux", icon: "🐧" },
  ],
  domains: [
    { name: "Embedded Systems", icon: "🔬", color: "from-cyan-500 to-blue-500" },
    { name: "Signal Processing", icon: "📡", color: "from-blue-500 to-indigo-500" },
    { name: "Circuit Design", icon: "⚡", color: "from-yellow-400 to-cyan-500" },
    { name: "VLSI Design", icon: "🔲", color: "from-indigo-500 to-blue-600" },
  ],
};

export const projects = [
  {
    id: 1,
    title: "Smart Home Automation System",
    subtitle: "IoT · Embedded Systems · Arduino",
    description: "Designed and built a home automation system using Arduino microcontroller. Features real-time sensor monitoring for temperature, humidity, and light with relay-based control for home appliances.",
    tech: ["Arduino", "C++", "Sensors", "Relay Module"],
    category: "Embedded",
    color: "from-cyan-500 to-blue-600",
    highlights: ["Real-time monitoring", "Sensor integration", "Relay control"],
    github: "https://github.com/nishanthperiyasamy",
    demo: null,
    icon: "🏠",
  },
  {
    id: 2,
    title: "Autonomous Line Follower Robot",
    subtitle: "Robotics · Embedded C · Sensors",
    description: "Built an autonomous line-following robot using IR sensors and Arduino. The robot detects and follows a black line path with smooth turning and speed control logic.",
    tech: ["Arduino", "C++", "IR Sensors", "Motor Driver"],
    category: "Robotics",
    color: "from-yellow-400 to-orange-500",
    highlights: ["IR sensor array", "Smooth path tracking", "Motor control"],
    github: "https://github.com/nishanthperiyasamy",
    demo: null,
    icon: "🤖",
  },
];

export const education = [
  {
    degree: "B.E. Electronics & Communication Engineering",
    institution: "Sona College of Engineering",
    duration: "2024 – 2028",
    grade: "CGPA: 8.3 / 10",
    description: "Specializing in Embedded Systems, Signal Processing, VLSI Design, and Control Systems. Active member of the IEEE Student Branch.",
    highlights: ["IEEE Student Member", "Tech Club", "Hackathon Participant"],
  },
  {
    degree: "Higher Secondary (XII)",
    institution: "Your School Name",
    grade: "Percentage: 9X%",
    description: "Completed with Physics, Chemistry, Maths, and Computer Science with distinction.",
    highlights: ["Science Exhibition Participant"],
  },
];

export const achievements = [
  { icon: "🤝", title: "Hackathon Participant", desc: "Participated in National Level Tech Hackathon 2024" },
  { icon: "📜", title: "IEEE Member", desc: "IEEE Student Member & Paper Presenter" },
  { icon: "📝", title: "Research Publication", desc: "1 Publication in ECE domain" },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];
