/**
 * Integer scaling.
 *
 * Every size in the UI is expressed in "game pixels" as `calc(N * var(--px))`.
 * `--px` is chosen so that one game pixel is always a whole number of *device*
 * pixels, which keeps the pixel art and the pixel font sharp.
 */

/**
 * The UI is scaled so at least this many game pixels fit. The width is one DS
 * screen (256) plus room on both sides for the buttons that hang off the
 * dialogue box's left edge (26 + 2 gap each side, keeping things centred).
 * The height is taller than one screen so menus and dialogue both fit.
 */
const BASE_WIDTH = 256 + 2 * 28
const BASE_HEIGHT = 256

function update() {
  const dpr = window.devicePixelRatio || 1
  const factor = Math.max(
    1,
    Math.floor(Math.min((window.innerWidth * dpr) / BASE_WIDTH, (window.innerHeight * dpr) / BASE_HEIGHT)),
  )
  document.documentElement.style.setProperty('--px', `${factor / dpr}px`)
}

export function startIntegerScaling() {
  update()
  // `resize` also fires on browser zoom, which changes devicePixelRatio.
  window.addEventListener('resize', update)
}
