export type GameId = 'rescue-team' | 'explorers-time' | 'explorers-darkness' | 'explorers-sky'

/** 
 * The natures that the quizzes assign to you.
 * Red/Blue Rescue Team doesn't use all of them (see Game.natures for the correct list).
 */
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
  /** How many points are awarded to each nature when this answer is picked. */
  points: Points
  /**
   * A follow-up question that is asked right after this answer. Doesn't count towards the quiz's length.
   * Only used for one question in Red/Blue.
   */
  followUp?: Question
}

export type Points = Partial<Record<Nature, number>>

export interface Question {
  id: string
  /**
   * The nature category. The game only asks one question for each category,
   * so this can be used to narrow the list down.
   */
  category: string
  text: string
  answers: Answer[]
}

/** All the required info for one possible starter in a game. */
export interface Starter {
  id: string
  species: string
  portrait: string
  /**
   * For each gender, gives the nature required to get the Pokemon on the quiz.
   * If a gender is missing, that starter cannot be that gender.
   */
  natures: Partial<Record<Gender, Nature>>
}

/** All the required info for one game (e.g. Rescue Team, Explorers Time/Darkness or Sky). */
export interface Game {
  id: GameId
  name: string
  /** The natures used in this game's quiz. */
  natures: readonly Nature[]
  questions: Question[]
  starters: Starter[]
  /** How many points added for picking a certain gender, if any. */
  genderPoints?: Record<Gender, Points>
  /**
   * In Explorers of Sky specifically, if you answer "Yes" to having played Time or Darkness
   * at the start of the quiz, you get extra points depending on your chosen gender.
   */
  returningPlayer?: Record<Gender, Points>
}

/**
 * A quiz question paired with the answer that the user gave.
 * Used to adjust results if the user accidentally picked the wrong answer.
 */
export interface AnsweredQuestion {
  question: Question
  answerIndex: number
}
