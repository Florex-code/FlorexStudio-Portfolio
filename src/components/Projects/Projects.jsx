import { projects } from '../../data/siteData.js'

const hasLiveUrl = url => url && url !== '#'

function Projects() {
  return (
    <div className="project-grid">
      {projects.map(project => {
        const isLive = hasLiveUrl(project.url)

        return (
          <article key={project.name} className="project-card">
            <div className={`project-screenshot project-screenshot--${project.previewType}`}>
              <div className="screenshot-topbar">
                <span className="screenshot-dot" />
                <span className="screenshot-dot" />
                <span className="screenshot-dot" />
              </div>
              {isLive ? (
                <iframe
                  className="project-live-frame"
                  src={project.url}
                  title={`${project.name} landing page preview`}
                  loading="lazy"
                />
              ) : (
                <div className="screenshot-page">
                  <div className="screenshot-nav">
                    <strong>{project.name}</strong>
                    <span>{project.previewCta}</span>
                  </div>
                  <div className="screenshot-hero">
                    <span>{project.preview}</span>
                    <strong>{project.previewTagline}</strong>
                  </div>
                  <div className="screenshot-feature">
                    <div className="screenshot-visual" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="screenshot-stats">
                      {project.previewStats.map(stat => (
                        <span key={stat}>{stat}</span>
                      ))}
                    </div>
                  </div>
                  <div className="screenshot-strip">
                    {project.previewItems.map(item => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="project-header">
              <span className="eyebrow">Case study</span>
              <h3>{project.name}</h3>
            </div>
            <p>{project.description}</p>
            <div className="project-features">
              {project.features.map(feature => (
                <span key={feature}>{feature}</span>
              ))}
            </div>
            <div className="project-stack">
              {project.stack.map(item => (
                <span key={item} className="stack-pill">
                  {item}
                </span>
              ))}
            </div>
            <div className="project-actions">
              {isLive ? (
                <a
                  className="button button--secondary"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  View live
                </a>
              ) : (
                <span className="button button--secondary button--disabled">
                  Coming soon
                </span>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}

export default Projects
