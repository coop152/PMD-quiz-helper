import type { GameId, Gender } from './data/types'

/** How a chunk of dialogue text is coloured. */
export type Tone = 'highlight' | 'dim' | 'pokemon'

/** A chunk of dialogue text, with some formatting options: highlighted (yellow), dimmed (grey) or a Pokemon name (green). */
export type Segment = string | { text: string; tone?: Tone }

/** A paragraph of dialogue. Either plain text or a list of segments. */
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

/** The name for each gender on the website. */
export const genderNames: Record<Gender, string> = { male: 'Male', female: 'Female' }

/** How each game refers to the genders. Rescue Team uses "Boy" and "Girl", Explorers uses "Male" and "Female". */
export function genderAnswer(game: GameId, gender: Gender): string {
  if (game === 'rescue-team') return gender === 'male' ? 'Boy' : 'Girl'
  return genderNames[gender]
}
