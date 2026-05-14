import { techStack } from '../../data/siteData.js'

function TechStack() {
  return (
    <div className="panel-grid">
      {techStack.map(item => (
        <div key={item} className="panel-card">
          {item}
        </div>
      ))}
    </div>
  )
}

export default TechStack
