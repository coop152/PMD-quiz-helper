export type GameId = 'rescue-team' | 'explorers-time' | 'explorers-darkness' | 'explorers-sky'

/** Every personality trait the quizzes award points to. Each game uses some of them (Game.natures). */
export const NATURES = [
  'Hardy',
  'Docile',
  'Brave',
  'Jolly',
  'Impish',
  'Naive',
  'Timid',
  'Hasty',
  'Sassy',
  'Calm',
  'Relaxed',
  'Lonely',
  'Quirky',
  'Bold',
  'Quiet',
  'Rash',
] as const

export type Nature = (typeof NATURES)[number]

export type Gender = 'male' | 'female'

export interface Answer {
  text: string
  /** Points awarded to each trait when this answer is picked. */
  points: Points
  /** A question the game asks straight after this answer. It's in the same category, so doesn't count towards the quiz's length. */
  followUp?: Question
}

/** Points for some traits. */
export type Points = Partial<Record<Nature, number>>

export interface Question {
  id: string
  /** The game asks at most one question from each category. */
  category: string
  text: string
  answers: Answer[]
}

/** One Pokémon the quiz can give you, and the results that lead to it. */
export interface Starter {
  id: string
  species: string
  portrait: string
  /** The nature that gives this Pokémon for each gender. A missing gender means it can't be had as that gender. */
  natures: Partial<Record<Gender, Nature>>
}

export interface Game {
  id: GameId
  name: string
  /** The traits this game's quiz scores: the result is whichever of these has the most points. */
  natures: readonly Nature[]
  questions: Question[]
  starters: Starter[]
  /** Points the gender question adds for each answer, if any. */
  genderPoints?: Record<Gender, Points>
  /**
   * Explorers of Sky's opening question, "Did you play Explorers of Time or Explorers of Darkness?".
   * It gives no points itself, but answering Yes adds `points` for the chosen gender after the gender
   * question.
   */
  returningPlayer?: {
    question: string
    points: Record<Gender, Points>
  }
}

/** A question the user has been asked, and the answer they gave. */
export interface AnsweredQuestion {
  question: Question
  answerIndex: number
}
