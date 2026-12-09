<!-- A selectable menu row with the game's ▶ cursor on hover/focus. -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import cursor from '../../assets/icons/pmdsky-cursor.png'

  let {
    onclick,
    highlighted = false,
    selected = false,
    dimmed = false,
    disabled = false,
    children,
  }: {
    onclick?: () => void
    highlighted?: boolean
    /** Chosen, but not confirmed yet: keeps the cursor on it even when it isn't hovered. */
    selected?: boolean
    /** Greyed out like a disabled option, but still clickable. */
    dimmed?: boolean
    disabled?: boolean
    children: Snippet
  } = $props()
</script>

<button class="option" class:highlighted class:selected class:dimmed {disabled} {onclick}>
  <img class="cursor" src={cursor} alt="" />
  {@render children()}
</button>

<style>
  .option {
    display: block;
    width: 100%;
    position: relative;
    padding: calc(1 * var(--px)) 0 calc(1 * var(--px)) calc(10 * var(--px));
    border: none;
    background: none;
    text-align: left;
    cursor: pointer;
  }

  /* The ▶ cursor, centred on the text's capitals. */
  .cursor {
    position: absolute;
    left: 0;
    top: calc(3 * var(--px));
    width: calc(5 * var(--px));
    height: calc(11 * var(--px));
    image-rendering: pixelated;
    visibility: hidden;
  }

  .option:hover .cursor,
  .option:focus-visible .cursor,
  .selected .cursor {
    /* Not 'visible', which would show through a hidden menu (e.g. while the dialogue prints). */
    visibility: inherit;
  }

  .option:focus-visible {
    outline: none;
  }

  .highlighted {
    color: var(--text-highlight);
  }

  .dimmed {
    color: var(--text-dim);
  }

  .option:disabled {
    color: var(--text-dim);
    cursor: default;
  }

  .option:disabled .cursor {
    visibility: hidden;
  }
</style>
