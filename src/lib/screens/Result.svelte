<!-- Step 4 of the tool, where the user is reminded of the right gender to choose and told the outcome of the quiz. -->
<script lang="ts">
  import GameScreen from '../components/GameScreen.svelte'
  import IconButton from '../components/IconButton.svelte'
  import MenuBox from '../components/MenuBox.svelte'
  import MenuOption from '../components/MenuOption.svelte'
  import { genderAnswer, highlight, pokemon, type Dialogue, type Paragraph, type Segment } from '../dialogue'
  import { flow } from '../flow.svelte'
  import { outcomeFor, starterFor } from '../solver'

  /** "A", "A and B", "A, B and C". */
  function list(items: Segment[]): Segment[] {
    const result: Segment[] = []
    for (let i = 0; i < items.length; i++) {
      if (i === items.length - 1 && i > 0) result.push(' and ')
      else if (i > 0) result.push(', ')
      result.push(items[i])
    }
    return result
  }

  const dialogue: Dialogue = $derived.by(() => {
    const { game, target, gender, targetNature } = flow
    if (!game || !target || !gender || !targetNature) return []
    const answer = highlight(genderAnswer(game.id, gender))
    const outcome = outcomeFor(game, flow.totals, targetNature)
    switch (outcome.kind) {
      case 'certain': {
        const question = game.id === 'rescue-team' ? "if you're a boy or a girl" : 'for your gender'
        const intro: Paragraph = ['When the game asks ', question, ', answer ', answer, '.']
        return [intro, ['Your nature should be ', highlight(targetNature), ", and you'll be a ", pokemon(target.species), '!']]
      }
      case 'tie': {
        const species = outcome.natures.map((n) => starterFor(game, n, gender)?.species ?? `a ${n} Pokémon`)
        return [
          ['The best you could get from these questions was a tie between ', ...list(species.map(pokemon)), '.'],
          ['Answer ', answer, " at the end: If you don't get ", pokemon(target.species), ', restart the game and try again!'],
        ]
      }
      case 'missed':
        return [
          "Unfortunately, the game didn't give the right questions to get the starter you wanted. Restart the game and try again!",
        ]
    }
  })
</script>

{#if flow.target && flow.gender}
  {@const target = flow.target}
  <GameScreen portrait={{ src: target.portrait, alt: target.species }} {dialogue}>
    {#snippet choices()}
      <MenuBox>
        <MenuOption onclick={() => flow.restart()}>Start over</MenuOption>
      </MenuBox>
    {/snippet}

    {#snippet actions()}
      <IconButton icon="back" label={`Back: ${flow.backAction}`} onclick={() => flow.back()} />
    {/snippet}
  </GameScreen>
{/if}
