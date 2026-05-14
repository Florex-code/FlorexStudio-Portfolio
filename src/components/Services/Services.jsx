import { services } from '../../data/siteData.js'

function Services() {
  return (
    <div className="services-grid">
      {services.map(service => (
        <article key={service.title} className="service-card">
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </article>
      ))}
    </div>
  )
}

export default Services
