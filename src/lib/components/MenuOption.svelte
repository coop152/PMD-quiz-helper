<!-- A selectable menu row with the game's ▶ cursor on hover/focus. -->
<script lang="ts">
  import type { Snippet } from 'svelte'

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

  .option::before {
    content: '';
    position: absolute;
    left: calc(2 * var(--px));
    top: calc(4 * var(--px));
    width: calc(5 * var(--px));
    height: calc(9 * var(--px));
    background: var(--text);
    clip-path: polygon(0 0, 100% 50%, 0 100%);
    visibility: hidden;
  }

  .option:hover::before,
  .option:focus-visible::before {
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

  .option:disabled::before {
    visibility: hidden;
  }
</style>
