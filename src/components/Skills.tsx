import type { ReactNode } from 'react'
import { Brain, Code, Cpu, Link, MessageCircle, MessagesSquare, Palette, PenTool, Server, Sparkles, Users, Workflow } from '@/components/skill-icons'
import { IconFolder, DEFAULT_ICONS, type FolderIcon } from '@/components/ui/icon-folder'
import { skills } from '@/data.js'
import { useLang } from '@/i18n.jsx'

const blue = 'linear-gradient(135deg,#65b9e8,#2a7fae)'
const ocean = 'linear-gradient(135deg,#2b6c8a,#19465b)'
const leaf = 'linear-gradient(135deg,#9ad66d,#4fae45)'
const tile = (node: ReactNode, background: string) => ({ node, background })
const text = (value: string) => <span className="-translate-y-5 font-tech text-3xl text-white">{value}</span>

// Icons by skill name. A folder shows the first four of its skills that appear here.
const marks: Record<string, Omit<FolderIcon, 'label'>> = {
  'Generative AI': tile(<Sparkles />, blue),
  'LLMs': tile(<Brain />, ocean),
  'Prompt Engineering': tile(<MessagesSquare />, leaf),
  'Diffusion Models': tile(<Workflow />, blue),
  'Python': tile(<Code />, blue),
  'C++': tile(<Cpu />, ocean),
  'FastAPI': tile(<Server />, leaf),
  'REST API': tile(<Workflow />, blue),
  'Figma': { ...DEFAULT_ICONS[0], node: <span className="grid h-full w-full -translate-y-5 place-items-center">{DEFAULT_ICONS[0].node}</span> },
  'Canva': tile(<Palette />, blue),
  'Affinity': tile(<PenTool />, leaf),
  'Leadership': tile(<Users />, ocean),
  'Communication': tile(<MessageCircle />, blue),
  'Coordination': tile(<Link />, leaf),
  'Indonesian (native)': tile(text('ID'), ocean),
  'English (limited working)': tile(text('EN'), blue),
  'German (A2)': tile(text('DE'), leaf),
}

export default function Skills() {
  const { lang, t } = useLang()
  return (
    // data-no-reveal: the folders have their own pop-in animation.
    <div data-no-reveal className="flex flex-wrap justify-center gap-x-6 gap-y-10">
      {Object.entries(skills as Record<string, string[]>).map(([group, list]) => (
        <div key={group + lang} className="flex w-full justify-center sm:w-[calc(50%-.75rem)] lg:w-[calc(33.333%-1rem)]">
          <IconFolder
            theme="light"
            title={t(group)}
            tags={list.map((s) => t(s))}
            icons={list.filter((name) => marks[name]).slice(0, 4).map((name) => ({ ...marks[name], label: t(name) }))}
            showPill={false}
          />
        </div>
      ))}
    </div>
  )
}
