import { motion } from 'framer-motion';
import { useInView } from './useInView';
import { User, Target, Lightbulb, Rocket } from 'lucide-react';

const highlights = [
  {
    icon: <User className="w-5 h-5" />,
    title: 'CS Engineering Student',
    desc: 'Pursuing a degree in Computer Science Engineering with focus on AI & software development.',
    color: 'blue',
  },
  {
    icon: <Target className="w-5 h-5" />,
    title: 'AI & CV Focus',
    desc: 'Specializing in computer vision, hand gesture recognition, and intelligent automation.',
    color: 'purple',
  },
  {
    icon: <Lightbulb className="w-5 h-5" />,
    title: 'Innovation Driven',
    desc: 'Always exploring new technologies and improving skills in ML and system design.',
    color: 'cyan',
  },
  {
    icon: <Rocket className="w-5 h-5" />,
    title: 'Impact Focused',
    desc: 'Building impactful technologies to contribute to the future of AI-powered systems.',
    color: 'green',
  },
];

const colorMap: Record<string, { bg: string; border: string; text: string; shadow: string }> = {
  blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-400', shadow: 'group-hover:shadow-blue-500/10' },
  purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/20', text: 'text-purple-400', shadow: 'group-hover:shadow-purple-500/10' },
  cyan: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', text: 'text-cyan-400', shadow: 'group-hover:shadow-cyan-500/10' },
  green: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', text: 'text-emerald-400', shadow: 'group-hover:shadow-emerald-500/10' },
};

export default function About() {
  const { ref, isInView } = useInView(0.15);

  return (
    <section id="about" className="relative py-24 sm:py-32 dot-pattern" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Get to Know <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="space-y-5 text-gray-400 leading-relaxed text-base sm:text-lg">
              <p>
                I am a <span className="text-white font-medium">Computer Science Engineering</span> student with a strong interest in{' '}
                <span className="text-blue-400 font-medium">Artificial Intelligence</span>,{' '}
                <span className="text-purple-400 font-medium">Computer Vision</span>, and software development.
              </p>
              <p>
                I enjoy building innovative projects that combine AI with real-world applications. My work focuses on developing systems that can interact with humans using technologies like{' '}
                <span className="text-cyan-400 font-medium">hand gesture recognition</span>, computer vision, and intelligent automation.
              </p>
              <p>
                I am always exploring new technologies and improving my skills in software engineering, machine learning, and system design.
              </p>
              <p className="text-white/80 font-medium">
                My goal is to build impactful technologies and contribute to the future of AI-powered software systems.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { num: '15+', label: 'Projects' },
                { num: '25+', label: 'Tech Stacks' },
                { num: '100%', label: 'Passion' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="text-center p-4 rounded-xl bg-dark-700/50 border border-white/5"
                >
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">{stat.num}</div>
                  <div className="text-xs sm:text-sm text-gray-500 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, i) => {
              const c = colorMap[item.color];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className={`group glass-card rounded-2xl p-5 transition-all duration-300 hover:shadow-xl ${c.shadow}`}
                >
                  <div className={`w-10 h-10 rounded-xl ${c.bg} ${c.border} border flex items-center justify-center ${c.text} mb-3`}>
                    {item.icon}
                  </div>
                  <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
