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

/** Every nature's points, e.g. from natureTotals. */
export type Totals = Record<Nature, number>

function addPoints(totals: Totals, points: Points): Totals {
  const sum = { ...totals }
  for (const [nature, n] of Object.entries(points) as [Nature, number][]) {
    sum[nature] += n
  }
  return sum
}

/**
 * The running total of points for every nature after the answers in `history`, plus any `extra`
 * points (e.g. from genderQuestionPoints).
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
 * The points the gender question adds: the game's own (Time and Darkness), plus Sky's bonus if the
 * player said they'd played Time or Darkness.
 */
export function genderQuestionPoints(game: Game, gender: Gender, returningPlayer: boolean | null): Points[] {
  const points: Points[] = []
  if (game.genderPoints) points.push(game.genderPoints[gender])
  if (returningPlayer && game.returningPlayer) points.push(game.returningPlayer[gender])
  return points
}

/**
 * How good `totals` are for `target`: its margin over every rival (its points minus theirs), smallest
 * first. Positive means ahead of that rival, 0 tied, negative behind.
 */
export function marginKey(game: Game, totals: Totals, target: Nature): number[] {
  return game.natures
    .filter((nature) => nature !== target)
    .map((nature) => totals[target] - totals[nature])
    .sort((a, b) => a - b)
}

/** Compares two marginKeys: positive if `a` is better, i.e. its closest rivals are further behind. */
function compareKeys(a: number[], b: number[]): number {
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] !== b[i]) return a[i] - b[i]
  }
  return 0
}

/**
 * The marginKey that answering `answer` leads to. An answer with a follow-up is worth the best of the
 * follow-up's answers, since the user will be told to pick that one too.
 */
export function answerKey(game: Game, totals: Totals, target: Nature, answer: Answer): number[] {
  const after = addPoints(totals, answer.points)
  if (!answer.followUp) return marginKey(game, after, target)
  return recommendAnswer(game, target, after, answer.followUp).key
}

/**
 * Picks the answer to `question` that leaves `target` best placed, as if the quiz ended straight after it:
 * the one whose closest rival is furthest behind, then the next closest, and so on. Exact ties go to the
 * answer listed first.
 *
 * `totals` are the points so far plus the gender question's (see genderQuestionPoints), which are certain.
 * The questions still to come are random, so they're not considered.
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
 * Sky's opening question: whether to say you played Time or Darkness. Yes adds points to a few natures,
 * so it only helps if the target is one of them; otherwise it only helps the target's rivals.
 */
export function recommendReturningPlayer(game: Game, target: Nature, gender: Gender): boolean {
  const bonus = game.returningPlayer?.[gender][target] ?? 0
  return bonus > 0
}

/** The most points `question` can give `target`, following follow-ups. */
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
 * The most points `target` could still gain in the `remaining` questions, from the categories not used yet:
 * the best question in each, from the best categories.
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
 * Whether `target` can still win, given the totals so far (with the gender question's points) and the
 * questions still to come. Rivals' points never go down, so if even the best case can't catch the leader,
 * the target is out of reach.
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
 * The natures the quiz could give for these totals: those of the game's natures with the most points.
 * The game picks one of them at random when there's a tie.
 */
export function topNatures(game: Game, totals: Totals): Nature[] {
  const best = Math.max(...game.natures.map((nature) => totals[nature]))
  return game.natures.filter((nature) => totals[nature] === best)
}

/** How the quiz will turn out for the user's target nature, given the final totals. */
export type Outcome =
  /** The target nature has the most points outright. */
  | { kind: 'certain' }
  /** The target nature is tied for the most points; the game picks one of `natures` at random. */
  | { kind: 'tie'; natures: Nature[] }
  /** Another nature has more points. */
  | { kind: 'missed' }

export function outcomeFor(game: Game, totals: Totals, target: Nature): Outcome {
  const natures = topNatures(game, totals)
  if (!natures.includes(target)) return { kind: 'missed' }
  if (natures.length === 1) return { kind: 'certain' }
  return { kind: 'tie', natures }
}

/** The starter that `nature` gives as `gender`, if any. */
export function starterFor(game: Game, nature: Nature, gender: Gender): Starter | undefined {
  return game.starters.find((starter) => starter.natures[gender] === nature)
}
