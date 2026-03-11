'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Send, Github, Linkedin, Mail, Instagram, Facebook, MapPin, CheckCircle2, Loader2 } from 'lucide-react'

const socials = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/QadeerDev', value: '@QadeerDev' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/qadeerjutt/', value: 'qadeerjutt' },
  { icon: Mail, label: 'Email', href: 'mailto:qadeercontact1211@gmail.com', value: 'qadeercontact1211@gmail.com' },
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/qadeerj_21', value: '@qadeerj_21' },
  { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/share/1ZQpSyGgoP/', value: 'Muhammad Qadeer' },
]

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate submission — replace with your email API (e.g. Resend, EmailJS, Formspree)
    await new Promise(r => setTimeout(r, 1500))
    setStatus('sent')
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <section id="contact" ref={ref} className="relative py-32 bg-bg">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="section-number">05. Contact</span>
            <div className="flex-1 h-px bg-border max-w-xs" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="font-body text-muted mt-4 max-w-lg">
            Open to research collaborations, AI engineering roles, and interesting projects. 
            I typically respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="mb-8 flex items-start gap-3">
              <MapPin size={16} className="text-accent mt-0.5 shrink-0" />
              <div>
                <div className="font-body text-sm text-text">Nankana Sahib, Pakistan</div>
                <div className="font-mono text-xs text-muted">+92 346 627 9589</div>
              </div>
            </div>

            <div className="space-y-3">
              {socials.map((social, i) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="flex items-center gap-4 p-4 border border-border hover:border-accent/40 hover:bg-accent/3 transition-all duration-200 rounded-lg group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <Icon size={16} className="text-accent" />
                    </div>
                    <div>
                      <div className="font-body text-xs text-muted">{social.label}</div>
                      <div className="font-mono text-sm text-text">{social.value}</div>
                    </div>
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {(['name', 'email'] as const).map(field => (
                  <div key={field}>
                    <label className="font-mono text-xs text-muted uppercase tracking-widest block mb-2">{field}</label>
                    <input
                      type={field === 'email' ? 'email' : 'text'}
                      required
                      value={form[field]}
                      onChange={e => setForm(p => ({ ...p, [field]: e.target.value }))}
                      placeholder={field === 'email' ? 'you@example.com' : 'Your name'}
                      className="w-full bg-surface border border-border focus:border-accent/60 text-text font-body text-sm px-4 py-3 rounded-lg outline-none transition-colors placeholder:text-muted/40"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="font-mono text-xs text-muted uppercase tracking-widest block mb-2">Subject</label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                  placeholder="Research collaboration, job opportunity..."
                  className="w-full bg-surface border border-border focus:border-accent/60 text-text font-body text-sm px-4 py-3 rounded-lg outline-none transition-colors placeholder:text-muted/40"
                />
              </div>

              <div>
                <label className="font-mono text-xs text-muted uppercase tracking-widest block mb-2">Message</label>
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full bg-surface border border-border focus:border-accent/60 text-text font-body text-sm px-4 py-3 rounded-lg outline-none transition-colors resize-none placeholder:text-muted/40"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending' || status === 'sent'}
                className="w-full flex items-center justify-center gap-2 py-4 bg-accent text-bg font-display font-semibold text-sm tracking-wide rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-70"
              >
                {status === 'idle' && <><Send size={15} /> Send Message</>}
                {status === 'sending' && <><Loader2 size={15} className="animate-spin" /> Sending...</>}
                {status === 'sent' && <><CheckCircle2 size={15} /> Message Sent!</>}
                {status === 'error' && 'Try again'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
