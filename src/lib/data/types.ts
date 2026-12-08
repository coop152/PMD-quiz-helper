export type GameId = 'rescue-team' | 'explorers'

/** The personality traits the quiz awards points to. */
export type Nature =
  | 'Hardy'
  | 'Docile'
  | 'Brave'
  | 'Jolly'
  | 'Impish'
  | 'Naive'
  | 'Timid'
  | 'Hasty'
  | 'Sassy'
  | 'Calm'
  | 'Relaxed'
  | 'Lonely'
  | 'Quirky'

export type Gender = 'male' | 'female'

export interface Answer {
  text: string
  /** Points awarded to each trait when this answer is picked. */
  points: Partial<Record<Nature, number>>
}

export interface Question {
  id: string
  text: string
  answers: Answer[]
}

/** One Pokémon the quiz can give you, and the result that leads to it. */
export interface Starter {
  id: string
  species: string
  portrait: string
  /** TODO: fill in from the walkthroughs linked in PLAN.md. */
  nature: Nature | null
  gender: Gender | null
}

export interface Game {
  id: GameId
  name: string
  questions: Question[]
  starters: Starter[]
}

/** A question the user has been asked, and the answer they gave. */
export interface AnsweredQuestion {
  question: Question
  answerIndex: number
}
