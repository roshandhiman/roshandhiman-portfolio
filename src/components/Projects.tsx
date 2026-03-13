import { motion } from 'framer-motion';
import { useInView } from './useInView';
import { ExternalLink, Gamepad2, Puzzle, PenTool, Sparkles, Check } from 'lucide-react';

const projects = [
  {
    title: 'AI Hand Gesture Shooter Game',
    subtitle: 'AI-Powered Gaming Experience',
    description:
      'An AI-powered game that uses computer vision and hand gesture recognition to control gameplay. The system detects hand movements using a webcam and translates gestures into in-game actions, allowing users to play without a keyboard or mouse.',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'Computer Vision'],
    features: ['Real-time hand tracking', 'Gesture-based shooting system', 'Interactive gameplay'],
    icon: <Gamepad2 className="w-6 h-6" />,
    color: 'blue',
    accent: 'from-blue-600 to-cyan-500',
  },
  {
    title: 'Hand Gesture Puzzle Game',
    subtitle: 'Gesture-Controlled Puzzle Experience',
    description:
      'A computer vision-based puzzle game where players solve puzzles using hand gestures instead of traditional controls. The game uses MediaPipe hand tracking to detect finger movements and translate them into puzzle interactions.',
    technologies: ['Python', 'OpenCV', 'MediaPipe'],
    features: ['Gesture-based interaction', 'Real-time detection', 'Interactive puzzle mechanics'],
    icon: <Puzzle className="w-6 h-6" />,
    color: 'purple',
    accent: 'from-purple-600 to-pink-500',
  },
  {
    title: 'Computer Vision Drawing System',
    subtitle: 'AI-Powered Drawing Tool',
    description:
      'A system that allows users to draw on the screen using their hand gestures detected through a webcam. This project demonstrates the use of AI-powered gesture recognition for human-computer interaction.',
    technologies: ['Python', 'OpenCV', 'MediaPipe'],
    features: ['Real-time hand tracking', 'Virtual drawing system', 'AI gesture recognition'],
    icon: <PenTool className="w-6 h-6" />,
    color: 'cyan',
    accent: 'from-cyan-500 to-emerald-500',
  },
];

const colorClasses: Record<string, { bg: string; border: string; text: string; tag: string; iconBg: string }> = {
  blue: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    text: 'text-blue-400',
    tag: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    iconBg: 'from-blue-600 to-cyan-500',
  },
  purple: {
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
    text: 'text-purple-400',
    tag: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    iconBg: 'from-purple-600 to-pink-500',
  },
  cyan: {
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
    text: 'text-cyan-400',
    tag: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    iconBg: 'from-cyan-500 to-emerald-500',
  },
};

export default function Projects() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="projects" className="relative py-24 sm:py-32 dot-pattern" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-4">
            My Projects
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Featured <span className="gradient-text">Work</span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-500 text-base sm:text-lg">
            Explore my projects combining AI, computer vision, and creative problem-solving.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, idx) => {
            const c = colorClasses[project.color];
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: idx * 0.2 }}
                className="glass-card rounded-2xl overflow-hidden transition-all duration-500 group"
              >
                <div className="grid lg:grid-cols-5 gap-0">
                  {/* Project visual */}
                  <div className={`lg:col-span-2 p-8 sm:p-10 flex flex-col items-center justify-center bg-gradient-to-br ${project.accent} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-4 left-4 w-24 h-24 border border-white/20 rounded-full" />
                      <div className="absolute bottom-8 right-8 w-16 h-16 border border-white/20 rounded-lg rotate-45" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-white/10 rounded-full" />
                    </div>
                    <div className="relative z-10 text-center">
                      <motion.div
                        className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white mb-4 mx-auto"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        {project.icon}
                      </motion.div>
                      <div className="flex items-center justify-center gap-2 text-white/60 text-sm">
                        <Sparkles className="w-4 h-4" />
                        <span>{project.subtitle}</span>
                      </div>
                    </div>
                  </div>

                  {/* Project info */}
                  <div className="lg:col-span-3 p-6 sm:p-8 lg:p-10">
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed mb-5 text-sm sm:text-base">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className={`px-3 py-1 rounded-lg text-xs font-medium border ${c.tag}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Features */}
                    <div className="space-y-2">
                      {project.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <Check className={`w-4 h-4 ${c.text} flex-shrink-0`} />
                          <span className="text-gray-400 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-5 border-t border-white/5">
                      <a
                        href="https://github.com/roshandhiman"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 ${c.text} text-sm font-medium hover:underline`}
                      >
                        <ExternalLink className="w-4 h-4" />
                        View on GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
