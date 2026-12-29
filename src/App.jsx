import { links, cv, certificates } from './data.js'
import Scene from './Scene.jsx'
import Desktop from './Desktop.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.tsx'
import Projects from './components/Projects.tsx'
import { AeroDefs, icons } from './Aero.jsx'
import { LangProvider, useLang } from './i18n.jsx'
import GitHubIcon from './components/GitHubIcon'
import { Award, CodeXml, GraduationCap, MapPin } from 'lucide-react'

const skillBox = 'skill-box frost rounded-[1.25rem] px-5 py-[1.1rem] shadow-[0_14px_28px_rgb(20_80_120/.28),0_3px_8px_rgb(20_80_120/.18),inset_0_-3px_0_#bdedf2] transition hover:-translate-y-1 hover:shadow-[0_22px_38px_rgb(20_80_120/.34),inset_0_-3px_0_#65b9e8]'
const btn = 'mi inline-block rounded-full px-6 py-3 font-semibold transition hover:-translate-y-0.5 active:scale-95'
const solid = `${btn} bg-ocean text-white`
const soft = `${btn} glass`

// [icon, label, value] shown as small cards in About me.
const facts = [
  [GraduationCap, 'University', 'Mulawarman'],
  [Award, 'GPA', '3.81'],
  [CodeXml, 'Focus', 'AI & Web Development'],
  [MapPin, 'Based in', 'Samarinda, Indonesia'],
]
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor" stroke="none" /></svg>
)
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 9h4v12H4zM6 3a2.3 2.3 0 1 1 0 4.6A2.3 2.3 0 0 1 6 3zm5 6h3.8v1.7c.6-1 1.9-2 3.8-2 3.2 0 3.9 2 3.9 4.9V21h-4v-6.5c0-1.5-.3-2.6-1.8-2.6s-1.9 1.1-1.9 2.6V21h-4z" /></svg>
)

const Title = ({ icon, children, className = '' }) => (
  <div className={`flex items-center gap-4 mb-8 ${className}`}>{icons[icon]}<h2 className="text-4xl sm:text-5xl">{children}</h2></div>
)

function Home() {
  const { t } = useLang()
  return (
        <div className="grid md:grid-cols-5 gap-6 md:gap-8 items-center">
          <div className="order-2 md:order-1 md:col-span-3 py-2 sm:px-3">
            <p className="hero-in label">AI Engineer / Web Developer</p>
            <h1 className="text-[2.5rem] sm:text-6xl mt-3 leading-[1.05]">
              {["Hi, I'm Triya!", 'Nice to meet you.'].filter(t).map((line, i) => (
                <span key={line} className="line" style={{ animationDelay: `${0.2 + i * 0.12}s` }}>{t(line)} </span>
              ))}
            </h1>
            <p className="hero-in mt-5 text-lg max-w-md" style={{ animationDelay: '.5s' }}>{t("My name is Triya Khairun Nisa, an Informatics student who enjoys building websites and AI services. I'm open to internships.")}</p>
            <div className="hero-in mt-8 flex flex-wrap gap-3" style={{ animationDelay: '.65s' }}>
              <a href="#projects" className={solid}>{t('Explore my work')}</a>
              <a href="#contact" className={soft}>{t('Contact me')}</a>
              <a href={cv} download className={soft}>{t('Download CV')}</a>
            </div>
          </div>
          <div className="par-hero order-1 md:order-2 md:col-span-2 mx-auto"><div className="buddy grid w-48 sm:w-[min(23rem,80vw)] aspect-square place-items-center rounded-full bg-white border-4 border-white shadow-[0_30px_60px_rgb(25_70_91/.22)]">
              <img src="./buddy.webp" alt={t('Blue buddy avatar')} width="640" height="640" className="w-[64%]" />
            </div></div>
        </div>
  )
}

function ProjectsApp() {
  const { t } = useLang()
  return (
        <>
          <Title icon="projects">{t('Selected projects')}</Title>

          <Projects />
        </>
  )
}

