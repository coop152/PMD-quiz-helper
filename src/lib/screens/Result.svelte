<!-- Step 4: the gender question the game asks last, and what the user should end up with. -->
<script lang="ts">
  import GameScreen from '../components/GameScreen.svelte'
  import IconButton from '../components/IconButton.svelte'
  import MenuBox from '../components/MenuBox.svelte'
  import MenuOption from '../components/MenuOption.svelte'
  import { highlight, pokemon } from '../dialogue'
  import { flow } from '../flow.svelte'

  // TODO: work out from flow.history whether the target nature is guaranteed
  // to win, and if not, what the user should do (e.g. restart the quiz).
</script>

{#if flow.target && flow.gender}
  {@const target = flow.target}
  {@const gender = flow.gender === 'female' ? 'Girl' : 'Boy'}
  <GameScreen
    portrait={{ src: target.portrait, alt: target.species }}
    dialogue={[
      ["When the game asks if you're a boy or a girl, answer ", highlight(gender), '.'],
      [`Your nature should be ${target.natures[flow.gender] ?? '???'}, so you'll become `, pokemon(target.species), '!'],
    ]}
  >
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

<style>
</style>
