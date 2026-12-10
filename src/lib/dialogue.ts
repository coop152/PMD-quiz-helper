import type { Gender } from './data/types'

/** How a run of dialogue text is coloured. */
export type Tone = 'highlight' | 'dim' | 'pokemon'

/** A run of dialogue text, optionally coloured: highlighted (yellow), dimmed (grey) or a Pokémon's name (green). */
export type Segment = string | { text: string; tone?: Tone }

/** A paragraph of dialogue: plain text, or a list of segments. */
export type Paragraph = string | Segment[]

/** The text shown in the bottom dialogue box. */
export type Dialogue = Paragraph[]

export function highlight(text: string): Segment {
  return { text, tone: 'highlight' }
}

export function dim(text: string): Segment {
  return { text, tone: 'dim' }
}

export function pokemon(text: string): Segment {
  return { text, tone: 'pokemon' }
}

/** What to answer when the game asks if you're a boy or a girl. */
export const genderAnswers: Record<Gender, string> = { male: 'Boy', female: 'Girl' }
