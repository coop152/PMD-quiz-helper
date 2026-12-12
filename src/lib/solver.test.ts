import { describe, expect, it } from 'vitest'
import { games, getGame } from './data/games'
import type { Answer, Game, Gender, Nature, Question } from './data/types'
import {
  answerKey,
  bestPossibleGain,
  genderQuestionPoints,
  marginKey,
  natureTotals,
  outcomeFor,
  reachability,
  recommendAnswer,
  recommendReturningPlayer,
  type Totals,
} from './solver'

const rescueTeam = getGame('rescue-team')

/** Makes a `Totals` with the given points, and 0 for every other nature. */
function totals(points: Partial<Totals> = {}): Totals {
  return { ...natureTotals([]), ...points }
}

/** Finds the game's question whose text includes `text`, so tests don't have to write out the whole question. */
function question(game: Game, text: string): Question {
  const found = game.questions.find((q) => q.text.includes(text))
  if (!found) throw new Error(`No question matching "${text}"`)
  return found
}

/** Returns the text of the answer the solver recommends, for the question that includes `text`. */
function pick(game: Game, target: Nature, t: Totals, text: string): string {
  const q = question(game, text)
  return q.answers[recommendAnswer(game, target, t, q).index].text
}

describe('recommendAnswer: the worked examples (Rescue Team, Pikachu ♂ = Impish)', () => {
  it('1: raises the target', () => {
    expect(pick(rescueTeam, 'Impish', totals(), 'Do you like pranks?')).toBe('Yes.')
  })

  it('2: raises the target even if a rival gets some too, as long as the target stays ahead', () => {
    expect(pick(rescueTeam, 'Impish', totals(), 'pitch-black room')).toBe('Clean it.')
  })

  it("3: won't raise the target if it puts a rival in the lead", () => {
    expect(pick(rescueTeam, 'Impish', totals({ Impish: 2, Brave: 2 }), 'A human hand')).toBe('Scream and run.')
  })

  it('4: spreads stray points over low natures rather than stacking them', () => {
    expect(pick(rescueTeam, 'Impish', totals({ Impish: 4, Brave: 4 }), 'You win a lottery!')).toBe('Save it.')
  })

  it("5: counts the gender question's points (Explorers of Time ♂, Piplup = Impish)", () => {
    const time = getGame('explorers-time')
    const t = natureTotals([], ...genderQuestionPoints(time, 'male', null))
    expect(t).toMatchObject({ Impish: 1, Rash: 1, Jolly: 1, Quirky: 1 })
    // "Yes." gives +4 to Rash, which puts it way ahead of Impish.
    // "No." only gives +2 to Hardy, so Impish is just 1 point behind.
    expect(pick(time, 'Impish', t, 'accidentally revealed a personal secret')).toBe('No.')
  })
})

describe('recommendAnswer: edge cases', () => {
  it('values an answer with a follow-up by its best follow-up answer', () => {
    const alien = question(rescueTeam, 'alien invasion')
    const choice = recommendAnswer(rescueTeam, 'Brave', totals(), alien)
    expect(alien.answers[choice.index].text).toBe('Fight.')
    // Scored the same as picking "Fight." and then "Refuse." (+4 Brave in total).
    expect(choice.key).toEqual(marginKey(rescueTeam, totals({ Brave: 4 }), 'Brave'))

    const followUp = alien.answers[choice.index].followUp!
    expect(followUp.answers[recommendAnswer(rescueTeam, 'Brave', totals(), followUp).index].text).toBe('Refuse.')
  })

  it("fights the aliens for the sake of a harmless follow-up answer when that's the least bad option", () => {
    // None of these answers help Hardy, so the solver should pick the least harmful one.
    // "Fight." then "Rule with the aliens." spreads the points out over two natures,
    // which is better than giving +2 to just one ("Run." or "Ignore.").
    // "Fight." then "Refuse." (+4 Brave) would be the worst.
    const alien = question(rescueTeam, 'alien invasion')
    expect(pick(rescueTeam, 'Hardy', totals(), 'alien invasion')).toBe('Fight.')
    const followUp = alien.answers[0].followUp!
    expect(followUp.answers[recommendAnswer(rescueTeam, 'Hardy', totals(), followUp).index].text).toBe(
      'Rule with the aliens.',
    )
  })

  it('breaks exact ties by picking the answer listed first', () => {
    // "Kick the door." and "Cry." both give +2 to some other nature, so they're equally good for Hardy.
    // "Clean it." gives out more points, so it's worse.
    expect(pick(rescueTeam, 'Hardy', totals(), 'pitch-black room')).toBe('Kick the door.')
  })

  it('picks the least harmful answer when none helps the target', () => {
    // Nothing gives Lonely points. "Love them!" puts 2 points on Jolly,
    // but "Don't care." splits them over two natures, which is less harmful.
    expect(pick(rescueTeam, 'Lonely', totals(), 'summer festival')).toBe("Don't care.")
  })
})

