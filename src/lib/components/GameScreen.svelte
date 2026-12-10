<!--
  The layout every screen uses, like the game's:

    ┌──────────────────────────────┐
    │                              │
    │ title / menu (centred, opt.) │
    │                              │
    │ [portrait]     [choices]     │  ← sit on top of the dialogue box
    │ [dialogue                  ] │  ← pinned to the bottom of the screen;
    │                              │    [actions] hang off its left edge
    └──────────────────────────────┘
-->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { Dialogue } from '../dialogue'
  import MenuBox from './MenuBox.svelte'
  import Portrait from './Portrait.svelte'
  import Typewriter from './Typewriter.svelte'

  let {
    title,
    menu,
    choices,
    actions,
    dialogue,
    portrait,
  }: {
    /** A title or logo, centred in the space above the dialogue. Unlike menus, it shows while the dialogue prints. */
    title?: Snippet
    /** Full-width menu boxes, centred vertically in the space above the dialogue. */
    menu?: Snippet
    /** A choice menu sitting on top of the dialogue box, aligned right. */
    choices?: Snippet
    /** Small icon buttons beside the dialogue box, on the left. */
    actions?: Snippet
    /** The text of the main dialogue box, printed a character at a time. */
    dialogue: Dialogue
    /** A portrait sitting on top of the dialogue box, on the left. */
    portrait?: { src: string; alt: string }
  } = $props()

  let typewriter: Typewriter
  /** Clicks on these don't skip the dialogue. */
  const CONTROLS = 'button, a, input, select, textarea, label, summary'
  /** Choices are hidden whenever the dialogue is printing. */
  let printing = $state(true)
  /**
   * Menus are hidden only until the screen's first dialogue has printed: they stay put when the dialogue
   * changes in response to them (e.g. selecting a Pokémon), rather than blinking out.
   */
  let introduced = $state(false)
  $effect.pre(() => {
    if (!printing) introduced = true
  })
</script>

<!--
  Clicking anywhere prints the rest of the dialogue immediately, like pressing a button in the game, except
  on controls (which do their own thing) or when finishing a drag-selection.
  Rapid clicks would otherwise select a word, a paragraph or the portrait, so double/triple-click selection
  is blocked. Drag-selecting still works.
-->
<svelte:window
  onmousedown={(e) => {
    if (e.detail > 1) e.preventDefault()
  }}
  onclick={(e) => {
    if (e.target instanceof Element && e.target.closest(CONTROLS)) return
    if (getSelection()?.isCollapsed !== false) typewriter.skip()
  }}
/>

<div class="screen">
  <div class="upper">
    {#if title}
      <div class="title">
        {@render title()}
      </div>
    {/if}

    {#if menu}
      <div class="menus" class:hidden={!introduced}>
        {@render menu()}
      </div>
    {/if}

    {#if portrait || choices}
      <div class="above-dialogue" class:overlay={title || menu}>
        {#if portrait}
          <div class="portrait pmd-small-frame">
            <Portrait src={portrait.src} alt={portrait.alt} />
          </div>
        {/if}
        {#if choices}
          <div class="choices" class:hidden={printing}>
            {@render choices()}
          </div>
        {/if}
      </div>
    {/if}
  </div>

  <div class="lower">
    {#if actions}
      <div class="actions">
        {@render actions()}
      </div>
    {/if}
    <div class="dialogue">
      <MenuBox>
        <Typewriter bind:this={typewriter} text={dialogue} bind:printing />
      </MenuBox>
    </div>
  </div>
</div>

<style>
  .screen {
    display: flex;
    flex-direction: column;
    /* Space between the dialogue box and what sits on top of it. */
    gap: calc(4 * var(--px));
    height: 100dvh;
    max-width: calc(256 * var(--px));
    margin: 0 auto;
    padding: calc(4 * var(--px));
  }

  /* Everything above the dialogue box. Its parts shrink and scroll if they don't fit. */
  .upper {
    position: relative;
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: calc(4 * var(--px));
  }

  .title {
    margin-block: auto;
  }

  .menus {
    margin-block: auto;
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--box-fill) transparent;
    display: flex;
    flex-direction: column;
    gap: calc(4 * var(--px));
  }

  .above-dialogue {
    margin-top: auto;
    min-height: 0;
    display: flex;
    align-items: flex-end;
    gap: calc(4 * var(--px));
  }

  /*
   * With a title or menu above, the portrait and choices sit over the bottom of the space instead of
   * taking it from them, so the title/menu stays centred and doesn't move when choices come and go.
   */
  .overlay {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    max-height: 100%;
    pointer-events: none;
  }

  .overlay > * {
    pointer-events: auto;
  }

  /* Hidden rather than removed, so nothing shifts when they appear. */
  .hidden {
    visibility: hidden;
  }

  /*
   * The portrait's small frame is thinner than the menu frame (4 vs 7×5), so it lines up by the inside
   * edges: its left with the dialogue box's inner left, and its bottom with the choice box's inner bottom.
   */
  .portrait {
    flex-shrink: 0;
    margin-left: calc((7 - 4) * var(--px));
    margin-bottom: calc((5 - 4) * var(--px));
  }

  .choices {
    margin-left: auto;
    min-width: 0;
    max-height: 100%;
    display: flex;
    flex-direction: column;
    gap: calc(2 * var(--px));
  }

  /* The buttons hang off the left edge, so the dialogue box's size and centring don't change. */
  .lower {
    position: relative;
  }

  /* Top-aligned, so the first button (back) is in the same place on every screen. */
  .actions {
    position: absolute;
    /* The buttons' small frame is thinner than the dialogue box's (4 vs 5), so line up the inside top edges. */
    top: calc((5 - 4) * var(--px));
    right: 100%;
    margin-right: calc(2 * var(--px));
    display: flex;
    flex-direction: column;
    gap: calc(2 * var(--px));
  }

  /* Room for three lines of text, like the game's dialogue box. */
  .dialogue :global(.menu-box) {
    min-height: calc(3 * var(--line-height) + 2 * var(--menu-box-padding-y) + 2 * 5 * var(--px));
  }
</style>
