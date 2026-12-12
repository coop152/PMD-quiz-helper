/**
 * Integer scaling for the whole UI.
 *
 * Every size in the UI is expressed in "game pixels", like so: `calc(N * var(--px))`.
 * `--px` is calculated such that one "game pixel" is a whole number of physical display pixels,
 * regardless of page scale, keeping the pixellated assets sharp.
 */

/**
 * The UI is scaled so at least this many "game pixels" fit.
 * The width is based on the width of the DS screen (256) plus some extra room on the sides
 * for buttons that hang off the sides of the dialogue box.
 * (The height is taller than an DS to fit menus better.)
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
  // `resize` also fires when browser zoom changes
  window.addEventListener('resize', update)
}
