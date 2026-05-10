import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import About from '@/components/About'
import Work from '@/components/Work'
import Research from '@/components/Research'
import Thinking from '@/components/Thinking'
import Philosophy from '@/components/Philosophy'
import Connect from '@/components/Connect'
import Cursor from '@/components/Cursor'

export default function Home() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Research />
        <Thinking />
        <Philosophy />
        <Connect />
      </main>
    </>
  )
}
