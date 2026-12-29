import ReadingMorphCard from '@/components/ui/reading-morph-card'
import { projects } from '@/projects.js'
import GitHubIcon from '@/components/GitHubIcon'

type Project = (typeof projects)[number]

function Details({ project }: { project: Project }) {
  const { title, role, points, shots, tags, repo } = project
  const { challenge, solution } = project as { challenge?: string; solution?: string }
  return (
    <details className="soft-card w-full max-w-[460px] rounded-2xl frost px-5 py-3">
      <summary className="cursor-pointer font-semibold">
        Project details<span className="sr-only">: {title}</span>
      </summary>
      <h3 className="font-display text-2xl mt-3">{title}</h3>
      <p className="mt-1 text-sm">{role}</p>
      <ul className="list-disc pl-5 mt-3 space-y-2">
        {points.map((point) => <li key={point}>{point}</li>)}
      </ul>
      {challenge && (
        <div className="mt-4 border-t-2 border-leaf pt-3">
          <h4 className="font-semibold">Hardest challenge</h4>
          <p>{challenge}</p>
          {solution && <p className="mt-2">{solution}</p>}
        </div>
      )}
      <ul className="flex flex-wrap gap-2 mt-4">
        {tags.map((tag) => <li key={tag} className="chip rounded-full bg-aqua/70 px-3 py-1 text-sm font-tech">{tag}</li>)}
      </ul>
      <ul className="mt-4 mb-1 space-y-1 text-sm">
        <li><a href={repo} target="_blank" rel="noreferrer" aria-label={`GitHub: ${title}`} title="GitHub" className="mi inline-block rounded-full p-2 transition"><GitHubIcon /></a></li>
        {shots.map((s) => (
          <li key={s.src}>
            <a href={s.src} target="_blank" rel="noreferrer" className="underline underline-offset-4">Full size: {s.alt}</a>
          </li>
        ))}
      </ul>
    </details>
  )
}

export default function Projects() {
  return (
    <>
      <p className="-mt-4 mb-6">Hover, tap or focus a card to look through its screenshots.</p>
      {/* data-no-reveal keeps the scroll animation in main.jsx away from the card's own animation. */}
      <div data-no-reveal className="grid md:grid-cols-2 gap-x-6 gap-y-10 items-start">
        {projects.map((project) => (
          <div key={project.title} className="flex min-w-0 flex-col items-center gap-4">
            <ReadingMorphCard {...project.card} scenes={project.shots} href={project.repo} resumeLabel="GitHub" icon={<GitHubIcon />} />
            <Details project={project} />
          </div>
        ))}
      </div>
    </>
  )
}
