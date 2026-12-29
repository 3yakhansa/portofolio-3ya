// Original Frutiger Aero illustrations, drawn in SVG. Gradients are defined once in <AeroDefs />.
const Grad = ({ id, a, b }) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
)
export const AeroDefs = () => (
  <svg width="0" height="0" className="absolute" aria-hidden="true">
    <defs>
      <Grad id="gBlue" a="#2f9fd6" b="#a6ecf5" />
      <Grad id="gGreen" a="#4fae45" b="#d2f59a" />
      <Grad id="gSun" a="#ffb52e" b="#fff3a0" />
      <Grad id="gShine" a="rgba(255,255,255,.95)" b="rgba(255,255,255,0)" />
    </defs>
  </svg>
)

const Icon = ({ children }) => <svg viewBox="0 0 64 64" className="size-12 sm:size-14 shrink-0 drop-shadow-lg" aria-hidden="true">{children}</svg>
const Shine = ({ cx = 32, cy = 17, rx = 17, ry = 9 }) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#gShine)" />
const Tile = ({ fill, children }) => (
  <Icon><rect x="3" y="3" width="58" height="58" rx="18" fill={`url(#${fill})`} stroke="#fff" strokeWidth="2" />{children}<Shine cy={17} rx={25} ry={12} /></Icon>
)
const white = { fill: 'none', stroke: '#fff', strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const icons = {
  home: <Tile fill="gBlue"><path d="M15 31 32 17l17 14M20 29v19h24V29M28 48V37h8v11" {...white} /></Tile>,
  cv: <Tile fill="gSun"><path d="M21 15h16l8 8v27H21zM37 15v9h8M27 33h12M27 41h12" {...white} /></Tile>,
  projects: <Tile fill="gBlue"><path d="M17 22h11l4 5h15v17H17z" {...white} /></Tile>,
  about: <Tile fill="gGreen"><circle cx="32" cy="23" r="8" {...white} /><path d="M17 48c0-10 7-14 15-14s15 4 15 14z" {...white} /></Tile>,
  skills: <Tile fill="gBlue"><path d="M29 14h6l1 5 3 1.3 4.300-2.800 4.200 4.200-2.800 4.300L46 29l5 1v6l-5 1-1.300 3 2.800 4.300-4.200 4.200-4.300-2.800-3 1.300-1 5h-6l-1-5-3-1.300-4.300 2.800-4.200-4.200 2.800-4.300L18 37l-5-1v-6l5-1 1.300-3-2.800-4.300 4.200-4.200 4.300 2.800 3-1.300z" {...white} strokeWidth="3.500" /><circle cx="32" cy="33" r="6" {...white} strokeWidth="3.500" /></Tile>,
  experience: <Tile fill="gSun"><rect x="14" y="23" width="36" height="26" rx="5" {...white} /><path d="M25 23v-4q0-3 3-3h8q3 0 3 3v4M14 34q18 8 36 0M32 35v5" {...white} /></Tile>,
  lang: <Tile fill="gBlue"><circle cx="32" cy="33" r="18" {...white} strokeWidth="3.5" /><path d="M14 33h36M32 15c-12 10-12 26 0 36M32 15c12 10 12 26 0 36" {...white} strokeWidth="3.5" /></Tile>,
  contact: <Tile fill="gGreen"><path d="M16 23h32v23H16zM16 24l16 13 16-13" {...white} /></Tile>,
}
