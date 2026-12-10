<!--
  Step 2: which Pokémon does the user want to be, and as which gender?
  A list of names on the left. Hovering one previews its portrait and the nature it needs for each gender.
  Clicking (or tapping) one selects it: the preview stays on it, and a boy/girl choice appears. That
  way touch screens, which can't hover, still see the preview before committing.
-->
<script lang="ts">
  import GameScreen from '../components/GameScreen.svelte'
  import GenderSymbol from '../components/GenderSymbol.svelte'
  import IconButton from '../components/IconButton.svelte'
  import MenuBox from '../components/MenuBox.svelte'
  import MenuOption from '../components/MenuOption.svelte'
  import Portrait from '../components/Portrait.svelte'
  import type { Gender, Starter } from '../data/types'
  import { genderAnswers, highlight, pokemon, type Dialogue } from '../dialogue'
  import { flow } from '../flow.svelte'

  /** The genders `starter` can be had as. */
  function gendersOf(starter: Starter): Gender[] {
    const genders: Gender[] = ['male', 'female']
    return genders.filter((gender) => starter.natures[gender] !== undefined)
  }

  /** The Pokémon clicked on, waiting for a gender. Coming back from the quiz, it's the one picked before. */
  let selected = $state<Starter | null>(flow.target)
  /** The Pokémon under the pointer or keyboard focus, if any. Only previewed until one is selected. */
  let hovered = $state<Starter | null>(null)
  const previewed = $derived(selected ?? hovered)

  const available = $derived(selected ? gendersOf(selected) : [])

  const dialogue: Dialogue = $derived.by(() => {
    if (!selected) return ['Which Pokémon do you want to be?']
    if (available.length === 1) {
      return [['You can only play as a ', highlight(available[0]), ' ', pokemon(selected.species), '.']]
    }
    return ['Do you want to be a boy or a girl?']
  })

  /** Back deselects first, then leaves the screen. */
  function back() {
    if (selected) selected = null
    else flow.back()
  }
</script>

{#if flow.game}
  {@const game = flow.game}
  <GameScreen {dialogue}>
    {#snippet menu()}
      <div class="picker">
        <div class="names">
          <MenuBox>
            <ul class="list starters" onpointerleave={() => (hovered = null)} onfocusout={() => (hovered = null)}>
              {#each game.starters as starter (starter.id)}
                <li onpointerenter={() => (hovered = starter)} onfocusin={() => (hovered = starter)}>
                  <MenuOption selected={starter.id === selected?.id} onclick={() => (selected = starter)}>
                    <span class="genders">
                      {#each gendersOf(starter) as gender, i (gender)}
                        {#if i > 0}/{/if}<GenderSymbol {gender} />
                      {/each}
                    </span>
                    <span class="pokemon">{starter.species}</span>
                  </MenuOption>
                </li>
              {/each}
            </ul>
          </MenuBox>
        </div>

        <!-- Kept in the layout when empty, so the list doesn't move. -->
        <div class="preview" class:empty={!previewed}>
          {#if previewed}
            <div class="portrait pmd-small-frame">
              <Portrait src={previewed.portrait} alt="" />
            </div>
            <div class="natures pmd-small-frame">
              {#each gendersOf(previewed) as gender (gender)}
                <p>
                  <GenderSymbol {gender} />
                  {previewed.natures[gender]}
                </p>
              {/each}
            </div>
          {/if}
        </div>
      </div>
    {/snippet}

    {#snippet choices()}
      {#if selected}
        {@const starter = selected}
        <MenuBox>
          <ul class="list">
            {#each available as gender (gender)}
              <li>
                <MenuOption onclick={() => flow.chooseTarget(starter, gender)}>
                  {genderAnswers[gender]}
                </MenuOption>
              </li>
            {/each}
          </ul>
        </MenuBox>
      {/if}
    {/snippet}

    {#snippet actions()}
      <IconButton
        icon="back"
        label={`Back: ${selected ? 'Pick a different Pokémon' : flow.backAction}`}
        onclick={back}
      />
    {/snippet}
  </GameScreen>
{/if}

<style>
  .picker {
    display: flex;
    align-items: flex-start;
    gap: calc(4 * var(--px));
  }

  /* Half the dialogue box's width, lined up with its left edge. */
  .names {
    flex: 0 0 50%;
  }

  .list {
    list-style: none;
  }

  /* At most 8 rows (a menu row is a line plus 1px above and below); the rest scroll. */
  .starters {
    max-height: calc(8 * (var(--line-height) + 2 * var(--px)));
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--text-dim) transparent;
  }

  /* A fixed-width column, wide enough for ♂/♀, so the names line up. */
  .genders {
    display: inline-flex;
    align-items: baseline;
    width: calc(19 * var(--px));
  }

  .pokemon {
    color: var(--text-pokemon);
  }

  .preview {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: calc(4 * var(--px));
  }

  .empty {
    visibility: hidden;
  }

  /*
   * The portrait's small frame is thinner than the list's menu frame (4 vs 5 at the top), so it lines up
   * by the inside edges: its top with the list's inner top.
   */
  .portrait {
    align-self: flex-start;
    margin-top: calc((5 - 4) * var(--px));
  }

  /* The same small frame as the portrait, with a menu box's text padding. */
  .natures {
    align-self: flex-start;
    padding: var(--menu-box-padding-y) var(--menu-box-padding-x);
  }
</style>
