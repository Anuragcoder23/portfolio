import Heading from '../components/Heading'
import ProjectGrid from '../components/ProjectGrid'
import { projects } from '../data/projects'

export default function Gallery() {
  return (
    <main className="section gallery">
      <div className="container">
        <p className="eyebrow">Project Gallery</p>
        <Heading as="h1">All Projects</Heading>
        <p className="section__sub">{projects.length} projects shown here out of 50+ released across my career. More are added over time.</p>
        <ProjectGrid />
      </div>
    </main>
  )
}
