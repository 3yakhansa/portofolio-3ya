import { Bot, Code, Palette, Users } from 'lucide-react'
import { experience } from '../data.js'
import { useLang } from '../i18n.jsx'

// Same order as `experience` in data.js.
const marks = [Bot, Palette, Users, Code]

// Arc geometry in px for wide screens: centre, radius, half the track width and the end angle.
const CX = 120, CY = 350, R = 300, HALF = 52, END = 62
const point = (deg, r = R) => [CX + r * Math.cos((deg * Math.PI) / 180), CY + r * Math.sin((deg * Math.PI) / 180)]
const arc = (r, to, sweep) => `A${r} ${r} 0 0 ${sweep} ${to.join(' ')}`
const track = [
  `M${point(-END, R + HALF).join(' ')}`,
  arc(R + HALF, point(END, R + HALF), 1),
  arc(HALF, point(END, R - HALF), 1),
  arc(R - HALF, point(-END, R - HALF), 0),
  arc(HALF, point(-END, R + HALF), 1),
  'Z',
].join(' ')

export default function Experience() {
  const { t } = useLang()
  return (
    <div className="relative lg:h-[700px] lg:overflow-hidden lg:-ml-[clamp(1rem,3vw,2.5rem)]">
      <svg className="absolute left-0 top-0 hidden lg:block" width="520" height="700" viewBox="0 0 520 700" fill="none" aria-hidden="true">
        <circle cx={CX} cy={CY} r="210" fill="#fff" fillOpacity=".58" stroke="#fff" strokeWidth="2" />
        <path d={`M${point(-150, 230).join(' ')}${arc(230, point(-55, 230), 1)}`} stroke="#65b9e8" strokeWidth="14" className="sway" />
        <path d={`M${point(55, 230).join(' ')}${arc(230, point(150, 230), 1)}`} stroke="#19465b" strokeWidth="14" className="sway" />
        <path d={track} stroke="#19465b" strokeOpacity=".55" strokeWidth="1.5" />
      </svg>

      <div className="mb-8 text-center lg:absolute lg:left-5 lg:top-[350px] lg:w-[280px] lg:-translate-y-1/2 lg:mb-0">
        <h2 className="text-4xl sm:text-5xl">{t('Experience')}</h2>
        <span className="mx-auto my-4 block h-1 w-14 rounded-full bg-skyblue" />
        <p>{t('Where I have been learning, teaching and creating.')}</p>
      </div>

      <ol className="space-y-6 lg:space-y-0">
        {experience.map(([when, role, place, text], i) => {
          const Mark = marks[i % marks.length]
          // Spread the badges evenly along the arc.
          const [x, y] = point(experience.length > 1 ? -END + (2 * END * i) / (experience.length - 1) : 0)
          return (
            <li key={role} style={{ '--x': `${x - 40}px`, '--y': `${y}px` }}
              className="xp flex items-center gap-4 lg:absolute lg:left-(--x) lg:top-(--y) lg:right-0 lg:-translate-y-1/2">
              <span aria-hidden="true" className="orbit grid size-14 lg:size-20 shrink-0 place-items-center rounded-full bg-white font-tech text-xl lg:text-3xl text-ocean border-4 border-[#e4f4fe]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="hidden lg:block h-0.5 w-8 shrink-0 bg-ocean after:block after:size-2 after:-translate-y-[3px] after:translate-x-7 after:rounded-full after:bg-ocean" />
              <Mark className="hidden sm:block size-10 shrink-0 text-ocean" strokeWidth={1.5} aria-hidden="true" />
              <div className="xp-text min-w-0 max-w-sm lg:max-w-xs xl:max-w-sm">
                <p className="font-tech text-sm">{t(when)}</p>
                <h3 className="font-display text-xl leading-tight">{t(role)}</h3>
                <p className="text-sm font-semibold">{t(place)}</p>
                <p className="text-sm">{t(text)}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
