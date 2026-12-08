<!-- Step 2: which Pokémon does the user want to be? -->
<script lang="ts">
  import GameScreen from '../components/GameScreen.svelte'
  import IconButton from '../components/IconButton.svelte'
  import MenuBox from '../components/MenuBox.svelte'
  import Portrait from '../components/Portrait.svelte'
  import { flow } from '../flow.svelte'
</script>

{#if flow.game}
  {@const game = flow.game}
  <GameScreen>
    {#snippet menu()}
      <MenuBox>
        <ul class="grid">
          {#each game.starters as starter (starter.id)}
            <li>
              <button class="starter" onclick={() => flow.chooseTarget(starter)}>
                <Portrait src={starter.portrait} alt="" />
                <span>{starter.species}</span>
              </button>
            </li>
          {/each}
        </ul>
      </MenuBox>
    {/snippet}

    {#snippet actions()}
      <IconButton icon="back" label={`Back: ${flow.backAction}`} onclick={() => flow.back()} />
    {/snippet}

    {#snippet dialogue()}
      <!-- <p>You're playing {game.name}.</p> -->
      <p>Which Pokémon do you want to be?</p>
    {/snippet}
  </GameScreen>
{/if}

<style>
  .grid {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(calc(56 * var(--px)), 1fr));
    gap: calc(4 * var(--px));
  }

  .starter {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: calc(2 * var(--px));
    width: 100%;
    padding: calc(2 * var(--px));
    border: calc(1 * var(--px)) solid transparent;
    background: none;
    cursor: pointer;
  }

  .starter:hover,
  .starter:focus-visible {
    border-color: var(--text);
    outline: none;
  }
</style>
