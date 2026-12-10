import type { GameId, Gender } from './data/types'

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

/** How this site names each gender. */
export const genderNames: Record<Gender, string> = { male: 'Male', female: 'Female' }

/** What to answer to the game's gender question. Rescue Team words its options "Boy" and "Girl". */
export function genderAnswer(game: GameId, gender: Gender): string {
  if (game === 'rescue-team') return gender === 'male' ? 'Boy' : 'Girl'
  return genderNames[gender]
}
