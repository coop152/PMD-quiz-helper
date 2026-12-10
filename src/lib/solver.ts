import { NATURES, type Answer, type AnsweredQuestion, type Game, type Gender, type Nature, type Points, type Question, type Starter } from './data/types'

/** Natures' points, e.g. from natureTotals. */
export type Totals = Record<Nature, number>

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
export function compareKeys(a: number[], b: number[]): number {
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] !== b[i]) return a[i] - b[i]
  }
  return 0
}

function addPoints(totals: Totals, points: Points): Totals {
  const sum = { ...totals }
  for (const [nature, n] of Object.entries(points) as [Nature, number][]) sum[nature] += n
  return sum
}

/**
 * The marginKey that answering `answer` leads to. An answer with a follow-up is worth the best of the
 * follow-up's answers, since the user will be told to pick that one too.
 */
function answerKey(game: Game, totals: Totals, target: Nature, answer: Answer): number[] {
  const after = addPoints(totals, answer.points)
  if (!answer.followUp) return marginKey(game, after, target)
  return answer.followUp.answers
    .map((next) => answerKey(game, after, target, next))
    .reduce((best, key) => (compareKeys(key, best) > 0 ? key : best))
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
  let best = { index: -1, key: [] as number[] }
  question.answers.forEach((answer, index) => {
    const key = answerKey(game, totals, target, answer)
    if (best.index === -1 || compareKeys(key, best.key) > 0) best = { index, key }
  })
  return best
}

/** The most points `question` can give `target`, following follow-ups. */
function maxGain(question: Question, target: Nature): number {
  return Math.max(
    ...question.answers.map((a) => (a.points[target] ?? 0) + (a.followUp ? maxGain(a.followUp, target) : 0)),
  )
}

/**
 * The most points `target` could still gain in the `remaining` questions, from the categories not used yet:
 * the best question in each, from the best categories.
 */
export function bestPossibleGain(game: Game, usedCategories: Set<string>, remaining: number, target: Nature): number {
  const byCategory = new Map<string, number>()
  for (const question of game.questions) {
    if (usedCategories.has(question.category)) continue
    byCategory.set(question.category, Math.max(byCategory.get(question.category) ?? 0, maxGain(question, target)))
  }
  return [...byCategory.values()]
    .sort((a, b) => b - a)
    .slice(0, Math.max(0, remaining))
    .reduce((sum, n) => sum + n, 0)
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
  return best > rival ? 'possible' : best === rival ? 'tie' : 'impossible'
}

/**
 * The running total of points for every nature after the answers in `history`, plus any `extra`
 * points (e.g. from genderQuestionPoints).
 */
export function natureTotals(history: AnsweredQuestion[], ...extra: Points[]): Totals {
  const totals = Object.fromEntries(NATURES.map((nature) => [nature, 0])) as Record<Nature, number>
  for (const points of [...history.map(({ question, answerIndex }) => question.answers[answerIndex].points), ...extra]) {
    for (const [nature, n] of Object.entries(points) as [Nature, number][]) {
      totals[nature] += n
    }
  }
  return totals
}

/**
 * The points the gender question adds: the game's own (Time and Darkness), plus Sky's bonus if the
 * player said they'd played Time or Darkness.
 */
export function genderQuestionPoints(game: Game, gender: Gender, returningPlayer: boolean | null): Points[] {
  return [game.genderPoints?.[gender] ?? {}, (returningPlayer && game.returningPlayer?.points[gender]) || {}]
}

/**
 * Sky's opening question: whether to say you played Time or Darkness. Yes adds the same points to a few
 * natures, so it only helps if the target is one of them, and otherwise only helps its rivals.
 */
export function recommendReturningPlayer(game: Game, target: Starter, gender: Gender): boolean {
  const nature = target.natures[gender]
  return nature !== undefined && (game.returningPlayer?.points[gender][nature] ?? 0) > 0
}

/**
 * The natures the quiz could give for these totals: those of the game's natures with the most points.
 * The game picks one of them at random when there's a tie.
 */
export function topNatures(game: Game, totals: Record<Nature, number>): Nature[] {
  const best = Math.max(...game.natures.map((nature) => totals[nature]))
  return game.natures.filter((nature) => totals[nature] === best)
}

/** How the quiz will turn out for the user's target nature, given the final totals. */
export type Outcome =
  /** The target nature has the most points outright. */
  | { kind: 'certain' }
  /** The target nature is tied for the most points; the game picks one of `natures` at random. */
  | { kind: 'tie'; natures: Nature[] }
  /** Another nature beat it; the game picks one of `natures`. */
  | { kind: 'missed'; natures: Nature[] }

export function outcomeFor(game: Game, totals: Record<Nature, number>, target: Nature): Outcome {
  const natures = topNatures(game, totals)
  if (!natures.includes(target)) return { kind: 'missed', natures }
  return natures.length === 1 ? { kind: 'certain' } : { kind: 'tie', natures }
}

/** The starter that `nature` gives as `gender`, if any. */
export function starterFor(game: Game, nature: Nature, gender: Gender): Starter | undefined {
  return game.starters.find((starter) => starter.natures[gender] === nature)
}
