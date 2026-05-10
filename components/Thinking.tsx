'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const opinions = [
  {
    statement: 'Most AI demos are theater.',
    expansion:
      'Production is where the magic has to survive contact with reality. Latency, edge cases, user confusion, retrieval failure — that\'s where AI actually gets tested. I care more about p95 behavior than average-case wow moments.',
  },
  {
    statement: 'The best products have a philosophy.',
    expansion:
      'Not a mission statement — a genuine perspective on how humans should work with information or each other. Linear, Figma, Notion — you can feel their opinions. I want to build things with that same intentionality.',
  },
  {
    statement: 'RAG is underrated infrastructure.',
    expansion:
      'Everyone treats retrieval-augmented generation as a feature. It\'s actually a fundamental architecture pattern that changes what LLMs can reliably do. We\'re still at the early innings of understanding how to get it right.',
  },
  {
    statement: 'Founders who don\'t understand systems will lose to those who do.',
    expansion:
      'Scaling is a systems problem. Culture is a systems problem. Product-market fit is a feedback loop. The mental model determines the ceiling. I think the best founders are closet systems engineers.',
  },
  {
    statement: 'Prompt engineering is a real discipline.',
    expansion:
      'Not just "write better prompts." It\'s about understanding the latent space of a model, where it\'s brittle, what contexts make it reliable or not. It\'s closer to interface design than writing skills.',
  },
]

const rabbitHoles = [
  { topic: 'Metacognition in LLMs', note: 'Do they "know" what they don\'t know?' },
  { topic: 'Information cascade theory', note: 'How beliefs spread through social networks' },
  { topic: 'Attention as the scarcest resource', note: 'Why every UX decision is a moral one' },
  { topic: 'Paul Graham\'s writing on founder psychology', note: 'Re-reading obsessively' },
  { topic: 'Anthropic alignment research', note: 'Constitutional AI & RLHF deep dives' },
  { topic: 'Zettelkasten methodology', note: 'How to think in connected notes' },
  { topic: 'Complexity economics', note: 'Why markets behave like biological systems' },
  { topic: 'Behavioral economics edge cases', note: 'The weird stuff Kahneman left out' },
]

export default function Thinking() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [expanded, setExpanded] = useState<number | null>(null)

  return (
    <section id="thinking" className="relative py-28 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="num-label">005 — THINKING</span>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Opinions */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-8"
            >
              <h2 className="font-display text-3xl md:text-4xl text-bright mb-3">
                Opinions I hold
              </h2>
              <p className="text-muted-fg text-sm">
                Tap to expand. These might be wrong. I update them.
              </p>
            </motion.div>

            <div className="space-y-3">
              {opinions.map((op, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.08 + 0.2 }}
                  className="border border-border rounded-xl overflow-hidden"
                >
                  <button
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-surface/50 transition-colors duration-200"
                    onClick={() => setExpanded(expanded === i ? null : i)}
                  >
                    <span className="font-body text-[15px] text-fg font-500">{op.statement}</span>
                    <motion.span
                      animate={{ rotate: expanded === i ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-muted-fg flex-shrink-0 text-lg"
                    >
                      +
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {expanded === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 text-[13px] text-muted-fg leading-relaxed border-t border-border pt-4">
                          {op.expansion}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Rabbit holes + Currently */}
          <div className="space-y-12">
            {/* Rabbit holes */}
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="font-display text-3xl md:text-4xl text-bright mb-8"
              >
                Rabbit holes
              </motion.h2>

              <div className="space-y-0">
                {rabbitHoles.map((rh, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: i * 0.07 + 0.2 }}
                    className="group flex items-start gap-4 py-3.5 border-b border-border last:border-b-0 hover:pl-2 transition-all duration-300"
                  >
                    <span className="text-accent/60 text-xs mt-1 group-hover:text-accent transition-colors">↳</span>
                    <div>
                      <p className="text-fg text-[14px] font-500">{rh.topic}</p>
                      <p className="text-muted-fg text-[12px] font-mono">{rh.note}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Currently exploring */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="border border-border rounded-2xl p-6 bg-surface/30"
            >
              <p className="num-label mb-5">CURRENTLY EXPLORING</p>
              <ul className="space-y-3">
                {[
                  'Agent orchestration patterns for real-world tasks',
                  'Multi-hop reasoning in RAG pipelines',
                  'Evaluation frameworks for LLM reliability',
                  'How great startups think about their first 10 users',
                  'Systems design for AI-native products',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[13px] text-muted-fg">
                    <span className="text-accent mt-0.5">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
