'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const roles = [
  'AI systems thinker.',
  'RAG pipeline builder.',
  'startup-obsessed.',
  'product psychologist.',
  'deep diver.',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const current = roles[roleIndex]
    const speed = isDeleting ? 40 : 80

    if (!isDeleting && displayed === current) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 2200)
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    } else {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(
          isDeleting ? current.slice(0, displayed.length - 1) : current.slice(0, displayed.length + 1)
        )
      }, speed)
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [displayed, isDeleting, roleIndex])

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-24 pb-16 overflow-hidden">
      {/* Background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      {/* Grid background */}
      <div className="grid-bg absolute inset-0 opacity-40" />

      {/* Floating badge */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute top-32 right-6 md:right-20 hidden md:flex items-center gap-2 border border-border-bright rounded-full px-4 py-2 text-xs font-mono text-muted-fg bg-surface/40 backdrop-blur-sm"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
        CSE student @ Adani University
      </motion.div>

      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          {/* Label */}
          <motion.div variants={itemVariants} className="mb-8">
            <span className="num-label">001 — IDENTITY</span>
          </motion.div>

          {/* Name */}
          <motion.div variants={itemVariants} className="mb-4">
            <h1 className="font-display text-[clamp(3rem,10vw,8rem)] leading-[0.9] text-bright tracking-tight">
              Twisha
              <br />
              <span className="italic text-muted-fg">Vyas.</span>
            </h1>
          </motion.div>

          {/* Typewriter tagline */}
          <motion.div variants={itemVariants} className="mb-10 h-10 flex items-center">
            <span className="font-mono text-lg md:text-2xl text-accent">
              {displayed}
              <span className="blink">_</span>
            </span>
          </motion.div>

          {/* One-liner */}
          <motion.p
            variants={itemVariants}
            className="font-body text-lg md:text-xl text-muted-fg max-w-2xl leading-relaxed mb-12"
          >
            I build with AI the way founders think — obsessively, systemically, and with an irrational 
            belief that the most interesting problems are the ones no one&apos;s named yet.
          </motion.p>

          {/* CTA row */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group flex items-center gap-3 bg-accent text-bg font-body font-600 text-sm px-6 py-3 rounded-full hover:bg-accent-dim transition-all duration-300"
            >
              see what I build
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                className="group-hover:translate-x-1 transition-transform duration-300"
              >
                <path d="M1 7H13M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#connect"
              className="font-body text-sm text-muted-fg hover:text-fg transition-colors duration-300 animated-underline"
            >
              or just say hi →
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="absolute bottom-12 left-6 right-6 max-w-7xl mx-auto"
        >
          <div className="flex flex-wrap gap-8 md:gap-16">
            {[
              { num: '2', label: 'research papers' },
              { num: '∞', label: 'rabbit holes explored' },
              { num: '1', label: 'obsession: AI systems' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="font-display text-3xl text-bright">{stat.num}</span>
                <span className="num-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 right-8 flex flex-col items-center gap-2"
      >
        <span className="num-label rotate-90 origin-center whitespace-nowrap">scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-muted to-transparent" />
      </motion.div>
    </section>
  )
}
