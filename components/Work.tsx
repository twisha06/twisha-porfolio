'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const projects = [
  {
    index: '01',
    title: 'RAG Reliability System',
    subtitle: 'Contextual Retrieval & LLM Grounding',
    desc: 'Experiments in improving contextual retrieval pipelines and conditioning LLM outputs for consistency. Focused on the gap between what RAG promises and what it actually delivers in production environments.',
    tags: ['RAG', 'LLM', 'Python', 'Vector DB'],
    accent: '#c8f169',
    status: 'ongoing',
  },
  {
    index: '02',
    title: "Alzheimer's Detection ML",
    subtitle: 'Early Detection via Machine Learning',
    desc: "Machine learning models for early-stage Alzheimer's disease prediction and detection. Research presented at SVNIT Conference — exploring how pattern recognition in clinical data can surface what human eyes miss.",
    tags: ['ML', 'Healthcare AI', 'Research', 'Python'],
    accent: '#a8d8ea',
    status: 'published',
  },
  {
    index: '03',
    title: 'GenAI Workflow Engine',
    subtitle: 'Automation & Intelligent Pipelines',
    desc: "Exploration of how GenAI tools can be chained into autonomous workflows — not just chat interfaces, but actual decision-making pipelines that reduce cognitive overhead for real tasks.",
    tags: ['GenAI', 'Automation', 'Agents', 'APIs'],
    accent: '#f0b429',
    status: 'exploring',
  },
  {
    index: '04',
    title: 'Prompt Conditioning Research',
    subtitle: 'LLM Reliability via Prompt Engineering',
    desc: "Investigating how structured prompt conditioning techniques can reduce hallucination rates and improve output reliability — making LLMs actually trustworthy for production use cases.",
    tags: ['Prompt Eng.', 'Research', 'LLMs', 'Eval'],
    accent: '#ff6b6b',
    status: 'ongoing',
  },
]

const statusColors: Record<string, string> = {
  ongoing: 'text-accent border-accent/30',
  published: 'text-ice border-ice/30',
  exploring: 'text-amber border-amber/30',
}

export default function Work() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section id="work" className="relative py-28 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="num-label">003 — WORK</span>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16"
        >
          <h2 className="font-display text-4xl md:text-6xl text-bright leading-tight">
            Things I&apos;ve built,
            <br />
            <span className="italic text-muted-fg">broken & rebuilt.</span>
          </h2>
        </motion.div>

        {/* Project grid */}
        <div className="space-y-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 + 0.2, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="group relative border border-border rounded-2xl p-6 md:p-8 overflow-hidden cursor-default transition-all duration-500 card-glow"
              style={{
                background: hovered === i
                  ? `linear-gradient(135deg, rgba(${project.accent === '#c8f169' ? '200,241,105' : project.accent === '#a8d8ea' ? '168,216,234' : project.accent === '#f0b429' ? '240,180,41' : '255,107,107'},0.04) 0%, transparent 60%)`
                  : 'transparent',
                borderColor: hovered === i ? `${project.accent}30` : undefined,
              }}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-12">
                {/* Number */}
                <div className="flex-shrink-0">
                  <span
                    className="font-display text-5xl md:text-6xl transition-colors duration-300"
                    style={{ color: hovered === i ? project.accent : '#2a2a2a' }}
                  >
                    {project.index}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-body font-700 text-xl text-bright">{project.title}</h3>
                    <span className={`tag text-xs ${statusColors[project.status]}`}>
                      {project.status}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-muted tracking-wide">{project.subtitle}</p>
                  <p className="text-muted-fg text-sm leading-relaxed max-w-2xl">{project.desc}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2 py-1 rounded border border-border text-muted uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Arrow */}
                <div
                  className="hidden md:flex items-center self-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4 10H16M10 4l6 6-6 6" stroke={project.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-10 flex justify-end"
        >
          <a
            href="https://github.com/twisha06"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 text-sm text-muted-fg hover:text-accent transition-colors duration-300"
          >
            see all experiments on github
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
