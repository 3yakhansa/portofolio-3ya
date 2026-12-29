import ReadingMorphCard from '@/components/ui/reading-morph-card'
import { projects } from '@/projects.js'
import GitHubIcon from '@/components/GitHubIcon'
import { useLang } from '@/i18n.jsx'

type Project = (typeof projects)[number]

function Details({ project }: { project: Project }) {
  const { t } = useLang()
  const { title, role, points, shots, tags, repo } = project
  const { challenge, solution } = project as { challenge?: string; solution?: string }
  return (
    <details className="soft-card w-full max-w-[460px] rounded-2xl frost px-5 py-3">
      <summary className="cursor-pointer font-semibold">
        {t('Project details')}<span className="sr-only">: {t(title)}</span>
      </summary>
      <h3 className="font-display text-2xl mt-3">{t(title)}</h3>
      <p className="mt-1 text-sm">{t(role)}</p>
      <ul className="list-disc pl-5 mt-3 space-y-2">
        {points.map((point) => <li key={point}>{t(point)}</li>)}
      </ul>
      {challenge && (
        <div className="mt-4 border-t-2 border-leaf pt-3">
          <h4 className="font-semibold">{t('Hardest challenge')}</h4>
          <p>{t(challenge)}</p>
          {solution && <p className="mt-2">{t(solution)}</p>}
        </div>
      )}
      <ul className="flex flex-wrap gap-2 mt-4">
        {tags.map((tag) => <li key={tag} className="chip rounded-full bg-aqua/70 px-3 py-1 text-sm font-tech">{t(tag)}</li>)}
      </ul>
      <ul className="mt-4 mb-1 space-y-1 text-sm">
        <li><a href={repo} target="_blank" rel="noreferrer" aria-label={`GitHub: ${t(title)}`} title="GitHub" className="mi inline-block rounded-full p-2 transition"><GitHubIcon /></a></li>
        {shots.map((s) => (
          <li key={s.src}>
            <a href={s.src} target="_blank" rel="noreferrer" className="underline underline-offset-4">{t('Full size')}: {t(s.alt)}</a>
          </li>
        ))}
      </ul>
    </details>
  )
}

export default function Projects() {
  const { lang, t } = useLang()
  return (
    <>
      <p className="-mt-4 mb-6">{t('Hover, tap or focus a card to look through its screenshots.')}</p>
      {/* data-no-reveal keeps the scroll animation in main.jsx away from the card's own animation. */}
      <div data-no-reveal className="grid md:grid-cols-2 gap-x-6 gap-y-10 items-start">
        {projects.map((project) => (
          <div key={project.title} className="flex min-w-0 flex-col items-center gap-4">
            {/* Remounted on a language change so the card measures its new text. */}
            <ReadingMorphCard key={lang} {...project.card} author={t(project.card.author)} synopsis={t(project.card.synopsis)}
              stats={project.card.stats.map((s) => ({ value: t(s.value), label: t(s.label) }))} labels={t}
              scenes={project.shots.map((s) => ({ ...s, alt: t(s.alt) }))} href={project.repo} resumeLabel="GitHub" icon={<GitHubIcon />} />
            <Details project={project} />
          </div>
        ))}
      </div>
    </>
  )
}
