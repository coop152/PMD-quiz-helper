<!-- Step 4: the gender question the game asks last, and what the user should end up with. -->
<script lang="ts">
  import GameScreen from '../components/GameScreen.svelte'
  import IconButton from '../components/IconButton.svelte'
  import MenuBox from '../components/MenuBox.svelte'
  import MenuOption from '../components/MenuOption.svelte'
  import { flow } from '../flow.svelte'

  // TODO: work out from flow.history whether the target nature is guaranteed
  // to win, and if not, what the user should do (e.g. restart the quiz).
</script>

{#if flow.target}
  {@const target = flow.target}
  <GameScreen portrait={{ src: target.portrait, alt: target.species }}>
    {#snippet choices()}
      <MenuBox>
        <MenuOption onclick={() => flow.restart()}>Start over</MenuOption>
      </MenuBox>
    {/snippet}

    {#snippet actions()}
      <IconButton icon="back" label={`Back: ${flow.backAction}`} onclick={() => flow.back()} />
    {/snippet}

    {#snippet dialogue()}
      <p>
        When the game asks if you're a boy or a girl, answer
        <span class="highlight">{target.gender === 'female' ? 'Girl' : target.gender === 'male' ? 'Boy' : '???'}</span>.
      </p>
      <p>Your nature should be {target.nature ?? '???'}, so you'll become {target.species}!</p>
    {/snippet}
  </GameScreen>
{/if}

<style>
  .highlight {
    color: var(--text-highlight);
  }
</style>
