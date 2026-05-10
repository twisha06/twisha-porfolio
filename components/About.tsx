'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const traits = [
  { label: 'high-agency', color: 'text-accent border-accent/30' },
  { label: 'systems thinker', color: 'text-ice border-ice/30' },
  { label: 'startup-native', color: 'text-amber border-amber/30' },
  { label: 'obsessively curious', color: 'text-coral border-coral/30' },
  { label: 'builder-first', color: 'text-accent border-accent/30' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const variants = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    }),
  }

  return (
    <section id="about" className="relative py-28 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          custom={0}
          variants={variants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex items-center gap-4 mb-16"
        >
          <span className="num-label">002 — ABOUT</span>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — manifesto */}
          <div className="space-y-8">
            <motion.h2
              custom={1}
              variants={variants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="font-display text-4xl md:text-5xl leading-tight text-bright"
            >
              I don&apos;t just study AI.{' '}
              <span className="italic text-muted-fg">I think in systems.</span>
            </motion.h2>

            <motion.div
              custom={2}
              variants={variants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="space-y-5 text-muted-fg text-[15px] leading-[1.75]"
            >
              <p>
                Computer Engineering student, yes. But honestly, I&apos;m more interested in 
                <span className="text-fg"> why things work</span> than how to make them compile. 
                I&apos;m drawn to the intersection of AI infrastructure and human psychology — the 
                invisible machinery that makes people trust, rely on, and eventually depend on software.
              </p>
              <p>
                I got hooked on AI not through textbooks but through <span className="text-fg">obsessive experimentation</span> — 
                building RAG pipelines that actually hold up, poking at LLM failure modes, 
                and asking uncomfortable questions about reliability that most demos gloss over.
              </p>
              <p>
                I think like a founder by default. I see products as <span className="text-fg">behavioral systems</span>, 
                teams as coordination problems, and markets as conversations that need better answers. 
                I want to build things that get woven into how people think and work.
              </p>
            </motion.div>

            <motion.div
              custom={3}
              variants={variants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="flex flex-wrap gap-2 pt-2"
            >
              {traits.map((t) => (
                <span key={t.label} className={`tag ${t.color}`}>
                  {t.label}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right — what I care about */}
          <motion.div
            custom={4}
            variants={variants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <div className="border border-border rounded-2xl p-8 space-y-8 bg-surface/50 card-glow">
              <div>
                <p className="num-label mb-4">WHAT I&apos;M OBSESSED WITH</p>
                <ul className="space-y-4">
                  {[
                    {
                      title: 'AI as infrastructure',
                      desc: 'Not AI as feature — AI as the rails everything else runs on.',
                    },
                    {
                      title: 'Trustworthy outputs',
                      desc: 'RAG, grounding, prompt conditioning — making LLMs actually reliable.',
                    },
                    {
                      title: 'Startup execution',
                      desc: 'Velocity over perfection. High conviction, fast iteration.',
                    },
                    {
                      title: 'Product psychology',
                      desc: 'How products embed themselves into people\'s identity and habits.',
                    },
                    {
                      title: 'Founder thinking',
                      desc: 'The mental models that let people see problems others don\'t.',
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex gap-4">
                      <span className="text-accent mt-1 text-xs">▸</span>
                      <div>
                        <p className="text-fg text-sm font-600 mb-0.5">{item.title}</p>
                        <p className="text-muted-fg text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-border pt-6">
                <p className="num-label mb-3">CURRENTLY</p>
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse-slow" />
                  <span className="text-sm text-muted-fg">
                    Building at the edge of what GenAI can reliably do
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
