import { explorersSkyQuestions } from './questions/explorers-sky'
import { explorersTimeDarknessQuestions } from './questions/explorers-time-darkness'
import { rescueTeamQuestions } from './questions/rescue-team'
import { NATURES, type Game, type GameId, type Starter } from './types'

/** Gives all Portraits keyed by lowercase species name, from files named <dex number>-<species>.png. */
/** 
 * Gives a list of portraits, keyed by species name (lowercase). 
 * Takes a list of image paths from import.meta.glob,
 * with files named in this format: `<dex number>-<species>.png`.
*/
function portraitsBySpecies(files: Record<string, string>): Record<string, string> {
  const portraits: Record<string, string> = {}
  for (const [path, url] of Object.entries(files)) {
    const species = path.match(/\d+-(\w+)\.png$/)![1]
    portraits[species] = url
  }
  return portraits
}

const rescueTeamPortraits = portraitsBySpecies(
  import.meta.glob<string>('../../assets/portraits/rescue-team/*.png', { eager: true, import: 'default' }),
)

const explorersPortraits = portraitsBySpecies(
  import.meta.glob<string>('../../assets/portraits/explorers/*.png', { eager: true, import: 'default' }),
)

/** Rescue Team lacks the Bold, Quiet and Rash natures from the Explorers games. */
const rescueTeamNatures = NATURES.filter((n) => !['Bold', 'Quiet', 'Rash'].includes(n))

/** Red/Blue Rescue Team's starters. */
const rescueTeamStarters: [string, Starter['natures']][] = [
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
]

/** Explorers of Time and Darkness' starters. */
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

/** 
 * Explorers of Sky's starters.
 * Sky removes Munchlax, makes Meowth and Skitty gender-limited,
 * and adds Vulpix, Eevee, Phanpy, Shinx and Riolu. */
const explorersSkyStarters: [string, Starter['natures']][] = [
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
]

/** Makes a list of starters, given their `portrait`s, names and natures. */
function starters(portraits: Record<string, string>, table: [string, Starter['natures']][]): Starter[] {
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
    starters: starters(rescueTeamPortraits, rescueTeamStarters),
  },
  // Time and Darkness share their questions and starters, but they give different points for the gender you pick.
  {
    id: 'explorers-time',
    name: 'Explorers of Time',
    natures: NATURES,
    questions: explorersTimeDarknessQuestions,
    starters: starters(explorersPortraits, explorersStarters),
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
    starters: starters(explorersPortraits, explorersSkyStarters),
    // Sky gives extra points depending on gender if you answer "Yes" to having played Time or Darkness.
    // Generally, these points guide you towards getting one of the new starters.
    returningPlayer: {
      male: { Relaxed: 4, Hasty: 4, Sassy: 4 },
      female: { Relaxed: 4, Jolly: 4 },
    },
  },
]

export function getGame(id: GameId): Game {
  return games.find((g) => g.id === id)!
}
