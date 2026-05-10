'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const pillars = [
  {
    num: '01',
    title: 'Systems over solutions',
    body: 'A great solution to the wrong problem is just expensive failure. I think about root causes, second-order effects, and what a system optimizes for — before touching any code.',
    accent: '#c8f169',
  },
  {
    num: '02',
    title: 'AI as workflows, not widgets',
    body: "The LLM API call is the least interesting part. The interesting work is the retrieval, the context design, the fallbacks, the trust architecture. AI embedded in how people actually work — that's where it gets real.",
    accent: '#a8d8ea',
  },
  {
    num: '03',
    title: 'Reliability is a feature',
    body: 'Users can handle slow. They can handle ugly. They can\'t handle unpredictable. Every reliability improvement is a trust deposit. RAG, grounding, prompt conditioning — I care about this obsessively.',
    accent: '#f0b429',
  },
  {
    num: '04',
    title: 'Ambitious environments compound',
    body: 'The most growth I\'ve had came from being around people who treated their work as a craft, not a job. I deliberately seek out environments where the bar is uncomfortable.',
    accent: '#ff6b6b',
  },
]

export default function Philosophy() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="relative py-28 px-6 bg-surface/20 overflow-hidden" ref={ref}>
      {/* Decorative element */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="num-label">006 — PHILOSOPHY</span>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="font-display text-4xl md:text-5xl text-bright leading-tight">
              How I think about
              <br />
              <span className="italic text-muted-fg">AI & building.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-fg text-[15px] leading-relaxed self-end"
          >
            I think the most interesting opportunities right now sit at the intersection of 
            AI reliability, human workflows, and product design. Not AI for its own sake —
            but AI that genuinely reshapes how people think and operate.
          </motion.p>
        </div>

        {/* Pillars */}
        <div className="grid md:grid-cols-2 gap-6">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 + 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="group relative border border-border rounded-2xl p-7 hover:border-border-bright transition-all duration-500 overflow-hidden"
            >
              {/* Accent bar */}
              <div
                className="absolute top-0 left-0 w-1 h-full rounded-l-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: pillar.accent }}
              />

              <div className="space-y-4">
                <span
                  className="font-display text-2xl transition-colors duration-300"
                  style={{ color: '#2a2a2a' }}
                >
                  {pillar.num}
                </span>
                <h3 className="font-body font-600 text-lg text-bright">{pillar.title}</h3>
                <p className="text-muted-fg text-[13px] leading-relaxed">{pillar.body}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Big quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 border-l-2 border-accent pl-8"
        >
          <blockquote className="font-display text-2xl md:text-3xl text-muted-fg italic leading-relaxed max-w-3xl">
            "The most interesting AI problems aren&apos;t about capability. 
            They&apos;re about trustworthiness, reliability, and whether a system 
            actually fits into how humans think and work."
          </blockquote>
          <cite className="mt-4 block font-mono text-xs text-muted not-italic">— Twisha Vyas</cite>
        </motion.div>
      </div>
    </section>
  )
}
