/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Download, 
  Code2, 
  Database, 
  Layout, 
  Terminal, 
  Award, 
  Briefcase, 
  GraduationCap, 
  User, 
  ChevronRight,
  Menu,
  X,
  FileText,
  Globe,
  BookOpen,
  Trophy,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Project {
  title: string;
  tech: string;
  period: string;
  description: string[];
  repo: string;
}

interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}

interface Certification {
  title: string;
  issuer: string;
  date: string;
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    title: "Bank Management System",
    tech: "Java & Data Structures",
    period: "Apr 2025 – May 2025",
    description: [
      "Developed a Java-based application to manage and maintain all the operations of a bank.",
      "Used Java with core Data Structures to efficiently handle account details, transactions, and customer records.",
      "Implemented role-based access for admin and customers with a secure login system.",
      "Ensured secure data handling by applying proper data structure implementations."
    ],
    repo: "https://github.com/yuganderan/BankManagementSystem"
  },
  {
    title: "Car Rental and Booking System",
    tech: "Python3, MySQL, Tkinter",
    period: "Sept 2024 - Dec 2024",
    description: [
      "Created an interactive application using Python to manage and streamline car renting and booking.",
      "Allows customers to book cars and helps admins manage vehicle availability and bookings.",
      "Applied programming techniques for data storage, retrieval, and validation.",
      "Built with appropriate data handling modules for clear outputs for both customers and administrators."
    ],
    repo: "https://github.com/yuganderan/CarRentalandBookingSystem"
  }
];

const EXPERIENCE: Experience[] = [
  {
    role: "Summer Training Internship",
    company: "LPU Career Services",
    period: "June 2025 - July 2025",
    description: [
      "Gained hands-on experience in Java programming and Data Structures.",
      "Strengthened understanding of object-oriented programming concepts and efficient data management.",
      "Developed a Bank Management System to simulate real-world banking operations.",
      "Implemented data structures (arrays, linked lists, stacks, queues) for secure handling of customer data."
    ]
  }
];

const CERTIFICATIONS: Certification[] = [
  { title: "Microsoft Power BI Professional Data Analyst", issuer: "Coursera", date: "July 2025" },
  { title: "Programming in C", issuer: "Coursera", date: "Sept 2025" },
  { title: "Python Programming", issuer: "IIT Rourkee", date: "Sept 2024" }
];

const SKILLS = {
  languages: ["Python", "Java", "C", "R"],
  technologies: ["Tableau", "SQL", "PL/SQL", "Git", "GitHub"],
  domain: ["Power BI", "Data Analysis", "Data Visualisation", "DSA", "Problem-Solving"],
  soft: ["Adaptability", "Collaborative", "Time Management", "Critical Thinking"]
};

// --- Components ---

const SectionTitle = ({ children, icon: Icon }: { children: React.ReactNode, icon: any }) => (
  <div className="flex items-center gap-3 mb-8">
    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
      <Icon size={24} />
    </div>
    <h2 className="text-3xl font-bold tracking-tight text-white">{children}</h2>
  </div>
);

