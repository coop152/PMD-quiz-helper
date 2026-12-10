<!-- Step 4: the gender question the game asks last, and what the user should end up with. -->
<script lang="ts">
  import GameScreen from '../components/GameScreen.svelte'
  import IconButton from '../components/IconButton.svelte'
  import MenuBox from '../components/MenuBox.svelte'
  import MenuOption from '../components/MenuOption.svelte'
  import { highlight, pokemon, type Dialogue, type Segment } from '../dialogue'
  import { flow } from '../flow.svelte'
  import { natureTotals, outcomeFor, genderQuestionPoints, starterFor } from '../solver'

  /** "A", "A and B", "A, B and C". */
  function list(items: Segment[]): Segment[] {
    return items.flatMap((item, i) => [...(i === 0 ? [] : [i === items.length - 1 ? ' and ' : ', ']), item])
  }

  const dialogue: Dialogue = $derived.by(() => {
    const { game, target, gender } = flow
    if (!game || !target || !gender) return []
    const nature = target.natures[gender]!
    const answer: Dialogue[number] = [
      "When the game asks if you're a boy or a girl, answer ",
      highlight(gender === 'female' ? 'Girl' : 'Boy'),
      '.',
    ]
    const totals = natureTotals(flow.history, ...genderQuestionPoints(game, gender, flow.returningPlayer))
    const outcome = outcomeFor(game, totals, nature)
    switch (outcome.kind) {
      case 'certain':
        return [answer, [`Your nature should be ${nature}, so you'll become `, pokemon(target.species), '!']]
      case 'tie': {
        const species = outcome.natures.map((n) => starterFor(game, n, gender)?.species ?? `a ${n} Pokémon`)
        return [
          ['The best you could get from these questions was a tie between ', ...list(species.map(pokemon)), '.'],
          [
            'Answer ',
            highlight(gender === 'female' ? 'Girl' : 'Boy'),
            " at the end. If you don't get ",
            pokemon(target.species),
            ', restart the game and try again!',
          ],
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
