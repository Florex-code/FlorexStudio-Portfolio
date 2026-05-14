import { contactData } from '../../data/siteData.js'

function Contact() {
  return (
    <div className="contact-panel">
      <span className="eyebrow">Contact</span>
      <h2>{contactData.heading}</h2>
      <p>{contactData.subheading}</p>
      <a className="button button--primary" href={`mailto:${contactData.email}`}>
        {contactData.cta}
      </a>
      <p className="contact-meta">
        Email: <a href={`mailto:${contactData.email}`}>{contactData.email}</a>
      </p>
    </div>
  )
}

export default Contact
