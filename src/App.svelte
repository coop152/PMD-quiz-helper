<script lang="ts">
  import DreamBackground from './lib/components/DreamBackground.svelte'
  import { flow } from './lib/flow.svelte'
  import GameSelect from './lib/screens/GameSelect.svelte'
  import PokemonSelect from './lib/screens/PokemonSelect.svelte'
  import Quiz from './lib/screens/Quiz.svelte'
  import Result from './lib/screens/Result.svelte'
</script>

<DreamBackground />

<main>
  {#if flow.step === 'game'}
    <GameSelect />
  {:else if flow.step === 'pokemon'}
    <PokemonSelect />
  {:else if flow.step === 'quiz'}
    <Quiz />
  {:else if flow.step === 'result'}
    <Result />
  {/if}
</main>
