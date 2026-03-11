'use client'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Instagram, Facebook } from 'lucide-react'

const socials = [
  { icon: Github, href: 'https://github.com/QadeerDev' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/qadeerjutt/' },
  { icon: Mail, href: 'mailto:qadeercontact1211@gmail.com' },
  { icon: Instagram, href: 'https://www.instagram.com/qadeerj_21' },
  { icon: Facebook, href: 'https://www.facebook.com/share/1ZQpSyGgoP/' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-border py-10 bg-bg">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="font-display font-bold text-xl">
          MQ<span className="text-accent">.</span>
        </div>

        <p className="font-mono text-xs text-muted text-center">
          Designed & Built by Muhammad Qadeer — {new Date().getFullYear()}
        </p>

        <div className="flex items-center gap-4">
          {socials.map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-accent transition-colors"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
