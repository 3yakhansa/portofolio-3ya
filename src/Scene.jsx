// Wallpaper: open sky (CSS), cumulus clouds (HD image), thin drifting clouds and vector drops.
const Drop = ({ fill }) => <path d="M12 0C16 9 24 14 24 23a12 12 0 0 1-24 0C0 14 8 9 12 0Z" fill={fill} />
const Drops = ({ className, big, small, dots }) => (
  <svg viewBox="0 0 24 84" className={`piece ${className}`}>
    <g><Drop fill={big} />{dots && <path d="M12 0C16 9 24 14 24 23a12 12 0 0 1-24 0C0 14 8 9 12 0Z" fill="url(#dots)" />}</g>
    <g transform="translate(3.6 50) scale(.7)"><Drop fill={small} /></g>
  </svg>
)
export default function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <svg width="0" height="0"><defs><pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="2" cy="2" r="1" fill="#fff" opacity=".8" /></pattern></defs></svg>
      {[1, 2, 3].map((n) => <img key={n} src="./bg/wisp.webp" alt="" width="1600" height="400" decoding="async" className={`wisp wisp-${n}`} />)}
      <div className="wall">
        <img src="./bg/clouds.webp" alt="" width="3840" height="1606" decoding="async" className="wall-clouds" />
      </div>
      {/* The drops are placed against the screen, so they stay visible at any shape. */}
      <Drops className="drops-yellow" big="#fff27a" small="#fff27a" />
      <Drops className="drops-blue" big="#6fd6f2" small="#b4ecfb" dots />
    </div>
  )
}
