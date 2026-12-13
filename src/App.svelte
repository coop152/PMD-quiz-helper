<script lang="ts">
  import DebugPanel from './lib/components/DebugPanel.svelte'
  import DreamBackground from './lib/components/DreamBackground.svelte'
  import { flow } from './lib/flow.svelte'
  import GameSelect from './lib/screens/GameSelect.svelte'
  import GenderQuestion from './lib/screens/GenderQuestion.svelte'
  import Licenses from './lib/screens/Licenses.svelte'
  import PokemonSelect from './lib/screens/PokemonSelect.svelte'
  import Quiz from './lib/screens/Quiz.svelte'
  import Result from './lib/screens/Result.svelte'
  import Start from './lib/screens/Start.svelte'
</script>

<DreamBackground />

<main>
  {#if flow.step === 'start'}
    <Start />
  {:else if flow.step === 'licenses'}
    <Licenses />
  {:else if flow.step === 'game'}
    <GameSelect />
  {:else if flow.step === 'pokemon'}
    <PokemonSelect />
  {:else if flow.step === 'quiz'}
    <Quiz />
  {:else if flow.step === 'gender'}
    <GenderQuestion />
  {:else if flow.step === 'result'}
    <Result />
  {/if}
</main>

<DebugPanel />
