import { NATURES, type AnsweredQuestion, type Game, type Gender, type Nature, type Points, type Question, type Starter } from './data/types'

/**
 * Picks the answer to `question` that gives the best chance of the quiz
 * ending on `target`.
 *
 * TODO: not implemented yet. For now it always recommends the first answer.
 */
export function recommendAnswer(
  _game: Game,
  _target: Starter,
  _gender: Gender,
  _history: AnsweredQuestion[],
  _question: Question,
): number {
  return 0
}

/**
 * The running total of points for every nature after the answers in `history`, plus any `extra`
 * points (e.g. from genderQuestionPoints).
 */
export function natureTotals(history: AnsweredQuestion[], ...extra: Points[]): Record<Nature, number> {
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
