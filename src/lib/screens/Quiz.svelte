<!--
  Step 3: the quiz loop. The user finds the question the game is showing and
  is told which answer to pick, until all of the game's questions are answered.
-->
<script lang="ts">
  import GameScreen from '../components/GameScreen.svelte'
  import IconButton from '../components/IconButton.svelte'
  import MenuBox from '../components/MenuBox.svelte'
  import MenuOption from '../components/MenuOption.svelte'
  import { dim, highlight, pokemon, type Dialogue } from '../dialogue'
  import type { Answer } from '../data/types'
  import { flow } from '../flow.svelte'
  import { reachability, recommendAnswer, recommendReturningPlayer } from '../solver'

  let search = $state('')

  const remaining = $derived(
    (flow.game?.questions ?? []).filter(
      (q) =>
        !flow.usedCategories.has(q.category) &&
        q.text.toLowerCase().includes(search.trim().toLowerCase()),
    ),
  )

  const recommended = $derived(
    flow.game && flow.targetNature && flow.current
      ? recommendAnswer(flow.game, flow.targetNature, flow.totals, flow.current).index
      : null,
  )

  /** Whether the target can still be reached with the questions left, checked between questions. */
  const reach = $derived(
    flow.game && flow.targetNature && !flow.current
      ? reachability(flow.game, flow.totals, flow.targetNature, flow.usedCategories, flow.questionsLeft)
      : 'possible',
  )

  /** Sky's opening question: the answer to give, if it's being asked. */
  const returningPlayer = $derived(
    flow.needsReturningPlayer && flow.game && flow.target && flow.gender
      ? recommendReturningPlayer(flow.game, flow.target, flow.gender)
      : null,
  )

  function pointsLine(answer: Answer) {
    return answer.followUp ? 'Points: none (leads to another question)' : `Points: ${formatPoints(answer.points)}`
  }

  /** E.g. "Timid +2, Quirky +1". */
  function formatPoints(points: Answer['points']) {
    const parts = Object.entries(points).map(([nature, n]) => `${nature} ${n > 0 ? '+' : ''}${n}`)
    return parts.length > 0 ? parts.join(', ') : 'none'
  }

  const dialogue: Dialogue = $derived(
    returningPlayer !== null && flow.game?.returningPlayer && flow.gender
      ? [
          ['The game first asks if you played Explorers of Time or Darkness. Answer "', highlight(returningPlayer ? 'Yes' : 'No'), '".'],
          [dim(`Yes adds ${formatPoints(flow.game.returningPlayer.points[flow.gender])} at the end.`)],
        ]
      : flow.current
      ? [
        ...(recommended !== null ? [['The best answer is "', highlight(flow.current.answers[recommended].text), '"']] : []),
          ...(recommended !== null ? [[dim(pointsLine(flow.current.answers[recommended]))]] : []),
        ]
      : reach === 'impossible' && flow.target
        ? [
            [
              'The questions so far make ',
              pokemon(flow.target.species),
              " impossible to get. Restart the game and try again!",
            ],
          ]
        : ['What question did the quiz give you?'],
  )
</script>

{#if flow.game && flow.target}
  {@const target = flow.target}
  <GameScreen portrait={{ src: target.portrait, alt: target.species }} {dialogue}>
    {#snippet choices()}
      {#if returningPlayer !== null}
        <!-- Sky's opening question. -->
        <MenuBox>
          <ul class="list">
            {#each [true, false] as answer (answer)}
              <li>
                <MenuOption
                  highlighted={answer === returningPlayer}
                  dimmed={answer !== returningPlayer}
                  onclick={() => flow.answerReturningPlayer(answer)}
                >
                  {answer ? 'Yes' : 'No'}
                </MenuOption>
              </li>
            {/each}
          </ul>
        </MenuBox>
      {:else if flow.current}
        <!-- Answering: the game's answers, with the recommended one marked. -->
        <MenuBox>
          <ul class="list">
            {#each flow.current.answers as answer, i (i)}
              <li>
                <!-- The other answers are greyed out, but still clickable in case the user picked one by mistake. -->
                <MenuOption
                  highlighted={i === recommended}
                  dimmed={recommended !== null && i !== recommended}
                  onclick={() => flow.submitAnswer(i)}
                >
                  {answer.text}
                </MenuOption>
              </li>
            {/each}
          </ul>
        </MenuBox>
      {:else if reach === 'impossible'}
        <!-- The target is out of reach: no point carrying on. The back button can still undo. -->
        <MenuBox>
          <MenuOption onclick={() => flow.restart()}>Start over</MenuOption>
        </MenuBox>
      {:else}
        <!-- Searching: find the question the game is currently showing. -->
        <MenuBox scroll>
          {#snippet header()}
            <input class="search" type="search" placeholder="Type to search..." bind:value={search} />
          {/snippet}
          <ul class="list">
            {#each remaining as question (question.id)}
              <li>
                <MenuOption
                  onclick={() => {
                    search = ''
                    flow.openQuestion(question)
                  }}
                >
                  {question.text}
                </MenuOption>
              </li>
            {:else}
              <li class="dim">No matching questions.</li>
            {/each}
          </ul>
        </MenuBox>
      {/if}
    {/snippet}

    {#snippet actions()}
      <IconButton icon="back" label={`Back: ${flow.backAction}`} onclick={() => flow.back()} />
    {/snippet}

  </GameScreen>
{/if}

<style>
  .list {
    list-style: none;
  }

  .dim {
    color: var(--text-dim);
  }


  .search {
    display: block;
    /* Indented past the cursor, so the box lines up with the options' text. */
    margin: 0 0 calc(4 * var(--px)) calc(10 * var(--px));
    width: calc(100% - 10 * var(--px));
    padding: 0 calc(3 * var(--px));
    border: calc(1 * var(--px)) solid var(--text-dim);
    background: rgba(0, 0, 0, 0.3);
    outline: none;
  }

  .search::placeholder {
    color: var(--text-dim);
    opacity: 1;
  }

  .search:focus {
    border-color: var(--text);
  }
</style>
