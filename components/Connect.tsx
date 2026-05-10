'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const links = [
  {
    label: 'GitHub',
    sublabel: 'experiments & code',
    href: 'https://github.com/twisha06',
    char: '{ }',
    color: '#c8f169',
    desc: 'RAG systems, ML experiments, automation explorations',
  },
  {
    label: 'LinkedIn',
    sublabel: 'thoughts & presence',
    href: 'https://www.linkedin.com/in/twishavyas/',
    char: '/in',
    color: '#a8d8ea',
    desc: 'Startup curiosity, AI perspectives, professional work',
  },
  {
    label: 'Email',
    sublabel: 'direct conversations',
    href: 'mailto:twishavyas0610@gmail.com',
    char: '@',
    color: '#f0b429',
    desc: 'Opportunities, collaborations, interesting problems',
  },
]

export default function Connect() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="connect" className="relative py-28 px-6 overflow-hidden" ref={ref}>
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-accent/3 filter blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="num-label">007 — CONNECT</span>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </motion.div>

        {/* Big CTA */}
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl text-bright leading-[0.9] tracking-tight mb-6"
          >
            Let&apos;s think
            <br />
            <span className="italic text-muted-fg">together.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-fg text-lg max-w-xl leading-relaxed"
          >
            I&apos;m always open to conversations about AI systems, ambitious projects, 
            startup ecosystems, or anything at the intersection of technology and human behavior. 
            If you&apos;re building something interesting — reach out.
          </motion.p>
        </div>

        {/* Contact cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-20">
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 + 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="group relative border border-border rounded-2xl p-7 hover:border-border-bright transition-all duration-500 overflow-hidden card-glow"
            >
              {/* Top glow on hover */}
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${link.color}60, transparent)` }}
              />

              <div className="space-y-5">
                {/* Symbol */}
                <span
                  className="font-mono text-2xl font-300 block transition-colors duration-300 group-hover:text-opacity-100"
                  style={{ color: link.color + '60' }}
                >
                  {link.char}
                </span>

                {/* Labels */}
                <div>
                  <p className="font-body font-600 text-xl text-bright mb-1">{link.label}</p>
                  <p className="font-mono text-xs text-muted tracking-wide">{link.sublabel}</p>
                </div>

                <p className="text-muted-fg text-[13px] leading-relaxed">{link.desc}</p>

                {/* Arrow */}
                <div className="flex items-center gap-2 text-xs font-mono opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-1 group-hover:translate-y-0"
                  style={{ color: link.color }}
                >
                  open →
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="border-t border-border pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl text-bright">tv.</span>
            <div className="h-4 w-px bg-border" />
            <span className="font-mono text-xs text-muted">Twisha Vyas — AI Systems Builder</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="font-mono text-xs text-muted">
              © {new Date().getFullYear()}
            </span>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-slow" />
              <span className="font-mono text-xs text-muted-fg">available for opportunities</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
