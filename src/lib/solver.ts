import {
  NATURES,
  type Answer,
  type AnsweredQuestion,
  type Game,
  type Gender,
  type Nature,
  type Points,
  type Question,
  type Starter,
} from './data/types'

/** The points for every nature (unlike `Points`, which is partial and can leave some out). */
export type Totals = Record<Nature, number>

/** Adds `points` onto `totals`, returning a new copy. */
function addPoints(totals: Totals, points: Points): Totals {
  const sum = { ...totals }
  for (const [nature, n] of Object.entries(points) as [Nature, number][]) {
    sum[nature] += n
  }
  return sum
}

/**
 * Adds up the points for every nature from the answers in `history`,
 * plus any `extra` points (e.g. from `genderQuestionPoints`).
 */
export function natureTotals(history: AnsweredQuestion[], ...extra: Points[]): Totals {
  let totals = Object.fromEntries(NATURES.map((nature) => [nature, 0])) as Totals
  for (const { question, answerIndex } of history) {
    totals = addPoints(totals, question.answers[answerIndex].points)
  }
  for (const points of extra) {
    totals = addPoints(totals, points)
  }
  return totals
}

/**
 * The points that get added for picking a gender at the end of the quiz.
 * Time and Darkness always give some, and Sky gives bonus points if the player
 * said they played Time or Darkness (see `Game.returningPlayer`).
 */
export function genderQuestionPoints(game: Game, gender: Gender, returningPlayer: boolean | null): Points[] {
  const points: Points[] = []
  if (game.genderPoints) points.push(game.genderPoints[gender])
  if (returningPlayer && game.returningPlayer) points.push(game.returningPlayer[gender])
  return points
}

/**
 * Scores how good a set of point totals (`totals`) is for getting `target`.
 * Gives a list of how many points the target is ahead of each other nature (negative if it's behind),
 * sorted so the closest rival comes first.
 */
export function marginKey(game: Game, totals: Totals, target: Nature): number[] {
  return game.natures
    .filter((nature) => nature !== target)
    .map((nature) => totals[target] - totals[nature])
    .sort((a, b) => a - b)
}

/** Compares two `marginKey`s. Returns a positive number if `a` is better (meaning its closest rivals are further behind). */
function compareKeys(a: number[], b: number[]): number {
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] !== b[i]) return a[i] - b[i]
  }
  return 0
}

/**
 * Given an `answer`, returns the `marginKey` you'd end up with after picking it.
 * If the answer leads to a follow-up question, it's scored using the best answer to the follow-up,
 * since the user will be told to pick that one too.
 */
export function answerKey(game: Game, totals: Totals, target: Nature, answer: Answer): number[] {
  const after = addPoints(totals, answer.points)
  if (!answer.followUp) return marginKey(game, after, target)
  return recommendAnswer(game, target, after, answer.followUp).key
}

/**
 * Picks the best answer to `question` for getting `target`.
 * The best answer is the one that puts the target furthest ahead of its closest rival
 * (then the next closest, and so on), as if the quiz ended right after this question.
 * If two answers are exactly as good, the one listed first wins.
 *
 * `totals` should include the gender points (see `genderQuestionPoints`), since those are certain from the start.
 * The questions still to come are random, so they aren't considered.
 */
export function recommendAnswer(
  game: Game,
  target: Nature,
  totals: Totals,
  question: Question,
): { index: number; key: number[] } {
  let best = { index: 0, key: answerKey(game, totals, target, question.answers[0]) }
  for (let index = 1; index < question.answers.length; index++) {
    const key = answerKey(game, totals, target, question.answers[index])
    if (compareKeys(key, best.key) > 0) best = { index, key }
  }
  return best
}

/**
 * The best answer to Sky's opening question (if you played Time or Darkness). True means "Yes".
 * Answering "Yes" gives bonus points to a few natures, so it's only worth it if the target is one of them.
 */
export function recommendReturningPlayer(game: Game, target: Nature, gender: Gender): boolean {
  const bonus = game.returningPlayer?.[gender][target] ?? 0
  return bonus > 0
}

/** The most points `question` can give `target`, including points from any follow-up question. */
function maxGain(question: Question, target: Nature): number {
  let best = 0
  for (const answer of question.answers) {
    let gain = answer.points[target] ?? 0
    if (answer.followUp) gain += maxGain(answer.followUp, target)
    best = Math.max(best, gain)
  }
  return best
}

/**
 * The most points `target` could gain from the remaining questions, if the user gets lucky.
 * Finds the best question in each unused category, then adds up the best categories.
 */
export function bestPossibleGain(game: Game, usedCategories: Set<string>, remaining: number, target: Nature): number {
  const byCategory = new Map<string, number>()
  for (const question of game.questions) {
    if (usedCategories.has(question.category)) continue
    const best = byCategory.get(question.category) ?? 0
    byCategory.set(question.category, Math.max(best, maxGain(question, target)))
  }
  const gains = [...byCategory.values()].sort((a, b) => b - a)
  let sum = 0
  for (const gain of gains.slice(0, remaining)) sum += gain
  return sum
}

/**
 * Checks if `target` can still be achieved with the questions that are left.
 * Assumes the best case for the target (see `bestPossibleGain`). Other natures' points never go down,
 * so if the target can't catch up to the leader even then, it's impossible.
 * Returns 'tie' if the best the target can do is draw level with the leader.
 */
export function reachability(
  game: Game,
  totals: Totals,
  target: Nature,
  usedCategories: Set<string>,
  remaining: number,
): 'possible' | 'tie' | 'impossible' {
  const best = totals[target] + bestPossibleGain(game, usedCategories, remaining, target)
  const rival = Math.max(...game.natures.filter((n) => n !== target).map((n) => totals[n]))
  if (best > rival) return 'possible'
  if (best === rival) return 'tie'
  return 'impossible'
}

/**
 * The nature (or natures, if there's a tie) with the most points.
 * If there's a tie at the end of the quiz, the game picks one of them at random.
 */
export function topNatures(game: Game, totals: Totals): Nature[] {
  const best = Math.max(...game.natures.map((nature) => totals[nature]))
  return game.natures.filter((nature) => totals[nature] === best)
}

/** How the quiz turns out for the user's target nature. */
export type Outcome =
  /** The target nature has the most points outright. The user gets the desired Pokemon. */
  | { kind: 'certain' }
  /** The target nature is tied for the most points, so the game picks one of the natures from `natures` at random. */
  | { kind: 'tie'; natures: Nature[] }
  /** Another nature has more points. The user has to try again.*/
  | { kind: 'missed' }

/** Given the final totals, returns how the quiz turns out for `target`. */
export function outcomeFor(game: Game, totals: Totals, target: Nature): Outcome {
  const natures = topNatures(game, totals)
  if (!natures.includes(target)) return { kind: 'missed' }
  if (natures.length === 1) return { kind: 'certain' }
  return { kind: 'tie', natures }
}

/** The starter you get with the given `nature` and `gender`, if there is one. */
export function starterFor(game: Game, nature: Nature, gender: Gender): Starter | undefined {
  return game.starters.find((starter) => starter.natures[gender] === nature)
}
