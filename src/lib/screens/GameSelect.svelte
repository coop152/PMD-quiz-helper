<!-- Step 1 of the tool, where the user selects the game they're playing. -->
<script lang="ts">
  import GameScreen from '../components/GameScreen.svelte'
  import IconButton from '../components/IconButton.svelte'
  import MenuBox from '../components/MenuBox.svelte'
  import MenuOption from '../components/MenuOption.svelte'
  import { games } from '../data/games'
  import { flow } from '../flow.svelte'
</script>

<GameScreen dialogue={['Which game are you playing?']}>
  {#snippet choices()}
    <MenuBox>
      <ul class="list">
        {#each games as game (game.id)}
          <li>
            <MenuOption onclick={() => flow.chooseGame(game.id)}>
              {game.name}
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

<style>
  .list {
    list-style: none;
  }
</style>
