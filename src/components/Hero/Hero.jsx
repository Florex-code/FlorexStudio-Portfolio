import AnimatedBackground from '../AnimatedBackground/AnimatedBackground.jsx'
import { heroData } from '../../data/siteData.js'

function Hero() {
  return (
    <section className="hero-section" id="home">
      <AnimatedBackground />
      <div className="hero-copy">
        <span className="eyebrow">Florex Studio</span>
        <h1>{heroData.title}</h1>
        <p className="hero-detail">{heroData.tagline}</p>

        <div className="hero-actions">
          <a className="button button--primary" href="#contact">
            Start a project
          </a>
          <a className="button button--secondary" href="#projects">
            View work
          </a>
        </div>

        <div className="hero-pill-grid">
          {heroData.highlights.map(item => (
            <div key={item} className="hero-pill">
              {item}
            </div>
          ))}
        </div>

        <p className="hero-meta">{heroData.role}</p>
      </div>
    </section>
  )
}

export default Hero
