'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const papers = [
  {
    id: '01',
    title: 'Early Detection of Alzheimer\'s Disease Using Machine Learning Techniques',
    venue: 'SVNIT Research Conference',
    status: 'Published & Presented',
    statusColor: 'text-accent border-accent/30',
    year: '2024',
    summary:
      'Investigated how machine learning models can identify early-stage biomarkers for Alzheimer\'s detection — challenging the assumption that clinical diagnosis requires late-stage symptoms. Applied feature engineering and ensemble methods to surface meaningful patterns in patient data.',
    keywords: ['Healthcare AI', 'ML', 'Feature Engineering', 'Early Detection'],
  },
  {
    id: '02',
    title: 'Improving LLM Reliability Using Retrieval-Augmented Generation (RAG) and Prompt Conditioning Techniques',
    venue: 'Ongoing Research',
    status: 'In Progress',
    statusColor: 'text-amber border-amber/30',
    year: '2024–25',
    summary:
      'Systematic exploration of how RAG architectures combined with prompt conditioning can meaningfully reduce hallucination rates and improve output reliability. Working at the intersection of retrieval systems, context injection, and evaluation frameworks — trying to make LLMs actually trustworthy.',
    keywords: ['RAG', 'LLM Reliability', 'Prompt Engineering', 'Evaluation'],
  },
]

export default function Research() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="research" className="relative py-28 px-6 bg-surface/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="num-label">004 — RESEARCH</span>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="font-display text-4xl md:text-5xl text-bright leading-tight">
              Questions that
              <br />
              <span className="italic text-muted-fg">kept me up.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-fg text-[15px] leading-relaxed self-end"
          >
            Research, to me, is what happens when curiosity collides with rigor.
            I&apos;m drawn to problems where the standard answer feels incomplete — 
            where the interesting work is in the assumptions, not the methodology.
          </motion.p>
        </div>

        {/* Papers */}
        <div className="space-y-6">
          {papers.map((paper, i) => (
            <motion.div
              key={paper.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 + 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="group relative border border-border rounded-2xl p-8 hover:border-border-bright transition-all duration-500 card-glow"
            >
              <div className="flex flex-col md:flex-row gap-8">
                {/* Left meta */}
                <div className="flex-shrink-0 md:w-24 space-y-3">
                  <span className="font-display text-3xl text-border-bright group-hover:text-muted transition-colors duration-300">
                    {paper.id}
                  </span>
                  <div>
                    <p className="font-mono text-xs text-muted">{paper.year}</p>
                    <span className={`tag mt-2 ${paper.statusColor}`}>{paper.status}</span>
                  </div>
                </div>

                {/* Right content */}
                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="font-body font-600 text-lg md:text-xl text-bright leading-snug mb-2">
                      {paper.title}
                    </h3>
                    <p className="font-mono text-xs text-accent/70 tracking-wide">{paper.venue}</p>
                  </div>

                  <p className="text-muted-fg text-[14px] leading-relaxed">{paper.summary}</p>

                  <div className="flex flex-wrap gap-2">
                    {paper.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="font-mono text-[10px] px-2 py-1 rounded border border-border text-muted uppercase tracking-wider"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