const NavLink = ({ href, children, onClick }: { href: string, children: React.ReactNode, onClick?: () => void }) => (
  <a 
    href={href} 
    onClick={onClick}
    className="text-sm font-medium text-zinc-400 hover:text-emerald-400 transition-colors duration-200"
  >
    {children}
  </a>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-300 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-end items-center">

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink href="#about">About</NavLink>
            <NavLink href="#skills">Skills</NavLink>
            <NavLink href="#experience">Experience</NavLink>
            <NavLink href="#projects">Projects</NavLink>
            <NavLink href="#contact">Contact</NavLink>
            <a 
              href="#" 
              className="px-4 py-2 rounded-full bg-emerald-500 text-black text-sm font-bold hover:bg-emerald-400 transition-all"
            >
              Resume
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#0a0a0a] pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-2xl font-bold">
              <NavLink href="#about" onClick={() => setIsMenuOpen(false)}>About</NavLink>
              <NavLink href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</NavLink>
              <NavLink href="#experience" onClick={() => setIsMenuOpen(false)}>Experience</NavLink>
              <NavLink href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</NavLink>
              <NavLink href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden px-6">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
          </div>

          <div className="relative z-10 max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold tracking-widest uppercase mb-6">
                Aspiring Software Developer
              </span>
              <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight mb-6">
                Yuganderan <span className="text-emerald-500">G.</span>
              </h1>
              <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                3rd Year CSE Student at Lovely Professional University. 
                Passionate about building efficient software solutions and data-driven applications.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a 
                  href="#projects" 
                  className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-zinc-200 transition-all flex items-center gap-2"
                >
                  View Projects <ChevronRight size={18} />
                </a>
                <a 
                  href="#contact" 
                  className="px-8 py-4 rounded-full border border-white/10 text-white font-bold hover:bg-white/5 transition-all"
                >
                  Get in Touch
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
              <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
                <motion.div 
                  animate={{ y: [0, 12, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="w-1 h-2 bg-white/40 rounded-full"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6 bg-[#0d0d0d]">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <SectionTitle icon={User}>About Me</SectionTitle>
                <div className="space-y-6 text-lg leading-relaxed text-zinc-400">
                  <p>
                    I am a dedicated Computer Science student currently in my 3rd year at Lovely Professional University. 
                    My journey in tech began with a curiosity for how systems work, which evolved into a passion for 
                    software development and data analysis.
                  </p>
                  <p>
                    With a strong foundation in Java and Python, I've worked on projects ranging from banking systems 
                    to data visualization tools. I thrive in environments that challenge me to solve complex problems 
                    and learn new technologies.
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <div className="text-emerald-400 font-bold text-2xl mb-1">6.80</div>
                      <div className="text-xs text-zinc-500 uppercase tracking-wider">Current CGPA</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <div className="text-emerald-400 font-bold text-2xl mb-1">3rd Year</div>
                      <div className="text-xs text-zinc-500 uppercase tracking-wider">B.Tech CSE</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <SectionTitle icon={Cpu}>Skills & Technologies</SectionTitle>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Languages", items: SKILLS.languages, icon: Code2 },
                { title: "Technologies", items: SKILLS.technologies, icon: Database },
                { title: "Domain Skills", items: SKILLS.domain, icon: Layout },
                { title: "Soft Skills", items: SKILLS.soft, icon: Terminal }
              ].map((category, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-emerald-500/30 transition-all group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <category.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill, sIdx) => (
                      <span key={sIdx} className="px-3 py-1 rounded-full bg-white/5 text-zinc-400 text-sm border border-white/5">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-24 px-6 bg-[#0d0d0d]">
          <div className="max-w-7xl mx-auto">
            <SectionTitle icon={Briefcase}>Experience</SectionTitle>
            <div className="space-y-12">
              {EXPERIENCE.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8 border-l border-white/10"
                >
                  <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] rounded-full bg-emerald-500" />
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                      <p className="text-emerald-400 font-medium">{exp.company}</p>
                    </div>
                    <span className="px-4 py-1 rounded-full bg-white/5 text-zinc-500 text-sm border border-white/5">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {exp.description.map((item, iIdx) => (
                      <li key={iIdx} className="flex gap-3 text-zinc-400">
                        <span className="text-emerald-500 mt-1.5">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <SectionTitle icon={Layout}>Featured Projects</SectionTitle>
            <div className="grid md:grid-cols-2 gap-8">
              {PROJECTS.map((project, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="group p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-emerald-500/30 transition-all flex flex-col"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400">
                      <Terminal size={24} />
                    </div>
                    <a 
                      href={project.repo} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-zinc-500 hover:text-white transition-colors"
                    >
                      <Github size={24} />
                    </a>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-emerald-400 text-sm font-medium mb-4">{project.tech}</p>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {project.description.map((item, iIdx) => (
                      <li key={iIdx} className="text-zinc-400 text-sm leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between pt-6 border-t border-white/5">
                    <span className="text-zinc-500 text-xs uppercase tracking-widest">{project.period}</span>
                    <a 
                      href={project.repo} 
                      className="flex items-center gap-2 text-white text-sm font-bold group-hover:text-emerald-400 transition-colors"
                    >
                      View Source <ExternalLink size={14} />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications & Education */}
        <section className="py-24 px-6 bg-[#0d0d0d]">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
            {/* Certifications */}
            <div>
              <SectionTitle icon={Award}>Certifications</SectionTitle>
              <div className="space-y-4">
                {CERTIFICATIONS.map((cert, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-6 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-6"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                      <FileText size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{cert.title}</h4>
                      <p className="text-sm text-zinc-500">{cert.issuer} • {cert.date}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <SectionTitle icon={GraduationCap}>Education</SectionTitle>
              <div className="space-y-8">
                {[
                  { 
                    school: "Lovely Professional University", 
                    degree: "B.Tech - Computer Science and Engineering", 
                    period: "2023 – Present",
                    location: "Phagwara, Punjab",
                    grade: "CGPA: 6.80"
                  },
                  { 
                    school: "Velammal Vidhyashram School", 
                    degree: "12th Grade", 
                    period: "2022 – 2023",
                    location: "Kancheepuram, Tamil Nadu",
                    grade: "Percentage: 63%"
                  }
                ].map((edu, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative pl-8 border-l border-white/10"
                  >
                    <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] rounded-full bg-emerald-500" />
                    <h4 className="text-xl font-bold text-white">{edu.school}</h4>
                    <p className="text-emerald-400 text-sm mb-2">{edu.degree}</p>
                    <div className="flex justify-between text-xs text-zinc-500 uppercase tracking-wider">
                      <span>{edu.period}</span>
                      <span>{edu.grade}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Additional Sections */}
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Competitive Programming */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-white/5 border border-white/5"
              >
                <Trophy className="text-emerald-400 mb-6" size={32} />
                <h3 className="text-xl font-bold text-white mb-4">Programming & Hackathons</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Actively participating in coding contests and hackathons to sharpen problem-solving skills and collaborate on innovative ideas.
                </p>
              </motion.div>

              {/* Open Source */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/5"
              >
                <Globe className="text-emerald-400 mb-6" size={32} />
                <h3 className="text-xl font-bold text-white mb-4">Open Source</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Contributing to community projects and exploring open-source repositories to understand large-scale software architectures.
                </p>
              </motion.div>

              {/* Writing */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/5"
              >
                <BookOpen className="text-emerald-400 mb-6" size={32} />
                <h3 className="text-xl font-bold text-white mb-4">Technical Writing</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Documenting my learning journey through technical blogs and research publications to share knowledge with the community.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 bg-[#0d0d0d]">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <SectionTitle icon={Mail}>Get In Touch</SectionTitle>
              <p className="text-xl text-zinc-400 mb-12">
                I'm currently looking for new opportunities and collaborations. 
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div className="flex flex-col md:flex-row justify-center gap-6 mb-12">
                <a 
                  href="mailto:yugiyugenderan@gmail.com" 
                  className="flex items-center justify-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-emerald-500/30 transition-all group"
                >
                  <Mail className="text-emerald-400 group-hover:scale-110 transition-transform" />
                  <span className="text-white font-medium">yugiyugenderan@gmail.com</span>
                </a>
                <a 
                  href="https://linkedin.com/in/Yuganderan" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-emerald-500/30 transition-all group"
                >
                  <Linkedin className="text-emerald-400 group-hover:scale-110 transition-transform" />
                  <span className="text-white font-medium">LinkedIn Profile</span>
                </a>
              </div>

              <div className="flex justify-center gap-6">
                <a href="https://github.com/YUGANDERAN" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors">
                  <Github size={28} />
                </a>
                <a href="https://linkedin.com/in/Yuganderan" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors">
                  <Linkedin size={28} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-zinc-500 text-sm">
            © 2026 Yuganderan G. Built with React & Tailwind CSS.
          </div>
          <div className="flex items-center gap-8">
            <a 
              href="#" 
              className="flex items-center gap-2 text-white font-bold hover:text-emerald-400 transition-colors"
            >
              <Download size={18} /> Download Resume (PDF)
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
