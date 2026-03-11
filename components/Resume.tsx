'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Download, Eye, Award, BookOpen, Briefcase } from 'lucide-react'

const timeline = [
  {
    type: 'work',
    icon: Briefcase,
    date: 'Dec 2024 – Present',
    title: 'Freelance AI Developer',
    org: 'Fiverr (Remote)',
    desc: '45+ AI/ML projects across healthcare, surveillance, and NLP. YOLOv8-based detection systems, predictive analytics, and NLP pipelines.',
    color: '#00d4ff',
  },
  {
    type: 'work',
    icon: Briefcase,
    date: 'Sep 2025 – Jan 2026',
    title: 'AI Lab Instructor',
    org: 'GIFT University',
    desc: 'Led undergraduate AI laboratory sessions on Python, Scikit-learn, and ML fundamentals.',
    color: '#06ffa5',
  },
  {
    type: 'work',
    icon: Briefcase,
    date: 'Sep 2024 – Feb 2025',
    title: 'NLP & ML Intern',
    org: 'CodexCue Software Solution',
    desc: 'Built production NLP pipelines, chatbots, sentiment analysis, and keyword extraction systems. Improved model performance ~12%.',
    color: '#7c3aed',
  },
  {
    type: 'work',
    icon: Briefcase,
    date: 'May 2024 – Oct 2024',
    title: 'Computer Vision Research Assistant',
    org: 'GIFT University',
    desc: 'Collaborated on medical imaging research. Evaluated ResNet variants and custom CNNs for generalization.',
    color: '#00d4ff',
  },
  {
    type: 'edu',
    icon: BookOpen,
    date: 'Dec 2021 – Aug 2025',
    title: 'BSc (Hons) Data Science',
    org: 'GIFT University — CGPA: 3.53/4.0',
    desc: 'Thesis: Deep Learning Based Multi-Modal ASD Detection using sMRI & fMRI Fusion. Gold Medalist.',
    color: '#06ffa5',
  },
]

const certifications = [
  { name: 'Machine Learning Specialization', issuer: 'DeepLearning.AI', year: '2024' },
  { name: 'Deep Learning Specialization', issuer: 'DeepLearning.AI', year: '2024' },
  { name: 'Google Data Analytics Professional', issuer: 'Google', year: '2024' },
  { name: 'IBM Data Science Professional', issuer: 'IBM', year: '2024' },
  { name: 'NLP Specialization', issuer: 'DeepLearning.AI', year: '2025' },
  { name: 'Microsoft Power BI Data Analyst', issuer: 'Microsoft', year: '2025' },
]

export default function Resume() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="resume" ref={ref} className="relative py-32 bg-surface">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="section-number">04. Resume</span>
            <div className="flex-1 h-px bg-border max-w-xs" />
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text">
              Experience &amp; <span className="text-gradient">Education</span>
            </h2>
            <div className="flex gap-3">
              <a
                href="/resume.pdf"
                download
                className="flex items-center gap-2 px-5 py-2.5 bg-accent text-bg font-display text-sm font-semibold hover:bg-accent/90 transition-colors rounded-sm"
              >
                <Download size={14} /> Download CV
              </a>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />

              {timeline.map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    className="relative pl-14 pb-10"
                  >
                    {/* Icon dot */}
                    <div
                      className="absolute left-0 top-0 w-10 h-10 rounded-full border border-border flex items-center justify-center"
                      style={{ background: `${item.color}15` }}
                    >
                      <Icon size={15} style={{ color: item.color }} />
                    </div>

                    <div className="gradient-border rounded-lg p-5" style={{ background: '#080f18' }}>
                      <div className="font-mono text-xs mb-1" style={{ color: item.color }}>{item.date}</div>
                      <h4 className="font-display text-base font-bold text-text mb-0.5">{item.title}</h4>
                      <div className="font-body text-sm text-muted mb-3">{item.org}</div>
                      <p className="font-body text-sm text-muted/80 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Certifications + Achievements */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="font-display text-xl font-bold text-text mb-6 flex items-center gap-2">
                <Award size={18} className="text-accent" /> Certifications
              </h3>
              <div className="space-y-3 mb-12">
                {certifications.map((cert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.07 }}
                    className="p-4 border border-border hover:border-accent/40 transition-colors rounded-lg"
                  >
                    <div className="font-body text-sm text-text mb-0.5">{cert.name}</div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-muted">{cert.issuer}</span>
                      <span className="font-mono text-xs text-accent">{cert.year}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* IELTS */}
              <h3 className="font-display text-xl font-bold text-text mb-6">Language Scores</h3>
              <div className="gradient-border rounded-lg p-5" style={{ background: '#080f18' }}>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display font-bold text-text">IELTS</span>
                  <span className="font-mono text-accent font-bold text-xl">6.5</span>
                </div>
                {[
                  { skill: 'Listening', score: 7.0 },
                  { skill: 'Reading', score: 6.5 },
                  { skill: 'Writing', score: 6.5 },
                  { skill: 'Speaking', score: 6.5 },
                ].map(item => (
                  <div key={item.skill} className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
                    <span className="font-body text-sm text-muted">{item.skill}</span>
                    <span className="font-mono text-sm text-text">{item.score}</span>
                  </div>
                ))}
                <div className="mt-3 font-mono text-xs text-muted text-center">CEFR Level B2</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
