'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, Brain, Eye, BarChart3, Shield, MessageSquare, CreditCard } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Multi-Modal ASD Detection',
    subtitle: 'Deep Learning · Medical Imaging',
    description: 'Attention-based CNN fusion framework integrating sMRI and fMRI for early Autism Spectrum Disorder classification. Achieves 98% accuracy through volumetric preprocessing and feature-level fusion.',
    tech: ['TensorFlow', 'PyTorch', 'sMRI/fMRI', 'Attention CNN'],
    icon: Brain,
    color: '#00d4ff',
    accent: 'rgba(0,212,255,0.1)',
    featured: true,
    github: 'https://github.com/QadeerDev',
    badge: '98% Accuracy',
  },
  {
    id: 2,
    title: 'AI Weapon Detection System',
    subtitle: 'Computer Vision · YOLO',
    description: 'Real-time YOLOv8/YOLOv9-based weapon detection system deployed on IP camera streams. Includes suspicious activity detection and live store monitoring.',
    tech: ['YOLOv8', 'YOLOv9', 'OpenCV', 'Flask'],
    icon: Eye,
    color: '#06ffa5',
    accent: 'rgba(6,255,165,0.1)',
    featured: true,
    github: 'https://github.com/QadeerDev',
    badge: '94% Accuracy',
  },
  {
    id: 3,
    title: 'Global Cardiometabolic Risk Dashboard',
    subtitle: 'Power BI · Data Analytics',
    description: 'Comprehensive Power BI dashboard visualizing global cardiometabolic risk factors with interactive analytics, trend analysis, and regional comparisons.',
    tech: ['Power BI', 'DAX', 'SQL', 'Data Modeling'],
    icon: BarChart3,
    color: '#7c3aed',
    accent: 'rgba(124,58,237,0.1)',
    featured: true,
    github: 'https://github.com/QadeerDev',
    badge: 'Interactive',
  },
  {
    id: 4,
    title: 'PPE Compliance Monitoring',
    subtitle: 'Computer Vision · Safety AI',
    description: 'Real-time PPE compliance monitoring system using deep learning to detect safety violations in industrial environments.',
    tech: ['YOLOv8', 'OpenCV', 'Python', 'REST API'],
    icon: Shield,
    color: '#00d4ff',
    accent: 'rgba(0,212,255,0.08)',
    featured: false,
    github: 'https://github.com/QadeerDev',
  },
  {
    id: 5,
    title: 'Banking Chatbot (NLP)',
    subtitle: 'Natural Language Processing',
    description: 'Production-ready banking chatbot using Flask and Random Forest with intent matching, keyword extraction, and conditional branching.',
    tech: ['Flask', 'Random Forest', 'TF-IDF', 'Python'],
    icon: MessageSquare,
    color: '#06ffa5',
    accent: 'rgba(6,255,165,0.08)',
    featured: false,
    github: 'https://github.com/QadeerDev',
  },
  {
    id: 6,
    title: 'Credit Card Fraud Detection',
    subtitle: 'Machine Learning · FinTech',
    description: 'ML model using SMOTE, feature scaling, and precision-recall optimization to minimize false negatives in fraud detection.',
    tech: ['Scikit-learn', 'SMOTE', 'XGBoost', 'Random Forest'],
    icon: CreditCard,
    color: '#7c3aed',
    accent: 'rgba(124,58,237,0.08)',
    featured: false,
    github: 'https://github.com/QadeerDev',
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0], index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const Icon = project.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`relative group cursor-default ${project.featured ? 'col-span-1 lg:col-span-1' : ''}`}
    >
      <div
        className="h-full gradient-border rounded-xl p-6 card-hover relative overflow-hidden"
        style={{ background: '#080f18' }}
      >
        {/* Background glow on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"
          style={{ background: `radial-gradient(ellipse at top left, ${project.accent}, transparent 70%)` }}
        />

        {/* Badge */}
        {project.badge && (
          <div className="absolute top-4 right-4">
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full"
              style={{ background: project.accent, color: project.color, border: `1px solid ${project.color}30` }}>
              {project.badge}
            </span>
          </div>
        )}

        {/* Icon */}
        <div className="relative z-10 mb-5">
          <div
            className="w-12 h-12 rounded-lg flex items-center justify-center"
            style={{ background: project.accent, border: `1px solid ${project.color}30` }}
          >
            <Icon size={22} style={{ color: project.color }} />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <div className="font-mono text-xs mb-1" style={{ color: project.color }}>{project.subtitle}</div>
          <h3 className="font-display text-lg font-bold text-text mb-3 group-hover:text-white transition-colors">
            {project.title}
          </h3>
          <p className="font-body text-sm text-muted leading-relaxed mb-5">{project.description}</p>

          {/* Tech pills */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tech.map(t => (
              <span key={t} className="font-mono text-[10px] px-2 py-0.5 border border-border text-muted rounded-sm">
                {t}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs text-muted hover:text-accent transition-colors"
            >
              <Github size={13} /> Code
            </a>
          </div>
        </div>

        {/* Bottom line accent */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
        />
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="projects" ref={ref} className="relative py-32 bg-bg">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="section-number">03. Projects</span>
            <div className="flex-1 h-px bg-border max-w-xs" />
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text">
              Featured <span className="text-gradient">Work</span>
            </h2>
            <a
              href="https://github.com/QadeerDev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-mono text-sm text-muted hover:text-accent transition-colors"
            >
              View all on GitHub <ExternalLink size={13} />
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Research Publications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20"
        >
          <h3 className="font-display text-2xl font-bold text-text mb-8">
            Research <span className="text-accent">Publications</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                title: 'Attention-Based Multi-Modal Deep Learning Framework for Neurodevelopmental Disorder Detection',
                venue: 'IEEE International Conference on AI in Healthcare (2026)',
                status: 'Under Review',
                color: '#00d4ff',
              },
              {
                title: 'Uncertainty-Aware Deep Learning for Risk-Based Decision Support in Visual Surveillance Systems',
                venue: 'IEEE/CVF CVPR (2026)',
                status: 'Under Review',
                color: '#7c3aed',
              },
            ].map((paper, i) => (
              <div key={i} className="gradient-border rounded-xl p-6 relative overflow-hidden" style={{ background: '#080f18' }}>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded-full"
                    style={{ background: `${paper.color}15`, color: paper.color, border: `1px solid ${paper.color}30` }}>
                    {paper.status}
                  </span>
                </div>
                <h4 className="font-display text-base font-semibold text-text mb-2 leading-snug">{paper.title}</h4>
                <p className="font-mono text-xs text-muted">{paper.venue}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
