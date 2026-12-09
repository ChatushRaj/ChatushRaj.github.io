import { projects } from '../data/profile'
import Section from '../components/Section'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  const live = projects.filter((p) => !p.pending)
  return (
    <Section id="projects" index="04" eyebrow="Selected projects" title={<>Models, and the <em className="text-heat">software</em> around them.</>}>
      <div className="grid gap-5">
        {live.map((p, i) => (
          <ProjectCard key={p.slug} p={p} index={i} large={!!p.featured} />
        ))}
      </div>
    </Section>
  )
}
