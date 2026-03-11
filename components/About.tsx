'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const skills = [
  { name: 'Machine Learning', level: 92, color: '#00d4ff' },
  { name: 'Deep Learning', level: 90, color: '#7c3aed' },
  { name: 'Computer Vision', level: 88, color: '#06ffa5' },
  { name: 'Python', level: 95, color: '#00d4ff' },
  { name: 'Data Analytics', level: 87, color: '#7c3aed' },
  { name: 'NLP', level: 82, color: '#06ffa5' },
]

const tools = [
  'TensorFlow', 'PyTorch', 'Scikit-learn', 'OpenCV',
  'YOLOv8', 'Flask', 'Power BI', 'SQL',
  'Pandas', 'NumPy', 'Matplotlib', 'React Three Fiber',
]

const stats = [
  { value: '98%', label: 'ASD Model Accuracy' },
  { value: '45+', label: 'AI Projects Delivered' },
  { value: '3.53', label: 'CGPA / 4.0' },
  { value: '2', label: 'Research Papers' },
]

function SkillBar({ name, level, color, index }: { name: string, level: number, color: string, index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true })

  return (
    <div ref={ref} className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="font-body text-sm text-text">{name}</span>
        <span className="font-mono text-xs text-muted">{level}%</span>
      </div>
      <div className="h-1 bg-border rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ background: `linear-gradient(90deg, ${color}88, ${color})` }}
          className="h-full rounded-full relative"
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
               style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
        </motion.div>
      </div>
    </div>
  )
}

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" ref={ref} className="relative py-32 bg-bg">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="section-number">02. About</span>
            <div className="flex-1 h-px bg-border max-w-xs" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text">
            Who I <span className="text-gradient">Am</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Bio + Stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="font-body text-muted leading-relaxed mb-6 text-base">
              I'm a Data Science graduate from GIFT University, Pakistan, with a deep focus on building 
              interpretable and statistically grounded AI systems. My work lives at the intersection of 
              <span className="text-accent"> medical imaging</span>, real-time computer vision, and 
              probabilistic machine learning.
            </p>
            <p className="font-body text-muted leading-relaxed mb-6 text-base">
              My thesis developed an attention-based CNN fusion framework for Autism Spectrum Disorder 
              classification using multi-modal MRI data — achieving 98% accuracy. I've also delivered 
              45+ freelance AI projects spanning healthcare, surveillance, NLP, and predictive analytics.
            </p>
            <p className="font-body text-muted leading-relaxed mb-12 text-base">
              I hold a Gold Medal as the top graduate in my batch and have two papers under review at 
              prestigious IEEE/CVPR venues. Currently seeking research or engineering roles where I can 
              push the boundaries of applied AI.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="gradient-border rounded-lg p-5 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-accent/5 rounded-full blur-xl" />
                  <div className="font-display text-3xl font-bold text-accent mb-1">{stat.value}</div>
                  <div className="font-body text-xs text-muted">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="font-display text-xl font-semibold text-text mb-8">Core Competencies</h3>
            {skills.map((skill, i) => (
              <SkillBar key={skill.name} {...skill} index={i} />
            ))}

            {/* Tech stack pills */}
            <h3 className="font-display text-lg font-semibold text-text mt-10 mb-5">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {tools.map((tool, i) => (
                <motion.span
                  key={tool}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.6 + i * 0.04 }}
                  className="font-mono text-xs px-3 py-1.5 border border-border text-muted hover:border-accent hover:text-accent transition-all duration-200 rounded-sm cursor-default"
                >
                  {tool}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
