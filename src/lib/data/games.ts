import placeholderPortrait from '../../assets/portraits/placeholder.png'
import type { Game, GameId, Question, Starter } from './types'

// PLACEHOLDER DATA: only enough to lay out the screens.
// The real questions, answers, points and starter table come from the
// walkthroughs linked in PLAN.md.

const exampleQuestions: Question[] = [
  {
    id: 'pitch-black-room',
    text: 'You are suddenly locked inside a pitch-black room! What do you do?',
    answers: [
      { text: 'Kick the door.', points: { Timid: 2 } },
      { text: 'Cry.', points: { Lonely: 2 } },
      { text: 'Clean it.', points: { Impish: 2, Quirky: 1 } },
    ],
  },
  {
    id: 'placeholder-2',
    text: 'Placeholder question two?',
    answers: [
      { text: 'Answer A.', points: {} },
      { text: 'Answer B.', points: {} },
    ],
  },
  {
    id: 'placeholder-3',
    text: 'Placeholder question three?',
    answers: [
      { text: 'Answer A.', points: {} },
      { text: 'Answer B.', points: {} },
      { text: 'Answer C.', points: {} },
    ],
  },
]

/** Placeholder natures, not the real table. A missing gender is unavailable. */
function placeholderStarters(table: [species: string, natures: Starter['natures']][]): Starter[] {
  return table.map(([species, natures]) => ({
    id: species.toLowerCase(),
    species,
    portrait: placeholderPortrait,
    natures,
  }))
}

export const games: Game[] = [
  {
    id: 'rescue-team',
    name: 'Red/Blue Rescue Team',
    questions: exampleQuestions,
    starters: placeholderStarters([
      ['Bulbasaur', { male: 'Hardy', female: 'Docile' }],
      ['Charmander', { male: 'Brave', female: 'Jolly' }],
      ['Squirtle', { male: 'Impish', female: 'Naive' }],
      ['Pikachu', { male: 'Timid', female: 'Hasty' }],
      ['Meowth', { female: 'Sassy' }],
      ['Psyduck', { male: 'Calm', female: 'Relaxed' }],
    ]),
  },
  {
    id: 'explorers',
    name: 'Explorers of Time/Darkness/Sky',
    questions: exampleQuestions,
    starters: placeholderStarters([
      ['Bulbasaur', { male: 'Hardy', female: 'Docile' }],
      ['Charmander', { male: 'Brave', female: 'Jolly' }],
      ['Squirtle', { male: 'Impish', female: 'Naive' }],
      ['Pikachu', { male: 'Timid', female: 'Hasty' }],
      ['Turtwig', { male: 'Lonely' }],
      ['Chimchar', { male: 'Quirky', female: 'Calm' }],
    ]),
  },
]

export function getGame(id: GameId): Game {
  return games.find((g) => g.id === id)!
}
