import { motion } from 'framer-motion';
import { useInView } from './useInView';
import { Briefcase, Brain, Eye, Zap, Github, ArrowUpRight } from 'lucide-react';

export default function Experience() {
  const { ref, isInView } = useInView(0.15);

  return (
    <section id="experience" className="relative py-24 sm:py-32" ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-4">
            Experience
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            My <span className="gradient-text">Journey</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Experience Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass-card rounded-2xl p-6 sm:p-8 transition-all duration-300"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">AI & Computer Vision Developer</h3>
                <p className="text-blue-400 text-sm font-medium mt-1">Personal Projects & Research</p>
                <p className="text-gray-500 text-xs mt-1">Ongoing</p>
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed mb-6">
              Developed multiple projects using Python, OpenCV, and MediaPipe to explore real-time computer vision applications.
              Focused on building interactive systems that combine AI, gesture recognition, and user interaction.
            </p>

            <div className="space-y-3">
              {[
                { icon: <Eye className="w-4 h-4" />, text: 'Real-time object detection', color: 'blue' },
                { icon: <Brain className="w-4 h-4" />, text: 'Gesture recognition systems', color: 'purple' },
                { icon: <Zap className="w-4 h-4" />, text: 'AI-based interactive applications', color: 'cyan' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 p-3 rounded-lg bg-dark-700/50 border border-white/5">
                  <div className={`text-${item.color === 'blue' ? 'blue' : item.color === 'purple' ? 'purple' : 'cyan'}-400`}>
                    {item.icon}
                  </div>
                  <span className="text-gray-300 text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* GitHub Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="glass-card rounded-2xl p-6 sm:p-8 transition-all duration-300 flex flex-col"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center flex-shrink-0 border border-white/10">
                <Github className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">GitHub Portfolio</h3>
                <p className="text-emerald-400 text-sm font-medium mt-1">Open Source & Projects</p>
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed mb-6">
              My GitHub showcases projects focused on AI, computer vision, and software development.
              Each repository demonstrates problem-solving skills, clean code practices, and experimentation with new technologies.
            </p>

            {/* GitHub stats mock */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { label: 'Repositories', icon: '📂' },
                { label: 'AI Projects', icon: '🤖' },
                { label: 'Languages', icon: '💻' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-3 rounded-xl bg-dark-700/50 border border-white/5"
                >
                  <div className="text-xl mb-1">{stat.icon}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Contribution graph mock */}
            <div className="p-4 rounded-xl bg-dark-700/50 border border-white/5 mb-6">
              <div className="text-xs text-gray-500 mb-3 font-medium">Contribution Activity</div>
              <div className="grid grid-cols-12 gap-1">
                {Array.from({ length: 48 }).map((_, i) => {
                  const intensity = Math.random();
                  let bg = 'bg-dark-500/50';
                  if (intensity > 0.7) bg = 'bg-emerald-500/70';
                  else if (intensity > 0.4) bg = 'bg-emerald-500/40';
                  else if (intensity > 0.2) bg = 'bg-emerald-500/20';
                  return (
                    <div
                      key={i}
                      className={`aspect-square rounded-sm ${bg}`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="mt-auto">
              <motion.a
                href="https://github.com/roshandhiman"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 w-full py-3.5 bg-dark-600/50 border border-white/10 rounded-xl text-white font-medium hover:border-emerald-500/30 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Github className="w-5 h-5" />
                github.com/roshandhiman
                <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-emerald-400 transition-colors" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
