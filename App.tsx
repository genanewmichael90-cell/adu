
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ChevronRight, 
  ExternalLink, 
  Menu, 
  X,
  Send,
  ArrowUpRight,
  Globe,
  Sparkles,
  Zap,
  Award,
  Terminal,
  BookOpen
} from 'lucide-react';
import { PROJECTS, SKILLS } from './constants';

// Helper function for reliable smooth scrolling across all devices
const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  const targetId = href.replace('#', '');
  const element = document.getElementById(targetId);
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
    // Update URL hash without jumping
    window.history.pushState(null, '', href);
  }
};

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Vision', href: '#vision' },
    { name: 'Connect', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-500 ${scrolled ? 'py-4 glass border-b border-white/10 translate-y-0' : 'py-8 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-black tracking-tighter flex items-center gap-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-sm">A</div>
          <span>ADONAI</span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10 items-center">
          {menuItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href}
              onClick={(e) => scrollToSection(e, item.href)}
              className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-blue-400 transition-all cursor-pointer"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white p-2 glass rounded-xl relative z-[110]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed inset-0 z-[105] glass pt-24"
          >
            <div className="flex flex-col p-8 gap-8 items-center text-center">
              {menuItems.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href}
                  onClick={(e) => {
                    setIsOpen(false);
                    scrollToSection(e, item.href);
                  }}
                  className="text-3xl font-black text-white hover:text-blue-400 tracking-tighter transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-600/10 rounded-full blur-[180px] -z-10 animate-pulse" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10 text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 mb-8"
          >
            <Sparkles size={12} /> High School Student @ KB Academy
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8">
            Building the <br />
            <span className="gradient-text">Future.</span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-10 max-w-lg leading-relaxed font-medium">
            Adonai Fikereselassie — A 17-year-old high school student at <span className="text-white font-bold underline decoration-blue-500 underline-offset-4">KB Academy</span>. 
            Shaping the digital landscape from Addis Ababa, Ethiopia 🌍.
          </p>

          <div className="flex flex-wrap gap-5">
            <a 
              href="#projects" 
              onClick={(e) => scrollToSection(e, '#projects')}
              className="px-10 py-5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-widest text-xs flex items-center gap-3 transition-all transform hover:translate-y-[-4px] shadow-xl shadow-blue-600/20"
            >
              View My Work <ChevronRight size={16} />
            </a>
            <a 
              href="#contact" 
              onClick={(e) => scrollToSection(e, '#contact')}
              className="px-10 py-5 rounded-2xl glass border border-white/10 text-white font-black uppercase tracking-widest text-xs flex items-center gap-3 transition-all transform hover:translate-y-[-4px] hover:bg-white/5"
            >
              Contact Me
            </a>
            <div className="flex gap-3">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl glass border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl glass border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                <Linkedin size={20} />
              </a>
              <a href="mailto:adufik10@gmail.com" className="w-14 h-14 rounded-2xl glass border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative group hidden lg:block"
        >
          <div className="relative w-full aspect-square max-w-lg mx-auto">
            <div className="absolute inset-0 bg-blue-600/10 rounded-full blur-3xl group-hover:bg-blue-600/20 transition-all duration-700" />
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-600/10 rounded-full blur-3xl animate-float" />
            
            <div className="relative w-full h-full rounded-[3rem] overflow-hidden glass border-2 border-white/10 rotate-3 group-hover:rotate-0 transition-all duration-700">
              <img 
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800" 
                alt="Developer Profile"
                className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent" />
            </div>

            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 glass p-6 rounded-3xl border border-white/10 shadow-2xl z-20"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center"><BookOpen className="text-white" /></div>
                <div>
                  <div className="text-xs font-black text-blue-400 uppercase tracking-tighter">Current School</div>
                  <div className="font-bold">KB Academy</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <h3 className="text-xs font-black text-blue-500 uppercase tracking-[0.3em] mb-6">The Story</h3>
            <h2 className="text-4xl md:text-5xl font-black mb-10 tracking-tight leading-none">
              Student by Day, <br /> Architect by Night.
            </h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                As a high school student at <span className="text-white font-bold">KB Academy</span>, I've always been driven by a curiosity for how complex systems operate. This led me to dive deep into the world of software engineering early.
              </p>
              <p>
                I balance my academic life with a rigorous commitment to building real-world applications. At 17, I am bridging the gap between being a student and becoming a world-class engineer.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 mt-12">
              <div className="p-6 glass rounded-3xl border border-white/10">
                <div className="text-3xl font-black text-white mb-1">KB</div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Academy</div>
              </div>
              <div className="p-6 glass rounded-3xl border border-white/10">
                <div className="text-3xl font-black text-white mb-1">Addis</div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Home</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { title: 'Global Thinking', desc: 'Building products that compete on a world stage.', icon: <Globe className="text-blue-400" /> },
              { title: 'Academic Focus', desc: 'Merging high school excellence with tech innovation.', icon: <BookOpen className="text-purple-400" /> },
              { title: 'Rapid Prototype', desc: 'From idea to live URL in record time.', icon: <Zap className="text-pink-400" /> },
              { title: 'Code Quality', desc: 'Clean, semantic, and performant architectures.', icon: <Terminal className="text-emerald-400" /> },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 glass rounded-[2.5rem] border border-white/5 hover:border-white/20 transition-all group"
              >
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-32 bg-white/2">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h3 className="text-xs font-black text-blue-500 uppercase tracking-[0.3em] mb-6">Selected Works</h3>
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter">Live Portfolio.</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[2.5rem] opacity-0 group-hover:opacity-20 transition-opacity blur" />
              <div className="relative glass rounded-[2.5rem] overflow-hidden border border-white/10 group-hover:border-white/30 transition-all h-full flex flex-col">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-75 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all" />
                  <a 
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-6 right-6 w-12 h-12 glass rounded-2xl flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-blue-600"
                  >
                    <ArrowUpRight size={20} />
                  </a>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] font-black px-3 py-1 rounded-full bg-white/5 text-gray-400 uppercase tracking-widest border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-black mb-3">{project.name}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-1">{project.description}</p>
                  <a 
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-black uppercase tracking-widest text-blue-500 flex items-center gap-2 hover:text-white transition-colors"
                  >
                    Visit Website <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
          
          <div className="p-10 glass rounded-[2.5rem] border border-dashed border-white/20 flex flex-col items-center justify-center text-center opacity-60 hover:opacity-100 transition-opacity group">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:animate-spin">
              <Sparkles className="text-blue-400" size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Future Builds</h3>
            <p className="text-xs text-gray-500 uppercase tracking-widest">Coming soon...</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <section id="skills" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/3 text-center lg:text-left">
            <h3 className="text-xs font-black text-blue-500 uppercase tracking-[0.3em] mb-6">Development</h3>
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-none tracking-tighter">Skills</h2>
            <p className="text-gray-400 text-lg">
              Every day at <span className="text-white font-bold">KB Academy</span> is an opportunity to learn. These represent my current journey as I grow from student to professional.
            </p>
          </div>
          
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:w-2/3 w-full grid sm:grid-cols-2 gap-4"
          >
            {SKILLS.map((skill) => (
              <motion.div
                key={skill.name}
                variants={item}
                whileHover={{ y: -5, scale: 1.02 }}
                className="p-8 glass rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all flex items-center gap-6 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 rounded-full -translate-y-12 translate-x-12 blur-2xl group-hover:bg-blue-600/10 transition-all" />
                <div className="w-14 h-14 rounded-2xl bg-blue-600/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all z-10">
                  {skill.icon}
                </div>
                <div className="flex-1 z-10">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-bold">{skill.name}</h4>
                    <span className="text-xs font-black text-gray-500">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      className="h-full bg-blue-600 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('sending');
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;
    
    const subject = encodeURIComponent(`Portfolio Message from ${name}`);
    const body = encodeURIComponent(`From: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    
    // Construct mailto link
    const mailtoLink = `mailto:adufik10@gmail.com?subject=${subject}&body=${body}`;
    
    // Small delay for UI feedback
    setTimeout(() => {
      window.location.href = mailtoLink;
      setFormState('success');
      setTimeout(() => setFormState('idle'), 3000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="glass rounded-[3.5rem] border border-white/10 overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2">
            <div className="p-10 md:p-16 lg:p-24 bg-blue-600 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.4em] text-blue-200 mb-8">Connect</h3>
                <h2 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter leading-none">Let's build <br /> together.</h2>
                <div className="space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center"><Mail size={24} /></div>
                    <div className="text-xl font-bold">adufik10@gmail.com</div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center"><Phone size={24} /></div>
                    <div className="text-xl font-bold">+251 933 307 614</div>
                  </div>
                </div>
              </div>
              <div className="mt-16 flex gap-4">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl bg-white/10 hover:bg-white text-white hover:text-blue-600 transition-all flex items-center justify-center">
                  <Github size={24} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl bg-white/10 hover:bg-white text-white hover:text-blue-600 transition-all flex items-center justify-center">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:adufik10@gmail.com" className="w-14 h-14 rounded-2xl bg-white/10 hover:bg-white text-white hover:text-blue-600 transition-all flex items-center justify-center">
                  <Mail size={24} />
                </a>
              </div>
            </div>

            <div className="p-10 md:p-16 lg:p-24 bg-white/[0.02]">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 px-1">Name</label>
                    <input name="name" type="text" placeholder="Your Name" className="w-full bg-white/5 border-b border-white/10 py-4 px-1 outline-none focus:border-blue-500 transition-all placeholder:text-gray-700 font-bold" required />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 px-1">Email</label>
                    <input name="email" type="email" placeholder="Your Email" className="w-full bg-white/5 border-b border-white/10 py-4 px-1 outline-none focus:border-blue-500 transition-all placeholder:text-gray-700 font-bold" required />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 px-1">Message</label>
                  <textarea name="message" rows={4} placeholder="Your Message" className="w-full bg-white/5 border-b border-white/10 py-4 px-1 outline-none focus:border-blue-500 transition-all placeholder:text-gray-700 font-bold resize-none" required />
                </div>
                <button 
                  disabled={formState !== 'idle'}
                  type="submit"
                  className="w-full py-6 rounded-2xl bg-white text-black font-black uppercase tracking-widest text-xs hover:bg-blue-600 hover:text-white transition-all transform active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
                >
                  {formState === 'idle' && <>Send Message <Send size={16} /></>}
                  {formState === 'sending' && <>Preparing Email...</>}
                  {formState === 'success' && <>Message Sent! ✨</>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Vision = () => {
  return (
    <section id="vision" className="py-32 bg-white/2">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h3 className="text-xs font-black text-blue-500 uppercase tracking-[0.3em] mb-6">Future Vision</h3>
        <h2 className="text-4xl md:text-5xl font-black mb-10 tracking-tighter italic text-gray-300">
          "I aim to represent Ethiopian innovation globally, proving that age is just a number when it comes to engineering impactful software."
        </h2>
        <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">— Adonai F., KB Academy Student</p>
      </div>
    </section>
  )
}

const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-3xl font-black tracking-tighter cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            ADONAI<span className="text-blue-500">.</span>
          </div>
          <div className="flex gap-12">
             {['About', 'Work', 'Skills', 'Vision', 'Contact'].map(link => {
               const href = `#${link === 'Work' ? 'projects' : link === 'Contact' ? 'contact' : link.toLowerCase()}`;
               return (
                 <a 
                   key={link} 
                   href={href} 
                   onClick={(e) => scrollToSection(e, href)}
                   className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors"
                 >
                   {link}
                 </a>
               );
             })}
          </div>
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-700">
            &copy; {new Date().getFullYear()} Adonai Fikereselassie — KB Academy
          </p>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Vision />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
