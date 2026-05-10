import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Twisha Vyas — AI Systems & Builder',
  description: 'Computer engineering student exploring AI systems, GenAI workflows, RAG pipelines, and startup ecosystems. Building at the intersection of AI and human behavior.',
  keywords: ['AI', 'RAG', 'GenAI', 'Machine Learning', 'Portfolio', 'Twisha Vyas'],
  openGraph: {
    title: 'Twisha Vyas — AI Systems & Builder',
    description: 'Computer engineering student exploring AI systems, GenAI workflows, RAG pipelines, and startup ecosystems.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Twisha Vyas — AI Systems & Builder',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg text-fg font-body antialiased overflow-x-hidden">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  )
}
