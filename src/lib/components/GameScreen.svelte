<!--
  Layout used for every screen, simulating the game's menu.
  Dialogue box on the bottom, portrait on top of that to the left,
  and selectable choices to the top-right of the dialogue box.
  Also, sometimes, a centered element.
  (and there's a back button on the left.)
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
    /** A title or logo displayed in the middle of the screen. Unlike menus, shows while the dialogue prints. */
    title?: Snippet
    /** A menu displayed in the middle of the screen. Snippet must be full-width. */
    menu?: Snippet
    /** A choice menu sitting on the top-right of the dialogue box. */
    choices?: Snippet
    /** Section to the left of the dialogue box, for the back button. */
    actions?: Snippet
    /** Text to be printed in the dialogue box. */
    dialogue: Dialogue
    /** A portrait sitting on top of the dialogue box. Optional. */
    portrait?: { src: string; alt: string }
  } = $props()

  let typewriter: Typewriter
  /** Interactable elements. Clicking anywhere else will skip dialogue. */
  const CONTROLS = 'button, a, input, select, textarea, label, summary'
  /** If text is currently being printed in the dialogue box. Menus are hidden while this happens. */
  let printing = $state(true)
  /**
   * If the menus are already revealed, but the dialogue changes without changing screen,
   * the menus shall stay revealed. Used in the pokemon selection screen when picking gender.
   */
  let introduced = $state(false)
  $effect.pre(() => {
    if (!printing) introduced = true
  })
</script>

<!-- Clicking anywhere skips the dialogue's typewriter animation. -->
<svelte:window
  onmousedown={(e) => {
    // Disables double and triple clicks for text selection,
    // otherwise text is frequently selected by mistake when skipping text.
    if (e.detail > 1) e.preventDefault()
    // Clicking while the dialogue is printing always skips it, so don't let it start selecting text either.
    // Otherwise, slightly moving the mouse while clicking can start a selection by accident.
    if (printing && !(e.target instanceof Element && e.target.closest(CONTROLS))) {
      e.preventDefault()
      // Preventing the click also stops it from clearing any old selection, which would block the skip.
      getSelection()?.removeAllRanges()
    }
  }}
  onclick={(e) => {
    if (e.target instanceof Element && e.target.closest(CONTROLS)) return
    // Don't count releasing the mouse button when selecting text as a click.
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
  /* Centered display area, contains the whole UI. */
  .screen {
    display: flex;
    flex-direction: column;
    gap: calc(4 * var(--px));
    height: 100dvh;
    max-width: calc(256 * var(--px));
    margin: 0 auto;
    padding: calc(4 * var(--px));
  }

  /* Everything above the dialogue box. */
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

   /* 
    * The elements anchored to the dialogue box (portrait and choices box) are overlaid 
    * instead of being in the flexbox, so that they don't influence the vertical centering of the menu/title.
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

  .hidden {
    visibility: hidden;
  }

  /*
   * Portrait needs some weird margins because it has a thinner frame, and it has to align with the dialogue box
   * on the inner edge instead of the outer.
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

  /* The dialogue box plus the actions snippet. */
  .lower {
    position: relative;
  }

  /* Actions snippet is absolute positioned as to not shift the dialogue box off-centre. */
  .actions {
    position: absolute;
    /* buttons use the same small frame as portraits, so also requires some weird inner-edge alignment. */
    top: calc((5 - 4) * var(--px));
    right: 100%;
    margin-right: calc(2 * var(--px));
    display: flex;
    flex-direction: column;
    gap: calc(2 * var(--px));
  }

  /* Dialogue box is at least 3 lines tall, like da game. (But it *can* grow bigger.) */
  .dialogue :global(.menu-box) {
    min-height: calc(3 * var(--line-height) + 2 * var(--menu-box-padding-y) + 2 * 5 * var(--px));
  }
</style>
