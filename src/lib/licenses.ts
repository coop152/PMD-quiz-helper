import fontLicense from '../assets/fonts/extended-font/license.txt?raw'
import fontReadme from '../assets/fonts/extended-font/readme.txt?raw'

export interface License {
  /** What the license covers. */
  name: string
  /** The license text, as paragraphs. Line breaks within a paragraph are kept. */
  paragraphs: string[]
}

/**
 * Turns a hard-wrapped plain-text file into paragraphs: blank lines separate
 * paragraphs, all-caps lines are headings, and lines of dashes are dropped.
 */
function reflow(text: string): string[] {
  text = stripBom(text)
  const paragraphs: string[] = []
  for (const block of text.split(/\r?\n\s*\r?\n/)) {
    let lines: string[] = []
    const flush = () => {
      if (lines.length) paragraphs.push(lines.join(' '))
      lines = []
    }
    for (const raw of block.split(/\r?\n/)) {
      const line = raw.trim()
      if (!line || /^-+$/.test(line)) {
        flush()
      } else if (/^[^a-z]+$/.test(line) && /[A-Z]{3}/.test(line)) {
        flush()
        paragraphs.push(line)
      } else {
        lines.push(line)
      }
    }
    flush()
  }
  return paragraphs
}

/** Splits a plain-text file into paragraphs at blank lines, keeping its line breaks. */
function keepLines(text: string): string[] {
  return stripBom(text)
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.trim())
    .filter(Boolean)
}

function stripBom(text: string) {
  return text.replace(/^\uFEFF/, '')
}

// The font's readme asks that it be distributed with all the files from its
// archive, so both the license and the readme are shown.
export const licenses: License[] = [
  {
    name: 'Pokémon Mystery Dungeon assets',
    paragraphs: [
      'The visual and audio assets from the Pokémon Mystery Dungeon games used by this tool are copyright Nintendo and Spike Chunsoft.',
      'This is an unofficial fan-made tool, and is not affiliated with or endorsed by them.',
    ],
  },
  { name: 'PKMN Mystery Dungeon (Extended) font: license', paragraphs: reflow(fontLicense) },
  { name: 'PKMN Mystery Dungeon (Extended) font: readme', paragraphs: keepLines(fontReadme) },
]
