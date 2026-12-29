// A small window manager: desktop icons, draggable windows, a taskbar and a Start menu.
import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Globe, Lock, Minus, Square, X } from 'lucide-react'
import { icons } from './Aero.jsx'
import { links, cv } from './data.js'
import { useLang } from './i18n.jsx'

const Logo = () => (
  <svg viewBox="-50 -50 100 100" className="size-7" aria-hidden="true">
    {[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C-20-8-30-30-17-44C-12-50-6-49 0-41C6-49 12-50 17-44C30-30 20-8 0 0Z" fill="#ff9cc6" stroke="#fff" strokeWidth="3" />)}
    <circle r="9" fill="#ffd45a" />
  </svg>
)

function Clock() {
  const { lang } = useLang()
  const locale = lang === 'id' ? 'id-ID' : 'en-GB'
  const [now, setNow] = useState(null)
  useEffect(() => {
    setNow(new Date())
    const t = setInterval(() => setNow(new Date()), 10000)
    return () => clearInterval(t)
  }, [])
  return (
    <p className="clock text-right text-xs leading-tight font-tech px-1">
      {now && <><span className="block">{now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })}</span>
        <span className="hidden sm:block">{now.toLocaleDateString(locale, { day: '2-digit', month: 'short', year: 'numeric' })}</span></>}
    </p>
  )
}

