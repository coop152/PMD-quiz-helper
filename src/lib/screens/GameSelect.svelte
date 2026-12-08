<!-- Step 1: which game is the user playing? -->
<script lang="ts">
  import GameScreen from '../components/GameScreen.svelte'
  import MenuBox from '../components/MenuBox.svelte'
  import MenuOption from '../components/MenuOption.svelte'
  import { games } from '../data/games'
  import { flow } from '../flow.svelte'
</script>

<GameScreen>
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

  {#snippet dialogue()}
    <p>Welcome! This tool helps you get the Pokémon you want from the personality quiz.</p>
    <p>Which game are you playing?</p>
  {/snippet}
</GameScreen>

<style>
  .list {
    list-style: none;
  }
</style>
