import { motion } from 'framer-motion';
import { useInView } from './useInView';
import { Code, Globe, Brain, Wrench, Shield, Database, Cpu, Terminal, Layers, Smartphone } from 'lucide-react';

interface Skill {
  name: string;
  level: number;
  icon?: string;
}

interface Category {
  title: string;
  icon: React.ReactNode;
  color: string;
  skills: Skill[];
}

const skillCategories: Category[] = [
  {
    title: 'Programming Languages',
    icon: <Code className="w-5 h-5" />,
    color: 'blue',
    skills: [
      { name: 'Python', level: 95, icon: '🐍' },
      { name: 'JavaScript', level: 88, icon: '⚡' },
      { name: 'Java', level: 80, icon: '☕' },
      { name: 'Swift', level: 72, icon: '🍎' },
      { name: 'C', level: 78, icon: '⚙️' },
      { name: 'TypeScript', level: 75, icon: '📘' },
    ],
  },
  {
    title: 'Web Development',
    icon: <Globe className="w-5 h-5" />,
    color: 'purple',
    skills: [
      { name: 'HTML5', level: 95, icon: '🌐' },
      { name: 'CSS3', level: 90, icon: '🎨' },
      { name: 'Tailwind CSS', level: 88, icon: '💨' },
      { name: 'React.js', level: 85, icon: '⚛️' },
      { name: 'Node.js', level: 82, icon: '🟢' },
      { name: 'Express.js', level: 80, icon: '🚀' },
      { name: 'Streamlit', level: 78, icon: '📊' },
    ],
  },
  {
    title: 'AI & Computer Vision',
    icon: <Brain className="w-5 h-5" />,
    color: 'cyan',
    skills: [
      { name: 'OpenCV', level: 92, icon: '👁️' },
      { name: 'MediaPipe', level: 90, icon: '🖐️' },
      { name: 'Computer Vision', level: 88, icon: '📷' },
      { name: 'Machine Learning', level: 82, icon: '🤖' },
      { name: 'Deep Learning', level: 75, icon: '🧠' },
      { name: 'TensorFlow', level: 72, icon: '📐' },
    ],
  },
  {
    title: 'MERN Stack',
    icon: <Layers className="w-5 h-5" />,
    color: 'green',
    skills: [
      { name: 'MongoDB', level: 82, icon: '🍃' },
      { name: 'Express.js', level: 80, icon: '🚂' },
      { name: 'React.js', level: 85, icon: '⚛️' },
      { name: 'Node.js', level: 82, icon: '💚' },
      { name: 'REST APIs', level: 85, icon: '🔗' },
      { name: 'Next.js', level: 70, icon: '▲' },
    ],
  },
  {
    title: 'Cybersecurity',
    icon: <Shield className="w-5 h-5" />,
    color: 'red',
    skills: [
      { name: 'Kali Linux', level: 85, icon: '🐉' },
      { name: 'Penetration Testing', level: 78, icon: '🔓' },
      { name: 'Network Security', level: 76, icon: '🛡️' },
      { name: 'Ethical Hacking', level: 80, icon: '🎯' },
      { name: 'Vulnerability Analysis', level: 74, icon: '🔍' },
      { name: 'Wireshark', level: 72, icon: '🦈' },
    ],
  },
  {
    title: 'Databases & Backend',
    icon: <Database className="w-5 h-5" />,
    color: 'orange',
    skills: [
      { name: 'MongoDB', level: 82, icon: '🍃' },
      { name: 'MySQL', level: 78, icon: '🐬' },
      { name: 'Firebase', level: 75, icon: '🔥' },
      { name: 'PostgreSQL', level: 70, icon: '🐘' },
      { name: 'API Integration', level: 85, icon: '🔌' },
    ],
  },
  {
    title: 'Tools & DevOps',
    icon: <Wrench className="w-5 h-5" />,
    color: 'yellow',
    skills: [
      { name: 'Git & GitHub', level: 92, icon: '🐙' },
      { name: 'Linux', level: 88, icon: '🐧' },
      { name: 'Docker', level: 70, icon: '🐳' },
      { name: 'VS Code', level: 95, icon: '💻' },
      { name: 'Virtual Environments', level: 82, icon: '📦' },
      { name: 'Bash Scripting', level: 78, icon: '📜' },
    ],
  },
  {
    title: 'Mobile & Other',
    icon: <Smartphone className="w-5 h-5" />,
    color: 'pink',
    skills: [
      { name: 'Swift (iOS)', level: 72, icon: '📱' },
      { name: 'React Native', level: 68, icon: '📲' },
      { name: 'Figma', level: 70, icon: '🎭' },
      { name: 'Streamlit', level: 78, icon: '🌊' },
      { name: 'Jupyter Notebook', level: 88, icon: '📓' },
    ],
  },
];

