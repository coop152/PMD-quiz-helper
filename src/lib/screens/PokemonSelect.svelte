<!-- Step 2 of the tool, where the user picks their desired Pokemon and gender. -->
<script lang="ts">
  import GameScreen from '../components/GameScreen.svelte'
  import GenderSymbol from '../components/GenderSymbol.svelte'
  import IconButton from '../components/IconButton.svelte'
  import MenuBox from '../components/MenuBox.svelte'
  import MenuOption from '../components/MenuOption.svelte'
  import Portrait from '../components/Portrait.svelte'
  import type { Gender, Starter } from '../data/types'
  import { genderNames, highlight, pokemon, type Dialogue } from '../dialogue'
  import { flow } from '../flow.svelte'

  /** Given a `starter`, returns which genders it can be. */
  function gendersOf(starter: Starter): Gender[] {
    const genders: Gender[] = ['male', 'female']
    return genders.filter((gender) => starter.natures[gender] !== undefined)
  }

  /** The selected Pokemon. When set, the user is asked to pick a gender. */
  let selected = $state<Starter | null>(flow.target)
  /** The Pokemon being hovered (or focused with keyboard). Only shown if a Pokemon isn't selected. */
  let hovered = $state<Starter | null>(null)
  const previewed = $derived(selected ?? hovered)

  const available = $derived(selected ? gendersOf(selected) : [])

  const dialogue: Dialogue = $derived.by(() => {
    if (!selected) return ['Which Pokémon do you want to be?']
    if (available.length === 1) {
      return [['You can only play as a ', highlight(available[0]), ' ', pokemon(selected.species), '.']]
    }
    return ['Do you want to be male or female?']
  })

  /** Back button deselects the Pokemon first, then actually goes back a screen after that. */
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

        <!-- Hidden instead of removed when there isn't a Pokemon to show, so that the menu beside it doesn't move -->
        <div class="preview" class:hidden={!previewed}>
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
                  {genderNames[gender]}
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

  /* The starter list takes left half of the "screen". */
  .names {
    flex: 0 0 50%;
  }

  .list {
    list-style: none;
  }

  /* The starter list is 8 lines of text tall, with a scrollbar. */
  .starters {
    max-height: calc(8 * (var(--line-height) + 2 * var(--px)));
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--text-dim) transparent;
  }

  /* A fixed-width column to the left of the Pokemon names, which shows the allowed genders. */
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

  .hidden {
    visibility: hidden;
  }

  /*
   * Messing with margins to align the portrait with the Pokemon list based on inside edges.
   */
  .portrait {
    align-self: flex-start;
    margin-top: calc((5 - 4) * var(--px));
  }

  /* Uses the same small frame as the portrait, but with text padding. */
  .natures {
    align-self: flex-start;
    padding: var(--menu-box-padding-y) var(--menu-box-padding-x);
  }
</style>
