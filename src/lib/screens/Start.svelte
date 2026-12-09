<!-- The first screen: start the helper, or view the licenses. -->
<script lang="ts">
  import GameScreen from '../components/GameScreen.svelte'
  import MenuBox from '../components/MenuBox.svelte'
  import MenuOption from '../components/MenuOption.svelte'
  import { flow } from '../flow.svelte'
</script>

<GameScreen dialogue={['Welcome! This tool helps you get the Pokémon you want from the personality quiz.']}>
  <!-- Placeholder for a logo image. -->
  {#snippet title()}
    <h1 class="title">Personality Quiz Helper</h1>
  {/snippet}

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
  /* The pixel font at exactly twice its size, so it stays crisp. */
  .title {
    font-size: calc(18 * var(--px));
    /* 28 leaves an even 4 pixels around the 24-pixel line box. */
    line-height: calc(28 * var(--px));
    text-align: center;
    /* A one-font-pixel black outline so the white stands out on the pale background, plus the usual drop shadow. */
    --o: calc(2 * var(--px));
    text-shadow:
      calc(-1 * var(--o)) calc(-1 * var(--o)) 0 #000,
      0 calc(-1 * var(--o)) 0 #000,
      var(--o) calc(-1 * var(--o)) 0 #000,
      calc(-1 * var(--o)) 0 0 #000,
      var(--o) 0 0 #000,
      calc(-1 * var(--o)) var(--o) 0 #000,
      0 var(--o) 0 #000,
      var(--o) var(--o) 0 #000,
      calc(2 * var(--o)) var(--o) 0 #000,
      calc(2 * var(--o)) calc(2 * var(--o)) 0 #000,
      var(--o) calc(2 * var(--o)) 0 #000;
  }

  .list {
    list-style: none;
  }
</style>
