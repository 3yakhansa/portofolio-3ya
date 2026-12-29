import { links, cv, certificates } from './data.js'
import Scene from './Scene.jsx'
import Desktop from './Desktop.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.tsx'
import Projects from './components/Projects.tsx'
import { AeroDefs, icons } from './Aero.jsx'

const skillBox = 'skill-box frost rounded-[1.25rem] px-5 py-[1.1rem] shadow-[0_14px_28px_rgb(20_80_120/.28),0_3px_8px_rgb(20_80_120/.18),inset_0_-3px_0_#bdedf2] transition hover:-translate-y-1 hover:shadow-[0_22px_38px_rgb(20_80_120/.34),inset_0_-3px_0_#65b9e8]'
const btn = 'mi inline-block rounded-full px-6 py-3 font-semibold transition hover:-translate-y-0.5 active:scale-95'
const solid = `${btn} bg-ocean text-white`
const soft = `${btn} glass`

const Title = ({ icon, children, className = '' }) => (
  <div className={`flex items-center gap-4 mb-8 ${className}`}>{icons[icon]}<h2 className="text-4xl sm:text-5xl">{children}</h2></div>
)
// Each entry is one app: a desktop icon, a taskbar button and a window.
const apps = [
  { id: 'home', label: 'Welcome', title: 'Welcome', width: '62rem', content: (
        <div className="grid md:grid-cols-5 gap-6 md:gap-8 items-center">
          <div className="order-2 md:order-1 md:col-span-3 py-2 sm:px-3">
            <p className="hero-in label">AI Engineer / Web Developer</p>
            <h1 className="text-[2.5rem] sm:text-6xl mt-3 leading-[1.05]">
              {['Hi, I\'m Triya!', 'Nice to meet you.'].map((line, i) => (
                <span key={line} className="line" style={{ animationDelay: `${0.2 + i * 0.12}s` }}>{line} </span>
              ))}
            </h1>
            <p className="hero-in mt-5 text-lg max-w-md" style={{ animationDelay: '.5s' }}>My name is Triya Khairun Nisa, an Informatics student who enjoys building websites and AI services. I'm open to internships.</p>
            <div className="hero-in mt-8 flex flex-wrap gap-3" style={{ animationDelay: '.65s' }}>
              <a href="#projects" className={solid}>Explore my work</a>
              <a href="#contact" className={soft}>Contact me</a>
              <a href={cv} download className={soft}>Download CV</a>
            </div>
          </div>
          <div className="par-hero order-1 md:order-2 md:col-span-2 mx-auto"><div className="buddy grid w-48 sm:w-[min(23rem,80vw)] aspect-square place-items-center rounded-full bg-white border-4 border-white shadow-[0_30px_60px_rgb(25_70_91/.22)]">
              <img src="./buddy.webp" alt="Blue buddy avatar" width="640" height="640" className="w-[64%]" />
            </div></div>
        </div>
  ) },
  { id: 'projects', label: 'Projects', title: 'Projects', width: '68rem', content: (
        <>
          <Title icon="projects">Selected projects</Title>

          <Projects />
        </>
  ) },
  { id: 'about', label: 'About', title: 'About me', width: '54rem', content: (
        <>
          <Title icon="about">About me</Title>
          <div className="grid md:grid-cols-[18rem_1fr] gap-10 items-center">
            <img src="./me-portrait.jpg" alt="Triya Khairun Nisa" width="600" height="750" loading="lazy" className="w-56 md:w-full mx-auto aspect-[4/5] object-cover rounded-t-full rounded-b-3xl border-4 border-white shadow-xl" />
            <div>
              <p className="font-display text-2xl sm:text-3xl leading-snug">I'm Triya Khairun Nisa, and I'm still learning. That's the part I enjoy.</p>
              <p className="mt-4 text-lg">I'm an Informatics student at Mulawarman University. I enjoy building websites and exploring technology, and I like learning new things through projects and teamwork.</p>
              <h3 className="font-display text-2xl mt-8 mb-2">What I'm learning now</h3>
              <ul>
                {[
                  ['Generative AI and machine learning', 'through the Asah cohort led by Dicoding'],
                  ['Prompt engineering and software development', 'and practising them in team projects'],
                  ['German and English', 'German at A2 so far, English still improving'],
                ].map(([what, how]) => (
                  <li key={what} className="row border-t-2 border-leaf py-3"><strong>{what}</strong>, {how}.</li>
                ))}
              </ul>
            </div>
          </div>
        </>
  ) },
  { id: 'skills', label: 'Skills', title: 'Skills and certificates', width: '68rem', content: (
        <>
          <Title icon="skills">Skills and certificates</Title>
          <Skills />
          <h3 className="font-display text-2xl mt-12 mb-3">Certificates</h3>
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
  ) },
  { id: 'experience', label: 'Experience', title: 'Experience', width: '68rem', content: (
        <div className="lg:pl-[clamp(1rem,3vw,2.5rem)]">
          <Experience />
        </div>
  ) },
  { id: 'contact', label: 'Contact', title: "Let's connect", width: '40rem', content: (
        <>
          <div className="text-center py-4">
            <Title icon="contact" className="justify-center">Let's connect</Title>
            <p className="text-lg">I'm open to internship opportunities.</p>
            <a href={`mailto:${links.email}`} className="block my-6 font-display text-2xl sm:text-4xl underline underline-offset-8 break-all">{links.email}</a>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={links.github} target="_blank" rel="noreferrer" className={soft}>GitHub</a>
              <a href={links.linkedin} target="_blank" rel="noreferrer" className={soft}>LinkedIn</a>
              <a href={cv} download className={solid}>Download CV</a>
            </div>
          </div>
        </>
  ) },
]

export default function App() {
  return (
    <>
      <AeroDefs />
      <Scene />
      <Desktop apps={apps} />
    </>
  )
}
