<!-- The last step of the quiz, where the game asks for the user's gender. -->
<script lang="ts">
  import GameScreen from '../components/GameScreen.svelte'
  import IconButton from '../components/IconButton.svelte'
  import MenuBox from '../components/MenuBox.svelte'
  import MenuOption from '../components/MenuOption.svelte'
  import type { Gender } from '../data/types'
  import { genderAnswer, highlight, type Dialogue } from '../dialogue'
  import { flow } from '../flow.svelte'

  const genders: Gender[] = ['male', 'female']

  const dialogue: Dialogue = $derived.by(() => {
    if (!flow.game || !flow.gender) return []
    const question = flow.game.id === 'rescue-team' ? "if you're a boy or a girl" : 'for your gender'
    return [['When the game asks ', question, ', answer ', highlight(genderAnswer(flow.game.id, flow.gender)), '.']]
  })
</script>

{#if flow.game && flow.target}
  {@const game = flow.game}
  {@const target = flow.target}
  <GameScreen portrait={{ src: target.portrait, alt: target.species }} {dialogue}>
    {#snippet choices()}
      <MenuBox>
        <ul class="list">
          {#each genders as gender (gender)}
            <li>
              <!-- The other gender is greyed out, but still clickable in case the user picked it by mistake. -->
              <MenuOption
                highlighted={gender === flow.gender}
                dimmed={gender !== flow.gender}
                onclick={() => flow.answerGender(gender)}
              >
                {genderAnswer(game.id, gender)}
              </MenuOption>
            </li>
          {/each}
        </ul>
      </MenuBox>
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
</style>