function About() {
  const { t } = useLang()
  return (
        <>
          <Title icon="about" className="!mb-4">{t('About me')}</Title>
          <div className="grid md:grid-cols-[17rem_1fr] gap-6 md:gap-8">
            <img src="./me-portrait.jpg" alt="Triya Khairun Nisa" width="600" height="750" loading="lazy" className="w-56 md:w-full mx-auto aspect-[4/5] md:aspect-auto md:h-full md:min-h-0 object-cover object-top rounded-t-full rounded-b-3xl border-4 border-white shadow-xl" />
            <div>
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-900">
                <span aria-hidden="true" className="relative flex size-2.5">
                  <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping motion-reduce:hidden" />
                  <span className="relative size-2.5 rounded-full bg-emerald-600" />
                </span>
                {t('Open for internships')}
              </p>
              <p className="font-display text-2xl leading-snug">{t("I'm Triya Khairun Nisa, and I'm still learning. That's the part I enjoy.")}</p>
              <p className="mt-3">{t("I'm an Informatics student at Mulawarman University. I enjoy building websites and exploring technology, and I like learning new things through projects and teamwork.")}</p>
              <dl className="mt-4 grid grid-cols-1 min-[420px]:grid-cols-2 gap-3">
                {facts.map(([Mark, label, value]) => (
                  <div key={label} className="soft-card flex items-center gap-3 rounded-2xl frost px-3 py-2">
                    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-ocean text-white"><Mark className="size-5" /></span>
                    <div className="min-w-0">
                      <dt className="label">{t(label)}</dt>
                      <dd className="font-semibold leading-snug">{t(value)}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
              <h3 className="font-display text-xl mt-4 mb-2">{t("What I'm learning now")}</h3>
              <ul className="grid sm:grid-cols-3 gap-3">
                {[
                  ['Generative AI and machine learning', 'through the Asah cohort led by Dicoding'],
                  ['Prompt engineering and software development', 'and practising them in team projects'],
                  ['English and German', 'Intermediate English and A2 German, with Goethe-Zertifikat A2'],
                ].map(([what, how]) => (
                  <li key={what} className="soft-card rounded-2xl frost border-t-4 border-leaf px-4 py-2">
                    <strong className="block leading-snug">{t(what)}</strong>
                    <span className="mt-1 block text-sm first-letter:uppercase">{t(how)}.</span>
                  </li>
                ))}
              </ul>
        </>
  )
}

function SkillsApp() {
  const { t } = useLang()
  return (
        <>
          <Title icon="skills">{t('Skills and certificates')}</Title>
          <Skills />
          <h3 className="font-display text-2xl mt-12 mb-3">{t('Certificates')}</h3>
          <ul className="grid sm:grid-cols-2 gap-4">
            {certificates.map((c) => (
              <li key={c.name} className={skillBox}>
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noreferrer" className="cert block underline underline-offset-4">
                    {c.name}
                  </a>
                ) : (
                  c.name
                )}
              </li>
            ))}
          </ul>
        </>
  )
}

const ExperienceApp = () => (
        <div className="lg:pl-[clamp(1rem,3vw,2.5rem)]">
          <Experience />
        </div>
)

function Contact() {
  const { t } = useLang()
  return (
        <>
          <div className="text-center py-4">
            <Title icon="contact" className="justify-center">{t("Let's connect")}</Title>
            <p className="text-lg">{t("I'm open to internship opportunities.")}</p>
            <a href={`mailto:${links.email}`} className="block my-6 font-display text-2xl sm:text-4xl underline underline-offset-8 break-all">{links.email}</a>
            <ul className="grid sm:grid-cols-3 gap-3">
              {[[LinkedInIcon, 'LinkedIn', 'Triya Khairun Nisa', links.linkedin], [GitHubIcon, 'GitHub', '3yakhansa', links.github], [InstagramIcon, 'Instagram', '3ya_khairun', links.instagram]].map(([Mark, name, handle, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noreferrer" className="soft-card flex max-sm:text-left sm:flex-col sm:text-center items-center gap-3 rounded-2xl frost px-3 py-3">
                    <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-ocean text-white [&>svg]:size-6"><Mark /></span>
                    <span className="min-w-0 max-w-full"><span className="block font-semibold">{name}</span><span className="block truncate text-sm">{handle}</span></span>
                  </a>
                </li>
              ))}
            </ul>
            <a href={cv} download className={`${solid} mt-6`}>{t('Download CV')}</a>
          </div>
        </>
  )
}

// Each entry is one app: a desktop icon, a taskbar button and a window.
const apps = [
  { id: 'home', label: 'Welcome', title: 'Welcome', width: '62rem', content: <Home /> },
  { id: 'projects', label: 'Projects', title: 'Projects', width: '68rem', content: <ProjectsApp /> },
  { id: 'about', label: 'About', title: 'About me', width: '60rem', content: <About /> },
  { id: 'skills', label: 'Skills', title: 'Skills and certificates', width: '68rem', content: <SkillsApp /> },
  { id: 'experience', label: 'Experience', title: 'Experience', width: '68rem', content: <ExperienceApp /> },
  { id: 'contact', label: 'Contact', title: "Let's connect", width: '40rem', content: <Contact /> },
]

export default function App() {
  return (
    <LangProvider>
      <AeroDefs />
      <Scene />
      <Desktop apps={apps} />
    </LangProvider>
  )
}
