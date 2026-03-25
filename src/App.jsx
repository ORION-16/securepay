import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import Cursor       from './sections/Cursor'
import Navbar       from './sections/Navbar'
import Hero         from './sections/Hero'
import Ticker       from './sections/Ticker'
import Partners     from './sections/Partners'
import Stats        from './sections/Stats'
import Products     from './sections/Products'
import TransactionFlow from './sections/TransactionFlow'
import Devices      from './sections/Devices'
import Security     from './sections/Security'
import Developers   from './sections/Developers'
import WhyUs        from './sections/WhyUs'
import ContactForm  from './sections/ContactForm'
import FaqSection   from './sections/FaqSection'
import Footer       from './sections/Footer'

export default function App() {
  useEffect(() => {
    // Smooth scroll
    const lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)

    // Scroll reveal
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
    }, { threshold: 0.1 })
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))

    return () => { lenis.destroy(); io.disconnect() }
  }, [])

  return (
    <>
      <Cursor />
      <Navbar />
      <Hero />
      <Ticker />
      <Partners />
      <Stats />
      <Products />
      <TransactionFlow />
      <Devices />
      <Security />
      <Developers />
      <WhyUs />
      <ContactForm />
      <FaqSection />
      <Footer />
    </>
  )
}
