<!--
  A developer panel showing the quiz's running nature totals and the Pokémon they'd give.
  Open it from the browser console with open_debug(); close it with its button or close_debug().
-->
<script lang="ts" module>
  let open = $state(false)

  declare global {
    interface Window {
      open_debug: () => void
      close_debug: () => void
    }
  }

  window.open_debug = () => {
    open = true
  }
  window.close_debug = () => {
    open = false
  }
</script>

<script lang="ts">
  import { NATURES, type Gender, type Nature } from '../data/types'
  import { flow } from '../flow.svelte'
  import { bestPossibleGain, recommendAnswer, starterFor, topNatures } from '../solver'

  const recommendation = $derived(
    flow.game && flow.targetNature && flow.current
      ? recommendAnswer(flow.game, flow.targetNature, flow.totals, flow.current)
      : null,
  )
  const maxGain = $derived(
    flow.game && flow.targetNature
      ? bestPossibleGain(flow.game, flow.usedCategories, flow.questionsLeft, flow.targetNature)
      : null,
  )
  const scored: readonly Nature[] = $derived(flow.game?.natures ?? NATURES)
  /** The natures with the most points: the quiz's result if it ended now. */
  const leaders = $derived(flow.game ? topNatures(flow.game, flow.totals) : [])
  const genders: Gender[] = $derived(flow.gender ? [flow.gender] : ['male', 'female'])

  function yesNo(answer: boolean | null) {
    if (answer === null) return '?'
    return answer ? 'yes' : 'no'
  }
</script>

{#if open}
  <aside class="debug" aria-label="Debug panel">
    <header>
      <strong>Debug</strong>
      <button onclick={() => (open = false)} aria-label="Close debug panel">×</button>
    </header>

    {#if flow.game?.returningPlayer}
      <p>Played Time/Darkness: {yesNo(flow.returningPlayer)}</p>
    {/if}
    <p>Answered: {flow.usedCategories.size}{flow.current ? ` (on "${flow.current.text}")` : ''}</p>

    <table>
      <tbody>
        {#each scored as n (n)}
          <tr class:top={leaders.includes(n)}>
            <td>{n}</td>
            <td>{flow.totals[n]}</td>
          </tr>
        {/each}
      </tbody>
    </table>

    <p>
      {leaders.length > 1 ? `Tie (1 in ${leaders.length} each)` : 'Nature'}:
      <strong>{leaders.join(', ')}</strong>
    </p>
    {#each genders as gender (gender)}
      {@const game = flow.game}
      <p>
        As {gender}:
        <strong>
          {game
            ? leaders.map((n) => starterFor(game, n, gender)?.species ?? `nothing (${n})`).join(', ')
            : 'pick a game first'}
        </strong>
      </p>
    {/each}
    {#if flow.target}
      <p>Target: {flow.target.species}{flow.targetNature ? ` (${flow.targetNature})` : ''}</p>
    {/if}
    {#if maxGain !== null}
      <p>Questions left: {flow.questionsLeft}, best possible gain: +{maxGain}</p>
    {/if}
    {#if recommendation && flow.current}
      <p>
        Pick: <strong>{flow.current.answers[recommendation.index].text}</strong><br />
        Margins: {recommendation.key.join(' ')}
      </p>
    {/if}
  </aside>
{/if}

<style>
  .debug {
    position: fixed;
    top: 8px;
    right: 8px;
    z-index: 1000;
    width: 240px;
    max-height: calc(100vh - 16px);
    overflow: auto;
    padding: 8px 10px;
    border: 1px solid #888;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.95);
    color: #202020;
    font: 12px/1.4 ui-monospace, monospace;
    text-shadow: none;
    -webkit-font-smoothing: auto;
  }

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  button {
    border: none;
    background: none;
    font: inherit;
    font-size: 16px;
    color: inherit;
    cursor: pointer;
  }

  p {
    margin: 6px 0;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  td {
    padding: 0 4px;
  }

  td:last-child {
    text-align: right;
  }

  .top {
    background: #f8f800;
    font-weight: bold;
  }
</style>
