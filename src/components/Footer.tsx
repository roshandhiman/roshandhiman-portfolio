import { motion } from 'framer-motion';
import { Heart, Github, Linkedin, Mail, Terminal, ArrowUp } from 'lucide-react';

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5 bg-dark-900/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Terminal className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                RSD<span className="text-blue-400">.</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Full Stack Developer & AI Engineer passionate about building intelligent systems and innovative applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Navigation</h4>
            <div className="space-y-2">
              {navItems.map((link) => (
                <button
                  key={link}
                  onClick={() => link === 'Home' ? scrollToTop() : scrollTo(link.toLowerCase())}
                  className="block text-gray-500 hover:text-blue-400 text-sm transition-colors duration-200 cursor-pointer text-left"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {['Python', 'OpenCV', 'MediaPipe', 'JavaScript', 'Tailwind', 'React', 'Kali Linux', 'Swift'].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-dark-600/50 border border-white/5 text-gray-500 text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Connect</h4>
            <div className="flex gap-3">
              {[
                { icon: <Github className="w-4 h-4" />, href: 'https://github.com/roshandhiman' },
                { icon: <Linkedin className="w-4 h-4" />, href: 'https://linkedin.com' },
                { icon: <Mail className="w-4 h-4" />, href: 'mailto:roshandhiman@email.com' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-dark-600/50 border border-white/10 flex items-center justify-center text-gray-500 hover:text-blue-400 hover:border-blue-500/30 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm flex items-center gap-1">
            © 2026 Roshanpreet Singh Dhiman. Built with{' '}
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline mx-1" />{' '}
            for technology and innovation.
          </p>

          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-600/50 border border-white/10 text-gray-500 hover:text-blue-400 hover:border-blue-500/20 text-sm transition-all duration-300 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp className="w-4 h-4" />
            Back to Top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
