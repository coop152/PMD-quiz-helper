import { explorersSkyQuestions } from './questions/explorers-sky'
import { explorersTimeDarknessQuestions } from './questions/explorers-time-darkness'
import { rescueTeamQuestions } from './questions/rescue-team'
import { NATURES, type Game, type GameId, type Starter } from './types'

/** Portraits keyed by lowercase species, from files named <dex number>-<species>.png. */
function portraitsBySpecies(files: Record<string, string>): Record<string, string> {
  return Object.fromEntries(Object.entries(files).map(([path, url]) => [path.match(/\d+-(\w+)\.png$/)![1], url]))
}

const rescueTeamPortraits = portraitsBySpecies(
  import.meta.glob<string>('../../assets/portraits/rescue-team/*.png', { eager: true, import: 'default' }),
)

// Time, Darkness and Sky share their portraits.
const explorersPortraits = portraitsBySpecies(
  import.meta.glob<string>('../../assets/portraits/explorers/*.png', { eager: true, import: 'default' }),
)

/** The natures Rescue Team scores; Explorers adds Bold, Quiet and Rash. */
const rescueTeamNatures = NATURES.filter((n) => !['Bold', 'Quiet', 'Rash'].includes(n))

// The starter tables are from Bulbapedia: the Rescue Team walkthrough (Chapter 0, "Gender differences")
// and the "Personality quiz" article for Explorers.

/** Explorers of Time and Darkness's starters; Sky changes some and adds more. */
const explorersStarters: [string, Starter['natures']][] = [
  ['Bulbasaur', { male: 'Lonely', female: 'Docile' }],
  ['Charmander', { male: 'Docile', female: 'Brave' }],
  ['Squirtle', { male: 'Quirky', female: 'Bold' }],
  ['Pikachu', { male: 'Brave', female: 'Hasty' }],
  ['Meowth', { male: 'Sassy', female: 'Relaxed' }],
  ['Chikorita', { male: 'Calm', female: 'Quiet' }],
  ['Cyndaquil', { male: 'Timid', female: 'Calm' }],
  ['Totodile', { male: 'Jolly', female: 'Sassy' }],
  ['Treecko', { male: 'Quiet', female: 'Hardy' }],
  ['Torchic', { male: 'Hardy', female: 'Rash' }],
  ['Mudkip', { male: 'Rash', female: 'Lonely' }],
  ['Skitty', { male: 'Hasty', female: 'Naive' }],
  ['Turtwig', { male: 'Bold', female: 'Timid' }],
  ['Chimchar', { male: 'Naive', female: 'Impish' }],
  ['Piplup', { male: 'Impish', female: 'Quirky' }],
  ['Munchlax', { male: 'Relaxed', female: 'Jolly' }],
]

/** Starters with their portraits from `portraits`, keyed by lowercase species. A missing gender is unavailable. */
function starters(portraits: Record<string, string>, table: [species: string, natures: Starter['natures']][]): Starter[] {
  return table.map(([species, natures]) => ({
    id: species.toLowerCase(),
    species,
    portrait: portraits[species.toLowerCase()],
    natures,
  }))
}

export const games: Game[] = [
  {
    id: 'rescue-team',
    name: 'Red/Blue Rescue Team',
    natures: rescueTeamNatures,
    questions: rescueTeamQuestions,
    // From Bulbapedia's walkthrough, Chapter 0, "Gender differences".
    starters: starters(rescueTeamPortraits, [
      ['Bulbasaur', { male: 'Docile', female: 'Calm' }],
      ['Charmander', { male: 'Hardy', female: 'Brave' }],
      ['Squirtle', { male: 'Jolly', female: 'Relaxed' }],
      ['Pikachu', { male: 'Impish', female: 'Hardy' }],
      ['Meowth', { male: 'Quirky' }],
      ['Psyduck', { male: 'Relaxed', female: 'Lonely' }],
      ['Machop', { male: 'Brave' }],
      ['Cubone', { male: 'Lonely', female: 'Impish' }],
      ['Eevee', { female: 'Naive' }],
      ['Chikorita', { female: 'Docile' }],
      ['Cyndaquil', { male: 'Timid' }],
      ['Totodile', { male: 'Naive', female: 'Jolly' }],
      ['Treecko', { male: 'Sassy', female: 'Quirky' }],
      ['Torchic', { male: 'Hasty', female: 'Sassy' }],
      ['Mudkip', { male: 'Calm', female: 'Timid' }],
      ['Skitty', { female: 'Hasty' }],
    ]),
  },
  // Time and Darkness share their questions and starters, but the gender question adds different points.
  {
    id: 'explorers-time',
    name: 'Explorers of Time',
    natures: NATURES,
    questions: explorersTimeDarknessQuestions,
    starters: starters(explorersPortraits, explorersStarters),
    // The natures of the Water-type starters.
    genderPoints: {
      male: { Jolly: 1, Impish: 1, Quirky: 1, Rash: 1 },
      female: { Sassy: 1, Lonely: 1, Quirky: 1, Bold: 1 },
    },
  },
  {
    id: 'explorers-darkness',
    name: 'Explorers of Darkness',
    natures: NATURES,
    questions: explorersTimeDarknessQuestions,
    starters: starters(explorersPortraits, explorersStarters),
    // The natures of the Fire-type starters.
    genderPoints: {
      male: { Hardy: 1, Docile: 1, Naive: 1, Timid: 1 },
      female: { Brave: 1, Impish: 1, Calm: 1, Rash: 1 },
    },
  },
  {
    id: 'explorers-sky',
    name: 'Explorers of Sky',
    natures: NATURES,
    questions: explorersSkyQuestions,
    // Sky drops Munchlax, makes Meowth and Skitty one gender only, and adds Vulpix, Eevee, Phanpy, Shinx and Riolu.
    starters: starters(explorersPortraits, [
      ['Bulbasaur', { male: 'Lonely', female: 'Docile' }],
      ['Charmander', { male: 'Docile', female: 'Brave' }],
      ['Squirtle', { male: 'Quirky', female: 'Bold' }],
      ['Pikachu', { male: 'Brave', female: 'Hasty' }],
      ['Vulpix', { female: 'Relaxed' }],
      ['Eevee', { female: 'Jolly' }],
      ['Chikorita', { male: 'Calm', female: 'Quiet' }],
      ['Cyndaquil', { male: 'Timid', female: 'Calm' }],
      ['Totodile', { male: 'Jolly', female: 'Sassy' }],
      ['Phanpy', { male: 'Relaxed' }],
      ['Treecko', { male: 'Quiet', female: 'Hardy' }],
      ['Torchic', { male: 'Hardy', female: 'Rash' }],
      ['Mudkip', { male: 'Rash', female: 'Lonely' }],
      ['Skitty', { female: 'Naive' }],
      ['Turtwig', { male: 'Bold', female: 'Timid' }],
      ['Chimchar', { male: 'Naive', female: 'Impish' }],
      ['Piplup', { male: 'Impish', female: 'Quirky' }],
      ['Shinx', { male: 'Hasty' }],
      ['Riolu', { male: 'Sassy' }],
    ]),
    // The natures of the starters Sky adds: Phanpy, Shinx and Riolu if male; Vulpix and Eevee if female.
    returningPlayer: {
      question: 'Did you play Explorers of Time or Explorers of Darkness?',
      points: {
        male: { Relaxed: 4, Hasty: 4, Sassy: 4 },
        female: { Relaxed: 4, Jolly: 4 },
      },
    },
  },
]

export function getGame(id: GameId): Game {
  return games.find((g) => g.id === id)!
}
