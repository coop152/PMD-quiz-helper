import fontLicense from '../assets/fonts/extended-font/license.txt?raw'
import fontReadme from '../assets/fonts/extended-font/readme.txt?raw'

export interface License {
  /** What the license covers. */
  name: string
  /** The license text, split into paragraphs. (Paragraphs can contain line breaks.) */
  paragraphs: string[]
}

/**
 * Splits a hard-wrapped text file into paragraphs.
 * Paragraphs breaks are decided by blank lines, and all-caps lines are headings.
 * Lines of dashes are removed.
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

/** 
 * Splits a hard-wrapped text file into paragraphs.
 * Doesn't handle headings or separator lines like reflow() does.
 */
function keepLines(text: string): string[] {
  return stripBom(text)
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.trim())
    .filter(Boolean)
}

function stripBom(text: string) {
  return text.replace(/^\uFEFF/, '')
}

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