const colorStyles: Record<string, { gradient: string; bg: string; border: string; text: string; bar: string; glow: string; tag: string }> = {
  blue: {
    gradient: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    text: 'text-blue-400',
    bar: 'bg-gradient-to-r from-blue-600 via-blue-400 to-cyan-400',
    glow: 'shadow-blue-500/20',
    tag: 'bg-blue-500/15 text-blue-300 border-blue-500/20',
  },
  purple: {
    gradient: 'from-purple-500 to-purple-600',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    text: 'text-purple-400',
    bar: 'bg-gradient-to-r from-purple-600 via-purple-400 to-pink-400',
    glow: 'shadow-purple-500/20',
    tag: 'bg-purple-500/15 text-purple-300 border-purple-500/20',
  },
  cyan: {
    gradient: 'from-cyan-500 to-cyan-600',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/30',
    text: 'text-cyan-400',
    bar: 'bg-gradient-to-r from-cyan-600 via-cyan-400 to-teal-400',
    glow: 'shadow-cyan-500/20',
    tag: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/20',
  },
  green: {
    gradient: 'from-emerald-500 to-emerald-600',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    text: 'text-emerald-400',
    bar: 'bg-gradient-to-r from-emerald-600 via-emerald-400 to-green-400',
    glow: 'shadow-emerald-500/20',
    tag: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20',
  },
  red: {
    gradient: 'from-red-500 to-red-600',
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    text: 'text-red-400',
    bar: 'bg-gradient-to-r from-red-600 via-red-400 to-orange-400',
    glow: 'shadow-red-500/20',
    tag: 'bg-red-500/15 text-red-300 border-red-500/20',
  },
  orange: {
    gradient: 'from-orange-500 to-orange-600',
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/30',
    text: 'text-orange-400',
    bar: 'bg-gradient-to-r from-orange-600 via-orange-400 to-amber-400',
    glow: 'shadow-orange-500/20',
    tag: 'bg-orange-500/15 text-orange-300 border-orange-500/20',
  },
  yellow: {
    gradient: 'from-yellow-500 to-yellow-600',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/30',
    text: 'text-yellow-400',
    bar: 'bg-gradient-to-r from-yellow-600 via-yellow-400 to-amber-300',
    glow: 'shadow-yellow-500/20',
    tag: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/20',
  },
  pink: {
    gradient: 'from-pink-500 to-pink-600',
    bg: 'bg-pink-500/10',
    border: 'border-pink-500/30',
    text: 'text-pink-400',
    bar: 'bg-gradient-to-r from-pink-600 via-pink-400 to-rose-400',
    glow: 'shadow-pink-500/20',
    tag: 'bg-pink-500/15 text-pink-300 border-pink-500/20',
  },
};

// All unique skills as tags for the floating banner
const allTechTags = [
  'Python', 'JavaScript', 'Java', 'Swift', 'C', 'TypeScript',
  'HTML5', 'CSS3', 'Tailwind CSS', 'React.js', 'Node.js', 'Express.js',
  'OpenCV', 'MediaPipe', 'Computer Vision', 'Machine Learning', 'TensorFlow',
  'MongoDB', 'MySQL', 'Firebase', 'PostgreSQL',
  'Kali Linux', 'Penetration Testing', 'Ethical Hacking', 'Network Security',
  'Git', 'GitHub', 'Docker', 'Linux', 'Bash', 'VS Code',
  'Streamlit', 'Next.js', 'REST APIs', 'Jupyter', 'React Native', 'Figma',
  'Deep Learning', 'Wireshark', 'MERN Stack', 'iOS Development',
];

