<!-- The final step of the tool, where the user is told the outcome of the quiz. -->
<script lang="ts">
  import GameScreen from '../components/GameScreen.svelte'
  import IconButton from '../components/IconButton.svelte'
  import MenuBox from '../components/MenuBox.svelte'
  import MenuOption from '../components/MenuOption.svelte'
  import { highlight, pokemon, type Dialogue, type Segment } from '../dialogue'
  import { flow } from '../flow.svelte'
  import { genderQuestionPoints, natureTotals, starterFor, topNatures } from '../solver'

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
    const { game, target, answeredGender } = flow
    if (!game || !target || !answeredGender) return []
    // Uses the gender the user actually answered with, in case they picked the other one by mistake.
    const totals = natureTotals(flow.history, ...genderQuestionPoints(game, answeredGender, flow.returningPlayer))
    const natures = topNatures(game, totals)
    const species = natures.map((n) => starterFor(game, n, answeredGender)?.species ?? `a ${n} Pokémon`)
    const gotTarget = species.includes(target.species)

    const wantedNature = target.natures[answeredGender]

    if (flow.missedTarget) {
      return [
        "Unfortunately, the game didn't give the right questions to get the Pokémon you wanted. Restart the game and try again!",
      ]
    }
    if (gotTarget && wantedNature) {
      if (natures.length === 1) {
        return [['Your nature should be ', highlight(wantedNature), ", and you'll be a ", pokemon(target.species), '!']]
      }
      return [
        ["It's a tie between ", ...list(species.map(pokemon)), ', so the game will pick one at random.'],
        ["If you didn't get ", highlight(wantedNature), ', then you got unlucky. Restart the game and try again!'],
      ]
    }

    // The user picked the other gender by mistake, and it gave them a different Pokemon.
    if (natures.length === 1) {
      return [
        ["You would've been a ", pokemon(target.species), "... If you didn't choose the wrong gender."],
        ["Unfortunately, there's no back button. Restart the game and try again!"]
      ]
    }
    // The user picked the wrong gender, AND it was a tie.
    return [
      ["It's a tie between ", ...list(species.map(pokemon)), ', so the game will pick one at random.'],
      ["Unfortunately, none of them are the Pokémon you wanted. Restart the game and try again!"],
    ]
  })
</script>

{#if flow.target}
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
