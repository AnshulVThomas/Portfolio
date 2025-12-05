import React, { useState } from 'react';
import { Github, Linkedin, Mail, Phone, ExternalLink, Code, Database, Terminal, Cpu, BookOpen, User, Menu, X } from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  
  const personalInfo = {
    name: "Anshul V Thomas",
    title: "MCA Student & Software Developer",
    location: "Kanjirappally, Kerala",
    email: "anshulvthomas@gmail.com",
    phone: "+91 7510976737",
    summary: "Motivated MCA student experienced in Python, Java, and C++. Passionate about continuous learning, delivering clean code, and solving complex problems in innovative software environments.",
    
    links: {
      github: "https://github.com/AnshulVThomas",
      linkedin: "https://linkedin.com/in/yourusername",
      leetcode: "https://leetcode.com/u/NOIR-2255/"
    }
  };

  const projects = [
    {
      title: "WevN Semantic Knowledge System",
      description: "Knowledge discovery and visualization platform integrating semantic search and AI-assisted reasoning.",
      tech: ["React", "Tauri", "Python", "RAG", "LLM"],
      details: "Built with a React/Tauri frontend and Python backend for parsing, embedding, and RAG to power advanced search."
    },
    {
      title: "Cross-Platform File Transfer App",
      description: "High-performance file transfer system supporting parallel TCP uploads and downloads.",
      tech: ["Java", "Flutter", "TCP/IP", "Sockets"],
      details: "Built reusable Java components integrated into a Flutter frontend with real-time logging and robust socket management."
    }
  ];

  const skills = {
    languages: ["Java", "Python", "C", "C++", "PHP", "JavaScript", "Kotlin"],
    web: ["React", "HTML", "CSS", "Tailwind"],
    database: ["MySQL", "MongoDB"],
    tools: ["Git", "Docker", "Linux", "Shell"]
  };

  const education = [
    {
      school: "Rajiv Gandhi Institute of Technology",
      degree: "Master of Computer Applications",
      period: "2024-2026",
      score: "CGPA: 7.82"
    },
    {
      school: "St Thomas College, Palai",
      degree: "B.Sc In Mathematics",
      period: "2019-2022",
      score: "CCPA: 6.98"
    }
  ];



  const SectionTitle = ({ children }) => (
    <h2 className="text-3xl font-bold text-slate-800 mb-8 border-b-4 border-blue-500 inline-block pb-2">
      {children}
    </h2>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-700">
      
      <nav className="bg-white shadow-md fixed w-full z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <span className="font-bold text-xl text-blue-600">Anshul V Thomas</span>
            
            
            <div className="hidden md:flex space-x-8">
              {['About', 'Skills', 'Projects', 'Education', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-blue-600 font-medium transition-colors">
                  {item}
                </a>
              ))}
            </div>

            
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
        
        
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            {['About', 'Skills', 'Projects', 'Education', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="block py-2 px-4 hover:bg-slate-100"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

     
      <section id="about" className="pt-32 pb-20 px-4 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{personalInfo.name}</h1>
          <p className="text-xl md:text-2xl text-blue-300 mb-6">{personalInfo.title}</p>
          <p className="text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            {personalInfo.summary}
          </p>
          
          <div className="flex justify-center space-x-6">
            <a href={personalInfo.links.github} className="p-2 bg-slate-700 rounded-full hover:bg-blue-600 transition-all">
              <Github size={24} />
            </a>
            <a href={personalInfo.links.linkedin} className="p-2 bg-slate-700 rounded-full hover:bg-blue-600 transition-all">
              <Linkedin size={24} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="p-2 bg-slate-700 rounded-full hover:bg-blue-600 transition-all">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </section>

      
      <section id="skills" className="py-20 px-4 max-w-6xl mx-auto">
        <SectionTitle>Technical Skills</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-500">
            <div className="flex items-center mb-4 text-blue-600"><Code className="mr-2"/> <h3 className="font-bold">Languages</h3></div>
            <div className="flex flex-wrap gap-2">
              {skills.languages.map(skill => (
                <span key={skill} className="px-3 py-1 bg-slate-100 rounded-full text-sm">{skill}</span>
              ))}
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-teal-500">
            <div className="flex items-center mb-4 text-teal-600"><GlobeIcon className="mr-2"/> <h3 className="font-bold">Web</h3></div>
            <div className="flex flex-wrap gap-2">
              {skills.web.map(skill => (
                <span key={skill} className="px-3 py-1 bg-slate-100 rounded-full text-sm">{skill}</span>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-indigo-500">
            <div className="flex items-center mb-4 text-indigo-600"><Database className="mr-2"/> <h3 className="font-bold">Databases</h3></div>
            <div className="flex flex-wrap gap-2">
              {skills.database.map(skill => (
                <span key={skill} className="px-3 py-1 bg-slate-100 rounded-full text-sm">{skill}</span>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-orange-500">
            <div className="flex items-center mb-4 text-orange-600"><Terminal className="mr-2"/> <h3 className="font-bold">Tools</h3></div>
            <div className="flex flex-wrap gap-2">
              {skills.tools.map(skill => (
                <span key={skill} className="px-3 py-1 bg-slate-100 rounded-full text-sm">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      
      <section id="projects" className="py-20 px-4 bg-slate-100">
        <div className="max-w-6xl mx-auto">
          <SectionTitle>Featured Projects</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-slate-800">{project.title}</h3>
                    <Cpu className="text-blue-500" />
                  </div>
                  <p className="text-slate-600 mb-4">{project.description}</p>
                  <p className="text-sm text-slate-500 mb-6 italic">{project.details}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map(t => (
                      <span key={t} className="px-2 py-1 text-xs font-semibold text-blue-600 bg-blue-50 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section id="education" className="py-20 px-4 max-w-4xl mx-auto">
        <SectionTitle>Education</SectionTitle>
        <div className="space-y-8">
          {education.map((edu, index) => (
            <div key={index} className="flex flex-col md:flex-row gap-4 bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-600">
              <div className="md:w-1/4">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                  {edu.period}
                </span>
              </div>
              <div className="md:w-3/4">
                <h3 className="text-xl font-bold text-slate-800">{edu.school}</h3>
                <p className="text-lg text-slate-600">{edu.degree}</p>
                <p className="text-slate-500 mt-2 font-medium">{edu.score}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      
      <section id="contact" className="py-20 px-4 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
          <p className="text-slate-300 mb-10 text-lg">
            I am currently looking for opportunities to contribute to innovative software projects.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center gap-8 mb-12">
            <div className="flex items-center justify-center gap-3">
              <Mail className="text-blue-400" />
              <a href={`mailto:${personalInfo.email}`} className="hover:text-blue-400 transition-colors">{personalInfo.email}</a>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Phone className="text-blue-400" />
              <span>{personalInfo.phone}</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <User className="text-blue-400" />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-8 flex justify-center gap-6">
            <a href={personalInfo.links.github} className="text-slate-400 hover:text-white transition-colors">GitHub</a>
            <a href={personalInfo.links.linkedin} className="text-slate-400 hover:text-white transition-colors">LinkedIn</a>
            <a href={personalInfo.links.leetcode} className="text-slate-400 hover:text-white transition-colors">LeetCode</a>
          </div>
          
          <p className="mt-8 text-slate-500 text-sm">
            © {new Date().getFullYear()} Anshul V Thomas. Built with React & Tailwind.
          </p>
        </div>
      </section>
    </div>
  );
};

const GlobeIcon = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
);

export default Portfolio;