export default function Skills() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="skills" className="relative py-24 sm:py-32" ref={ref}>
      {/* Background effects */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/3 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-4">
            <Terminal className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" />
            My Tech Arsenal
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-500 text-base sm:text-lg">
            From AI & Computer Vision to Full Stack Development and Cybersecurity — here's everything I work with.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Scrolling Tech Tags Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mb-16 overflow-hidden py-4"
        >
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0a0a0f] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0a0a0f] to-transparent z-10 pointer-events-none" />
          
          <div className="flex gap-3 animate-scroll-left">
            {[...allTechTags, ...allTechTags].map((tag, i) => (
              <span
                key={`${tag}-${i}`}
                className="flex-shrink-0 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-gray-300 text-sm font-medium hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-cyan-300 transition-all duration-300 cursor-default whitespace-nowrap"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12"
        >
          {[
            { label: 'Technologies', value: '50+', icon: <Cpu className="w-5 h-5" />, color: 'text-blue-400' },
            { label: 'Categories', value: '10+', icon: <Layers className="w-5 h-5" />, color: 'text-purple-400' },
            { label: 'AI/ML Tools', value: '12+', icon: <Brain className="w-5 h-5" />, color: 'text-cyan-400' },
            { label: 'Security Tools', value: '8+', icon: <Shield className="w-5 h-5" />, color: 'text-red-400' },
          ].map((stat) => (
            <div key={stat.label} className="glass-card rounded-xl p-4 text-center group hover:border-white/20 transition-all duration-300">
              <div className={`${stat.color} mb-2 flex justify-center group-hover:scale-110 transition-transform`}>{stat.icon}</div>
              <div className="text-2xl font-bold text-white font-mono">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Skill Categories Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {skillCategories.map((category, catIdx) => {
            const c = colorStyles[category.color];
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: catIdx * 0.08 }}
                className={`glass-card rounded-2xl p-5 sm:p-6 transition-all duration-500 hover:shadow-lg ${c.glow} group relative overflow-hidden`}
              >
                {/* Hover glow effect */}
                <div className={`absolute -top-20 -right-20 w-40 h-40 ${c.bg} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Category Header */}
                <div className="flex items-center gap-3 mb-5 relative">
                  <div className={`w-10 h-10 rounded-xl ${c.bg} ${c.border} border flex items-center justify-center ${c.text} group-hover:scale-110 transition-transform duration-300`}>
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{category.title}</h3>
                    <p className="text-xs text-gray-500">{category.skills.length} skills</p>
                  </div>
                </div>

                {/* Skills */}
                <div className="space-y-3 relative">
                  {category.skills.map((skill, skillIdx) => (
                    <div key={skill.name} className="group/skill">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-300 flex items-center gap-2">
                          <span className="text-base">{skill.icon}</span>
                          {skill.name}
                        </span>
                        <span className={`text-xs font-mono font-bold ${c.text} opacity-0 group-hover/skill:opacity-100 transition-opacity`}>
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{
                            duration: 1.2,
                            delay: catIdx * 0.08 + skillIdx * 0.06 + 0.3,
                            ease: [0.25, 0.46, 0.45, 0.94],
                          }}
                          className={`h-full rounded-full ${c.bar} relative`}
                        >
                          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-lg opacity-0 group-hover/skill:opacity-100 transition-opacity" />
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tags row at bottom */}
                <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-white/5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-medium border ${c.tag}`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 text-sm mb-4">Always learning, always building.</p>
          <div className="flex flex-wrap justify-center gap-2">
            {['🐍 Python', '⚛️ React', '👁️ OpenCV', '🐉 Kali Linux', '☕ Java', '🍎 Swift', '💨 Tailwind', '🖐️ MediaPipe', '🌊 Streamlit', '🍃 MongoDB'].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-xs font-medium hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-300 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
