<!-- A selectable row in a menu, with an arrow cursor on hover. -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import cursor from '../../assets/icons/pmdsky-cursor.png'

  let {
    onclick,
    highlighted = false,
    selected = false,
    dimmed = false,
    children,
  }: {
    onclick?: () => void
    highlighted?: boolean
    /**
     * If true, the cursor will show on this option even when not hovered;
     * useful for menus that persist after selecting an option.
     */
    selected?: boolean
    /** Greyed out, for unrecommended options. Still selectable. */
    dimmed?: boolean
    /** Contents of the row, usually just a label and perhaps an icon. */
    children: Snippet
  } = $props()
</script>

<button class="option" class:highlighted class:selected class:dimmed {onclick}>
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

  /* The arrow cursor. Offset to align with text. */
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
    /* Not 'visible', which would show even when the MenuOption is hidden (e.g. while dialogue prints.) */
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
</style>
