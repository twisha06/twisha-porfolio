'use client'

const items = [
  'AI SYSTEMS',
  '✦',
  'RAG PIPELINES',
  '✦',
  'STARTUP THINKING',
  '✦',
  'PRODUCT PSYCHOLOGY',
  '✦',
  'HUMAN BEHAVIOR',
  '✦',
  'GENERATIVE AI',
  '✦',
  'FOUNDER MINDSET',
  '✦',
  'DEEP WORK',
  '✦',
  'LLM RELIABILITY',
  '✦',
  'SYSTEMS THINKING',
  '✦',
  'INTERNET CULTURE',
  '✦',
  'AMBITIOUS BUILDS',
  '✦',
]

export default function Marquee() {
  const doubled = [...items, ...items]

  return (
    <div className="relative overflow-hidden border-y border-border py-4 bg-surface/30">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`font-mono text-xs tracking-widest mx-4 whitespace-nowrap ${
              item === '✦' ? 'text-accent' : 'text-muted'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
