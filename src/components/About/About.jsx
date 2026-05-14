import { aboutBlurb, aboutValues } from '../../data/siteData.js'

function About() {
  return (
    <div className="about-grid">
      <div className="about-copy">
        <span className="eyebrow">About</span>
        <h2>Premium digital product craftsmanship.</h2>
        <p>{aboutBlurb}</p>
      </div>

      <div className="about-values">
        {aboutValues.map(item => (
          <div key={item.title} className="value-card">
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default About
