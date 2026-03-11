'use client'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import dynamic from 'next/dynamic'
import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react'

const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false })

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      {/* Radial glow */}
      <div className="absolute inset-0 z-0 bg-gradient-radial from-accent/5 via-transparent to-transparent" 
           style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,212,255,0.06) 0%, transparent 70%)' }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32">
        <div className="max-w-4xl">
          
          {/* Pre-title tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-8 h-px bg-accent" />
            <span className="font-mono text-accent text-xs tracking-widest uppercase">Available for opportunities</span>
            <span className="w-2 h-2 rounded-full bg-accent3 animate-pulse" />
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-6xl md:text-8xl font-bold leading-[0.9] tracking-tight mb-4"
          >
            <span className="text-text">Muhammad</span>
            <br />
            <span className="text-gradient">Qadeer</span>
          </motion.h1>

          {/* Animated title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="font-display text-xl md:text-3xl text-muted mb-8 h-10"
          >
            <TypeAnimation
              sequence={[
                'AI / Machine Learning Engineer',
                2000,
                'Deep Learning Researcher',
                2000,
                'Computer Vision Specialist',
                2000,
                'Data Scientist',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-accent"
            />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="font-body text-muted text-base md:text-lg max-w-2xl leading-relaxed mb-10"
          >
            Data Science graduate with expertise in multi-modal medical imaging, real-time computer vision, 
            and end-to-end ML pipelines. Built attention-based CNN frameworks achieving{' '}
            <span className="text-accent font-medium">98% accuracy</span> in ASD classification. 
            Delivered 45+ AI projects across healthcare, surveillance, and NLP domains.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap gap-4 mb-14"
          >
            <a
              href="#projects"
              className="group relative px-7 py-3.5 bg-accent text-bg font-display font-semibold text-sm tracking-wide overflow-hidden rounded-sm hover:scale-105 transition-transform duration-300"
            >
              <span className="relative z-10">View Projects</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
            </a>
            <a
              href="/resume.pdf"
              download
              className="group flex items-center gap-2 px-7 py-3.5 border border-accent/40 text-text font-display font-semibold text-sm tracking-wide hover:border-accent hover:bg-accent/5 transition-all duration-300 rounded-sm"
            >
              <Download size={15} className="group-hover:translate-y-0.5 transition-transform" />
              Download CV
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex items-center gap-6"
          >
            {[
              { icon: Github, href: 'https://github.com/QadeerDev', label: 'GitHub' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/qadeerjutt/', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:qadeercontact1211@gmail.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted hover:text-accent transition-colors duration-200 group"
              >
                <Icon size={18} className="group-hover:scale-110 transition-transform" />
                <span className="font-mono text-xs hidden sm:block">{label}</span>
              </a>
            ))}
            <div className="h-px flex-1 max-w-[80px] bg-border" />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown size={18} className="text-muted" />
        </motion.div>
        <span className="font-mono text-[10px] text-muted tracking-widest">SCROLL</span>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg to-transparent z-10" />
    </section>
  )
}