export default function Desktop({ apps }) {
  const ids = apps.map((a) => a.id)
  // `stack` lists the open windows from back to front.
  const [stack, setStack] = useState(['home'])
  const [hidden, setHidden] = useState([]) // minimized
  const [big, setBig] = useState([]) // maximized
  const [pos, setPos] = useState({})
  const [menu, setMenu] = useState(false)
  const [picker, setPicker] = useState(false) // language choice
  const { lang, setLang, t } = useLang()
  const toFocus = useRef(null)
  const shown = stack.filter((id) => !hidden.includes(id))
  const top = shown.at(-1)

  const raise = (id) => setStack((s) => (s.at(-1) === id ? s : [...s.filter((x) => x !== id), id]))
  const open = (id) => {
    // A new window is nudged a little so it doesn't hide the one below exactly.
    if (!stack.includes(id)) setPos((p) => ({ ...p, [id]: { x: (stack.length % 4) * 22, y: (stack.length % 4) * 14 } }))
    setHidden((h) => h.filter((x) => x !== id))
    raise(id)
    setMenu(false)
    toFocus.current = id
  }
  const close = (id) => {
    setStack((s) => s.filter((x) => x !== id))
    setHidden((h) => h.filter((x) => x !== id))
    setBig((b) => b.filter((x) => x !== id))
    document.querySelector(`[data-icon="${id}"]`)?.focus({ preventScroll: true })
  }
  const minimize = (id) => setHidden((h) => [...h, id])
  const maximize = (id) => { raise(id); setBig((b) => (b.includes(id) ? b.filter((x) => x !== id) : [...b, id])) }
  const fromTaskbar = (id) => (id === top ? minimize(id) : open(id))

  useEffect(() => {
    if (!toFocus.current) return
    const win = document.getElementById(`win-${toFocus.current}`)
    toFocus.current = null
    win?.focus({ preventScroll: true })
  })

  // In-page links such as href="#projects" open the matching app.
  const openRef = useRef(open)
  openRef.current = open
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      const id = a?.getAttribute('href').slice(1)
      if (ids.includes(id)) { e.preventDefault(); openRef.current(id) }
      else if (!e.target.closest('[data-start]')) setMenu(false)
      if (!e.target.closest('[data-lang]')) setPicker(false)
    }
    document.addEventListener('click', onClick)
    if (ids.includes(location.hash.slice(1))) openRef.current(location.hash.slice(1))
    return () => document.removeEventListener('click', onClick)
  }, [])

  // The wallpaper's layers slide to a different height for each app.
  useEffect(() => {
    const i = Math.max(ids.indexOf(top), 0)
    document.querySelector('.scene')?.style.setProperty('--p', (i / (ids.length - 1)).toFixed(3))
  }, [top])

  const drag = (id) => (e) => {
    if (e.button || e.target.closest('button') || big.includes(id) || innerWidth < 768) return
    const bar = e.currentTarget, win = bar.parentElement, from = pos[id] || { x: 0, y: 0 }
    const box = win.getBoundingClientRect(), sx = e.clientX, sy = e.clientY
    bar.setPointerCapture(e.pointerId)
    let next = from
    const move = (ev) => {
      // Keep part of the title bar reachable.
      const dx = Math.min(Math.max(ev.clientX - sx, 120 - box.right), innerWidth - 120 - box.left)
      const dy = Math.min(Math.max(ev.clientY - sy, -box.top), innerHeight - 110 - box.top)
      next = { x: from.x + dx, y: from.y + dy }
      win.style.setProperty('--dx', `${next.x}px`)
      win.style.setProperty('--dy', `${next.y}px`)
    }
    const up = () => {
      bar.removeEventListener('pointermove', move)
      bar.removeEventListener('pointerup', up)
      bar.removeEventListener('pointercancel', up)
      setPos((p) => ({ ...p, [id]: next }))
    }
    bar.addEventListener('pointermove', move)
    bar.addEventListener('pointerup', up)
    bar.addEventListener('pointercancel', up)
  }

  const onKeyDown = (e) => {
    if (e.key !== 'Escape' || document.documentElement.classList.contains('locked') || e.target.closest('dialog')) return
    if (picker) setPicker(false)
    else if (menu) setMenu(false)
    else if (e.target.closest('.win') && top) close(top)
  }

  return (
    <div className="desktop" onKeyDown={onKeyDown}>
      <nav aria-label="Desktop" className="icons">
        {apps.map((a) => (
          <button key={a.id} type="button" data-icon={a.id} className="icon" onClick={() => open(a.id)}>
            {icons[a.id]}<span>{t(a.label)}</span>
          </button>
        ))}
        <button type="button" data-lang className="icon" aria-haspopup="dialog" onClick={() => { setMenu(false); setPicker(!picker) }}>
          {icons.lang}<span>{t('Language')}</span>
        </button>
        <a href={cv} download className="icon">{icons.cv}<span>CV.pdf</span></a>
      </nav>

      <main id="main">
        {apps.map((a) => {
          const isOpen = shown.includes(a.id)
          const max = big.includes(a.id)
          return (
            <section key={a.id} id={`win-${a.id}`} tabIndex={-1} role="dialog" aria-labelledby={`title-${a.id}`} inert={!isOpen}
              className={`win ${isOpen ? 'open' : ''} ${max ? 'max' : ''} ${a.id === top ? 'front' : ''}`}
              style={{ '--w': a.width, '--dx': `${pos[a.id]?.x || 0}px`, '--dy': `${pos[a.id]?.y || 0}px`, zIndex: 2 + stack.indexOf(a.id) }}
              onPointerDown={() => raise(a.id)}>
              <header className="titlebar" onPointerDown={drag(a.id)} onDoubleClick={(e) => !e.target.closest('button') && maximize(a.id)}>
                <span className="mini" aria-hidden="true">{icons[a.id]}</span>
                <p id={`title-${a.id}`} className="font-tech font-semibold truncate">{t(a.title)}</p>
                <span className="ml-auto flex">
                  <button type="button" aria-label={`${t('Minimize')} ${t(a.label)}`} onClick={() => minimize(a.id)}><Minus /></button>
                  <button type="button" aria-label={`${t(max ? 'Restore' : 'Maximize')} ${t(a.label)}`} className="max-md:hidden" onClick={() => maximize(a.id)}>{max ? <Copy /> : <Square />}</button>
                  <button type="button" aria-label={`${t('Close')} ${t(a.label)}`} className="close" onClick={() => close(a.id)}><X /></button>
                </span>
              </header>
              <div className="win-body" id={a.id}>{a.content}</div>
            </section>
          )
        })}
      </main>

      {menu && (
        <div className="startmenu" data-start>
          <p className="font-display text-2xl px-2">Triya Khairun Nisa</p>
          <p className="label px-2 mb-3">AI Engineer / Web Developer</p>
          <ul className="grid grid-cols-3 gap-1">
            {apps.map((a) => (
              <li key={a.id}><button type="button" className="icon" onClick={() => open(a.id)}>{icons[a.id]}<span>{t(a.label)}</span></button></li>
            ))}
          </ul>
          <div className="mt-3 pt-3 border-t border-ocean/15 flex items-center gap-3 px-2 text-sm font-semibold">
            <a href={links.github} target="_blank" rel="noreferrer" className="underline underline-offset-4">GitHub</a>
            <a href={links.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-4">LinkedIn</a>
            <button type="button" data-replay onClick={() => setMenu(false)} className="mi ml-auto flex items-center gap-1 rounded-full px-3 py-1"><Lock className="size-4" /> {t('Lock')}</button>
          </div>
        </div>
      )}

      {picker && (
        <div className="langmenu" data-lang role="dialog" aria-label={t('Choose a language')}>
          <p className="label px-3 pb-2">{t('Choose a language')}</p>
          {[['id', 'Bahasa Indonesia'], ['en', 'English']].map(([code, name]) => (
            <button key={code} type="button" lang={code} aria-pressed={lang === code} onClick={() => { setLang(code); setPicker(false) }}>
              <span className="font-tech uppercase">{code}</span>{name}{lang === code && <Check className="ml-auto size-4" aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}

      <div className="taskbar">
        <button type="button" data-start className="task" aria-label="Start" aria-expanded={menu} onClick={() => setMenu(!menu)}><Logo /></button>
        {apps.map((a) => (
          <button key={a.id} type="button" title={t(a.label)} aria-label={t(a.label)} aria-pressed={a.id === top}
            className={`task ${stack.includes(a.id) ? 'running' : ''}`} onClick={() => fromTaskbar(a.id)}>
            <span className="mini" aria-hidden="true">{icons[a.id]}</span>
          </button>
        ))}
        <button type="button" data-lang className="task" title={t('Language')} aria-label={t('Language')} aria-expanded={picker} onClick={() => { setMenu(false); setPicker(!picker) }}>
          <Globe className="size-6 text-ocean" />
        </button>
        <Clock />
      </div>
    </div>
  )
}
