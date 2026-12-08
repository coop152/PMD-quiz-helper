<!-- A selectable menu row with the game's ▶ cursor on hover/focus. -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import PixelIcon from './PixelIcon.svelte'

  let {
    onclick,
    highlighted = false,
    dimmed = false,
    disabled = false,
    children,
  }: {
    onclick?: () => void
    highlighted?: boolean
    /** Greyed out like a disabled option, but still clickable. */
    dimmed?: boolean
    disabled?: boolean
    children: Snippet
  } = $props()
</script>

<button class="option" class:highlighted class:dimmed {disabled} {onclick}>
  <span class="cursor"><PixelIcon name="cursor" shadow /></span>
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

  /* The ▶ cursor, bottom-aligned with the text's baseline. */
  .cursor {
    position: absolute;
    left: calc(0 * var(--px));
    top: calc(5 * var(--px));
    fill: var(--text);
    visibility: hidden;
  }

  .option:hover .cursor,
  .option:focus-visible .cursor {
    visibility: visible;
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
