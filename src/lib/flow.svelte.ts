import { getGame } from './data/games'
import type { AnsweredQuestion, Game, GameId, Gender, Question, Starter } from './data/types'

/**
 * The steps the user goes through, in order:
 *
 *   start   → welcome; start the helper, or view the licenses
 *   game    → pick which PMD game they're playing
 *   pokemon → pick the Pokémon they want to end up as, then the gender
 *             they'll answer at the end, since the nature depends on it
 *   quiz    → in Explorers of Sky, first the opening question (see
 *             Game.returningPlayer); then for each question the game asks: find it in the list,
 *             get told which answer to pick, repeat
 *   result  → after the last question the game asks the player's gender:
 *             show what to answer and the expected outcome
 *
 * plus `licenses`, reached from the start screen.
 */
export type Step = 'start' | 'licenses' | 'game' | 'pokemon' | 'quiz' | 'result'

/** How many questions the game asks before the gender question. */
export const QUIZ_LENGTH = 8

class Flow {
  step = $state<Step>('start')
  gameId = $state<GameId | null>(null)
  target = $state<Starter | null>(null)
  gender = $state<Gender | null>(null)
  /** The answer to Sky's opening question (did you play Time or Darkness?), or null if not answered yet. */
  returningPlayer = $state<boolean | null>(null)
  /** Questions already answered in this run, oldest first. */
  history = $state<AnsweredQuestion[]>([])
  /** The question currently on the user's screen, if they've found it. */
  current = $state<Question | null>(null)

  game: Game | null = $derived(this.gameId ? getGame(this.gameId) : null)

  start() {
    this.step = 'game'
  }

  showLicenses() {
    this.step = 'licenses'
  }

  chooseGame(id: GameId) {
    this.gameId = id
    this.target = null
    this.step = 'pokemon'
  }

  chooseTarget(starter: Starter, gender: Gender) {
    this.target = starter
    this.gender = gender
    this.returningPlayer = null
    this.history = []
    this.current = null
    this.step = 'quiz'
  }

  /** Whether the user still has to answer Sky's opening question. */
  needsReturningPlayer: boolean = $derived(!!this.game?.returningPlayer && this.returningPlayer === null)

  answerReturningPlayer(answer: boolean) {
    this.returningPlayer = answer
  }

  openQuestion(question: Question) {
    this.current = question
  }

  submitAnswer(answerIndex: number) {
    if (!this.current) return
    this.history.push({ question: this.current, answerIndex })
    this.current = null
    if (this.history.length >= QUIZ_LENGTH) this.step = 'result'
  }

  /** What the back button does on the current screen, or null if there's no back button. */
  backAction: string | null = $derived.by(() => {
    switch (this.step) {
      case 'start':
        return null
      case 'licenses':
      case 'game':
        return 'Back to the start'
      case 'pokemon':
        return 'Change game'
      case 'quiz':
        if (this.current) return 'Wrong question'
        if (this.history.length > 0 || this.returningPlayer !== null) return 'Undo last answer'
        return 'Pick a different Pokémon'
      case 'result':
        return 'Undo last answer'
    }
  })

  /** The one back button: steps back through whatever the user did last. */
  back() {
    switch (this.step) {
      case 'licenses':
      case 'game':
        this.step = 'start'
        break
      case 'pokemon':
        this.step = 'game'
        break
      case 'quiz':
        if (this.current) this.current = null
        else if (this.history.length > 0) this.history.pop()
        else if (this.returningPlayer !== null) this.returningPlayer = null
        else this.step = 'pokemon'
        break
      case 'result':
        this.history.pop()
        this.step = 'quiz'
        break
    }
  }

  restart() {
    this.step = 'game'
    this.gameId = null
    this.target = null
    this.gender = null
    this.returningPlayer = null
    this.history = []
    this.current = null
  }
}

export const flow = new Flow()
