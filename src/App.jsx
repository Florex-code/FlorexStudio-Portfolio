import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'
import TechStack from './components/TechStack/TechStack.jsx'
import Projects from './components/Projects/Projects.jsx'
import About from './components/About/About.jsx'
import Services from './components/Services/Services.jsx'
import Contact from './components/Contact/Contact.jsx'
import Footer from './components/Footer/Footer.jsx'
import './App.css'

function App() {
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.3,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      direction: 'vertical',
      gestureDirection: 'vertical',
      touchMultiplier: 2,
      infinite: false,
    })

    lenisRef.current = lenis

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return (
    <div className="app-shell">
      <Navbar />

      <main>
        <Hero />

        <section className="section section--soft" id="technology">
          <div className="section-intro">
            <span className="eyebrow">Core technologies</span>
            <h2>Modern systems for elevated digital products</h2>
          </div>
          <TechStack />
        </section>

        <section className="section section--soft" id="projects">
          <div className="section-intro">
            <span className="eyebrow">Case studies</span>
            <h2>Premium projects built with clarity and craft</h2>
          </div>
          <Projects />
        </section>

        <section className="section" id="about">
          <About />
        </section>

        <section className="section section--soft" id="services">
          <div className="section-intro">
            <span className="eyebrow">Selective services</span>
            <h2>Strategic digital product development for ambitious brands</h2>
          </div>
          <Services />
        </section>

        <section className="section section--dark" id="contact">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default App
