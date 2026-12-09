<!-- The first screen: start the helper, or view the licenses. -->
<script lang="ts">
  import GameScreen from '../components/GameScreen.svelte'
  import MenuBox from '../components/MenuBox.svelte'
  import MenuOption from '../components/MenuOption.svelte'
  import { flow } from '../flow.svelte'
</script>

<GameScreen dialogue={['Welcome! This tool helps you get the Pokémon you want from the personality quiz.']}>
  {#snippet choices()}
    <MenuBox>
      <ul class="list">
        <li><MenuOption onclick={() => flow.start()}>Start</MenuOption></li>
        <li><MenuOption onclick={() => flow.showLicenses()}>Licenses</MenuOption></li>
      </ul>
    </MenuBox>
  {/snippet}
</GameScreen>

<style>
  .list {
    list-style: none;
  }
</style>