describe('reachability', () => {
  const gain = bestPossibleGain(rescueTeam, new Set(), 8, 'Impish')

  it('adds up the best category gains for the questions left', () => {
    expect(gain).toBeGreaterThan(0)
    expect(bestPossibleGain(rescueTeam, new Set(), 0, 'Impish')).toBe(0)
    expect(bestPossibleGain(rescueTeam, new Set(), 1, 'Impish')).toBe(2) // Rescue Team never gives more than +2 Impish per question.
    // Used categories are skipped. The Impish category is gone, but other categories can still give +2.
    expect(bestPossibleGain(rescueTeam, new Set(['Impish']), 1, 'Impish')).toBe(2)
  })

  it('is possible while the target can still overtake the leader', () => {
    expect(reachability(rescueTeam, totals({ Brave: gain - 1 }), 'Impish', new Set(), 8)).toBe('possible')
  })

  it('is at best a tie when the target can only draw level', () => {
    expect(reachability(rescueTeam, totals({ Brave: gain }), 'Impish', new Set(), 8)).toBe('tie')
  })

  it('is impossible when even the best case falls short', () => {
    expect(reachability(rescueTeam, totals({ Brave: gain + 1 }), 'Impish', new Set(), 8)).toBe('impossible')
  })
})

/** A small random number generator (mulberry32) that takes a seed, so the simulation gives the same results every run. */
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Shuffles `items` in place (using the Fisher-Yates shuffle). */
function shuffle<T>(items: T[], random: () => number): T[] {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    const swap = items[i]
    items[i] = items[j]
    items[j] = swap
  }
  return items
}

/**
 * Plays through a random quiz, with 8 random categories and a random question from each.
 * `choose` decides which answer to pick for each question.
 * Returns true if the target nature wins outright.
 */
function playQuiz(
  game: Game,
  target: Nature,
  gender: Gender,
  random: () => number,
  choose: (t: Totals, q: Question) => number,
): boolean {
  const returningPlayer = game.returningPlayer ? recommendReturningPlayer(game, target, gender) : null
  const categories = shuffle([...new Set(game.questions.map((q) => q.category))], random).slice(0, 8)
  let t = natureTotals([], ...genderQuestionPoints(game, gender, returningPlayer))
  for (const category of categories) {
    const options = game.questions.filter((q) => q.category === category)
    let q: Question | undefined = options[Math.floor(random() * options.length)]
    while (q) {
      const answer: Answer = q.answers[choose(t, q)]
      t = natureTotals([], t, answer.points)
      q = answer.followUp
    }
  }
  return outcomeFor(game, t, target).kind === 'certain'
}

// Plays 100 random quizzes for every starter in every game, and compares the solver against random answers.
describe('simulation', () => {
  it('wins far more often than random answers, and never needlessly lets a rival lead', () => {
    const random = rng(1)
    let solverWins = 0
    let randomWins = 0
    let runs = 0
    const rates: string[] = []

    for (const game of games) {
      for (const starter of game.starters) {
        for (const [gender, target] of Object.entries(starter.natures) as [Gender, Nature][]) {
          let wins = 0
          for (let i = 0; i < 100; i++) {
            runs++
            const won = playQuiz(game, target, gender, random, (t, q) => {
              const choice = recommendAnswer(game, target, t, q)
              // If any answer keeps the target level with or ahead of every other nature,
              // the recommended answer has to as well.
              const closest = q.answers.map((a) => answerKey(game, t, target, a)[0])
              if (Math.max(...closest) >= 0) expect(choice.key[0]).toBeGreaterThanOrEqual(0)
              return choice.index
            })
            if (won) wins++
            if (playQuiz(game, target, gender, random, (_, q) => Math.floor(random() * q.answers.length))) randomWins++
          }
          solverWins += wins
          rates.push(`${game.id} ${starter.species} ${gender}: ${wins}%`)
        }
      }
    }

    console.log(
      `Solver won ${((100 * solverWins) / runs).toFixed(1)}% of ${runs} quizzes; random answers won ${((100 * randomWins) / runs).toFixed(1)}%.\n` +
        rates.join('\n'),
    )
    expect(solverWins).toBeGreaterThan(randomWins * 3)
  })
})
