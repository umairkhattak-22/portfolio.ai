
import React from 'react';
import { Code, Database, Bot, Globe, Zap, Monitor, Server, Smartphone, Github, Mail, Linkedin, Phone } from 'lucide-react';

const SkillCard = ({ icon: Icon, title, skills }) => (
  <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105">
    <div className="flex items-center mb-4">
      <Icon className="w-8 h-8 text-blue-400 mr-3" />
      <h3 className="text-xl font-bold text-white">{title}</h3>
    </div>
    <ul className="space-y-2">
      {skills.map((skill, index) => (
        <li key={index} className="text-gray-300 flex items-center">
          <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
          {skill}
        </li>
      ))}
    </ul>
  </div>
);

const AnimatedBackground = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none">
    <div className="absolute inset-0">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-blue-400/20 rounded-full animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 3}s`
          }}
        />
      ))}
    </div>
  </div>
);

function App() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      <AnimatedBackground />

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-sm border-b border-gray-800 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              M.U.U
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-gray-300 hover:text-blue-400 transition-colors">About</a>
              <a href="#skills" className="text-gray-300 hover:text-blue-400 transition-colors">Skills</a>
              <a href="#contact" className="text-gray-300 hover:text-blue-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative pt-16">
        <div className="text-center z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">
              Muhammad Umair Uddin
            </span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-300 mb-8 font-semibold">
            Full Stack Web Developer & AI Chatbot Developer
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 px-4">
            Creative and detail-oriented developer with expertise in modern web technologies and intelligent automation.
            Building responsive, high-performance, and scalable solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
  href="#projects"
  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
>
  View Projects
</a>

            <a
              href="/Muhammad_Umair_Uddin_Resume.pdf"
              download={"Muhammad_Umair_Uddin_Resume.pdf"              }
              className="border border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              Download CV
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">About Me</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                I am a passionate developer with a strong foundation in both frontend and backend technologies.
                My journey began with a solid educational background in science and engineering.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                With specialized training in Generative AI & Chatbot Development from Saylani Mass IT Training Program,
                I combine traditional web development with cutting-edge AI technologies to create innovative solutions.
              </p>
              <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-blue-400 mb-4">Education</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-center"><div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>Matriculation (Science) - Citizen Public Secondary School</li>
                  <li className="flex items-center"><div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>Intermediate (Pre-Engineering) - Army Public College</li>
                  <li className="flex items-center"><div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>Generative AI & Chatbot Development - Saylani Mass IT Training</li>
                </ul>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gray-900/50 rounded-lg p-6 text-center hover:bg-gray-800/50 transition-colors">
                <Globe className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-white mb-2">Full Stack</h4>
                <p className="text-gray-400">MERN Stack Expert</p>
              </div>
              <div className="bg-gray-900/50 rounded-lg p-6 text-center hover:bg-gray-800/50 transition-colors">
                <Bot className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-white mb-2">AI Chatbots</h4>
                <p className="text-gray-400">Intelligent Automation</p>
              </div>
              <div className="bg-gray-900/50 rounded-lg p-6 text-center hover:bg-gray-800/50 transition-colors">
                <Zap className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-white mb-2">Performance</h4>
                <p className="text-gray-400">Optimized Solutions</p>
              </div>
              <div className="bg-gray-900/50 rounded-lg p-6 text-center hover:bg-gray-800/50 transition-colors">
                <Smartphone className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-white mb-2">Responsive</h4>
                <p className="text-gray-400">Mobile-First Design</p>
              </div>
            </div>
          </div>
        </div>
      </section>
     {/* Project  Section */}
<section id="projects" className="py-20 px-4 bg-gray-900/20 scroll-mt-20">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-4xl font-bold text-center mb-16">
      <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
        My Projects
      </span>
    </h2>
    <div className="grid md:grid-cols-3 gap-8">
      {/* Project 1 */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-blue-500/50 transition-all">
        <h3 className="text-2xl font-semibold text-white mb-4">Agile CRM</h3>
        <p className="text-gray-400 mb-6">
          A powerful and user-friendly CRM platform designed to manage leads, track customer interactions, automate workflows, and boost sales efficiency with real-time analytics and reporting.
        </p>
        <a
          href="https://agile-crm.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-all"
        >
          View Live
        </a>
      </div>

      {/* Project 2 */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-blue-500/50 transition-all">
        <h3 className="text-2xl font-semibold text-white mb-4">Daraz Clone</h3>
        <p className="text-gray-400 mb-6">
          Ye ek Daraz-style clone e-commerce platform hai jo vibrant hero banners, flash sale promotions, app download links, diverse product categories, and best-deal showcases offer karta hai.
        </p>
        <a
          href="https://visionary-liger-dbf662.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-all"
        >
          View Live
        </a>
      </div>
    </div>
  </div>
</section>


      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-gray-900/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">Technical Skills</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
            <SkillCard icon={Monitor} title="Frontend Development" skills={["HTML, CSS, JavaScript","React.js – Modern UI","TailwindCSS – Responsive designs","UI/UX Optimization"]}/>
            <SkillCard icon={Server} title="Backend Development" skills={["Node.js","Express.js","MongoDB","API Development","TypeScript"]}/>
            <SkillCard icon={Globe} title="Full Stack Solutions" skills={["MERN Stack Development","Project lifecycle","Cloud deployment","High performance apps"]}/>
            <SkillCard icon={Bot} title="AI & Chatbot Development" skills={["Generative AI Chatbots","Gemini & OpenAI","Social Media Chatbots","Automation"]}/>
          </div>

          {/* Development Tools */}
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-center mb-8 text-blue-400">Development Tools</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-4 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-colors"><Code className="w-8 h-8 text-blue-400 mx-auto mb-2" /><p className="text-white font-semibold">VS Code</p></div>
              <div className="text-center p-4 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-colors"><Github className="w-8 h-8 text-blue-400 mx-auto mb-2" /><p className="text-white font-semibold">Git & GitHub</p></div>
              <div className="text-center p-4 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-colors"><Database className="w-8 h-8 text-blue-400 mx-auto mb-2" /><p className="text-white font-semibold">Postman</p></div>
              <div className="text-center p-4 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-colors"><Zap className="w-8 h-8 text-blue-400 mx-auto mb-2" /><p className="text-white font-semibold">Performance Tools</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">My Mission</span>
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed bg-gradient-to-r from-gray-900/50 to-gray-800/50 rounded-2xl p-8 border border-gray-700">
            "My mission is to deliver professional, high-quality, and innovative solutions that meet client needs and exceed expectations."
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gray-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-16">
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">Get In Touch</span>
          </h2>
          <p className="text-xl text-gray-300 mb-12">Ready to bring your ideas to life? Let's collaborate on your next project.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <a href="mailto:umairuddin491@gmail.com" className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-blue-500/50 transition-all"><Mail className="w-8 h-8 text-blue-400 mx-auto mb-4" /><h3 className="text-xl font-semibold text-white mb-2">Email</h3><p className="text-gray-400">umairuddin491@gmail.com</p></a>
            <a href="https://www.linkedin.com/in/umair-ud-din-99970037a/" className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-blue-500/50 transition-all"><Linkedin className="w-8 h-8 text-blue-400 mx-auto mb-4" /><h3 className="text-xl font-semibold text-white mb-2">LinkedIn</h3><p className="text-gray-400">Connect with me</p></a>
            <a href="tel:03472439096" className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-blue-500/50 transition-all"><Phone className="w-8 h-8 text-blue-400 mx-auto mb-4" /><h3 className="text-xl font-semibold text-white mb-2">Phone</h3><p className="text-gray-400">Let's talk</p><p className="text-gray-400">tel:0336 1393558</p></a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">© 2025 Muhammad Umair Uddin. All rights reserved. Built with React & TailwindCSS.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;