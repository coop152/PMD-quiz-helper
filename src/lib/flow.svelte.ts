import { getGame } from './data/games'
import type { AnsweredQuestion, Game, GameId, Gender, Nature, Question, Starter } from './data/types'
import { genderQuestionPoints, natureTotals, outcomeFor, type Totals } from './solver'

/**
 * The steps that the app goes through.
 *
 * start:     The initial start screen, `Start.svelte`
 * licenses:  The licenses screen, `Licenses.svelte`
 * game:      The game selection screen, `GameSelect.svelte`
 * pokemon:   The Pokemon selection screen, `PokemonSelect.svelte`
 * quiz:      The quiz screen, where the player gives questions and gets the optimal answers, `Quiz.svelte`
 * gender:    The quiz's final question, where the game asks for your gender, `GenderQuestion.svelte`
 * result:    The final result screen, `Result.svelte`
 */
export type Step = 'start' | 'licenses' | 'game' | 'pokemon' | 'quiz' | 'gender' | 'result'

/** How many questions the game asks (not counting follow-ups). */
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
  /** The question the user has chosen, if they've chosen one yet. */
  current = $state<Question | null>(null)
  /**
   * The gender the user answered with at the end of the quiz, or null if they haven't answered yet.
   * Usually the same as `gender`, unless they picked the wrong one by mistake.
   */
  answeredGender = $state<Gender | null>(null)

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
    this.resetQuiz()
    this.step = 'quiz'
  }

  private resetQuiz() {
    this.returningPlayer = null
    this.history = []
    this.current = null
    this.answeredGender = null
  }

  /** True if the user needs to answer the Sky opening question before continuing. */
  needsReturningPlayer: boolean = $derived(this.game?.returningPlayer !== undefined && this.returningPlayer === null)

  answerReturningPlayer(answer: boolean) {
    this.returningPlayer = answer
  }

  openQuestion(question: Question) {
    this.current = question
  }

  /** The categories that have had a question taken from them; the game only asks one question from each. */
  usedCategories: Set<string> = $derived(new Set(this.history.map((h) => h.question.category)))

  /** How many questions are left (not counting follow-ups). */
  questionsLeft: number = $derived(QUIZ_LENGTH - this.usedCategories.size)

  /** The nature the user is aiming for. */
  targetNature: Nature | null = $derived.by(() => {
    if (!this.target || !this.gender) return null
    return this.target.natures[this.gender] ?? null
  })

  /**
   * The points accrued so far, plus the points from the user's chosen gender
   * (which is technically not added until the end, but is certain from the start).
   */
  totals: Totals = $derived.by(() => {
    if (!this.game || !this.gender) return natureTotals(this.history)
    return natureTotals(this.history, ...genderQuestionPoints(this.game, this.gender, this.returningPlayer))
  })

  /**
   * True if the quiz is over and the target nature didn't win (or tie).
   * Used to skip the gender question, since the answer to it doesn't matter if you get the wrong nature.
   */
  missedTarget: boolean = $derived.by(() => {
    if (!this.game || !this.targetNature || this.questionsLeft > 0 || this.current) return false
    return outcomeFor(this.game, this.totals, this.targetNature).kind === 'missed'
  })

  /** The follow-up question to the last question, if there is one. */
  private get pendingFollowUp(): Question | undefined {
    const last = this.history.at(-1)
    return last?.question.answers[last.answerIndex].followUp
  }

  /** True if the current question is a follow-up question. */
  private get onFollowUp(): boolean {
    return this.current !== null && this.current.id === this.pendingFollowUp?.id
  }

  submitAnswer(answerIndex: number) {
    if (!this.current) return
    this.history.push({ question: this.current, answerIndex })
    // A follow-up is asked immediately, as part of the same question.
    this.current = this.pendingFollowUp ?? null
    if (this.current || this.questionsLeft > 0) return
    if (this.missedTarget) {
      // Skip straight to the result, which tells the user to try again.
      this.answeredGender = this.gender
      this.step = 'result'
    } else {
      this.step = 'gender'
    }
  }

  answerGender(gender: Gender) {
    this.answeredGender = gender
    this.step = 'result'
  }

  /** Undo the last answer. If it was for a follow-up question, it's asked again. */
  private undoAnswer() {
    const undone = this.history.pop()
    if (undone && undone.question.id === this.pendingFollowUp?.id) this.current = undone.question
  }

  /** What the back button does on the current screen, or null if there's should be no back button. */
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
        if (this.onFollowUp) return 'Undo last answer'
        if (this.current) return 'Wrong question'
        if (this.history.length > 0 || this.returningPlayer !== null) return 'Undo last answer'
        return 'Pick a different Pokémon'
      case 'gender':
      case 'result':
        return 'Undo last answer'
    }
  })

  /** Function for the back button. Undoes whatever the user did last (which is different depending on the current step). */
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
        if (this.onFollowUp) {
          // Undo the answer that led to this follow-up, and ask that question again.
          this.current = this.history.pop()!.question
        } else if (this.current) {
          this.current = null
        } else if (this.history.length > 0) {
          this.undoAnswer()
        } else if (this.returningPlayer !== null) {
          this.returningPlayer = null
        } else {
          this.step = 'pokemon'
        }
        break
      case 'gender':
        this.undoAnswer()
        this.step = 'quiz'
        break
      case 'result':
        this.answeredGender = null
        if (this.missedTarget) {
          // The gender question was skipped, so go back to the last quiz question.
          this.undoAnswer()
          this.step = 'quiz'
        } else {
          this.step = 'gender'
        }
        break
    }
  }

  restart() {
    this.step = 'start'
    this.gameId = null
    this.target = null
    this.gender = null
    this.resetQuiz()
  }
}

export const flow = new Flow()
