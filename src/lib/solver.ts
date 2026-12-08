import type { AnsweredQuestion, Game, Question, Starter } from './data/types'

/**
 * Picks the answer to `question` that gives the best chance of the quiz
 * ending on `target`.
 *
 * TODO: not implemented yet. For now it always recommends the first answer.
 */
export function recommendAnswer(
  _game: Game,
  _target: Starter,
  _history: AnsweredQuestion[],
  _question: Question,
): number {
  return 0
}
